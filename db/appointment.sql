alter table balance_therapy.signups add column preferred_date date;
create or replace function balance_therapy.manage(action text, entry uuid, next_stage text, followup date, memo text, expected integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;
begin
 if not exists(select 1 from balance_therapy.staff s join auth.users u on u.id=s.user_id
  where s.user_id=auth.uid() and u.email_confirmed_at is not null and u.deleted_at is null
   and (u.banned_until is null or u.banned_until<now()))
 then raise insufficient_privilege using message='Staff access required'; end if;
 if action='save' then
  update balance_therapy.signups set stage=next_stage, follow_up=followup,
   reminder=trim(coalesce(memo,'')),revision=revision+1
  where id=entry and revision=expected;
  if not found then raise exception 'Reload to see latest version'; end if;
 elsif action is distinct from 'list' then raise exception 'Unknown action'; end if;
 select coalesce(jsonb_agg(to_jsonb(q) order by q.consented_at desc),'[]'::jsonb) into result
 from (select id,email,phone,locale,consented_at,service,preferred_date,preferred_time,stage,follow_up,reminder,revision
       from balance_therapy.signups) q;
 return result;
end;$$;
create function balance_therapy.request_appointment(phone_input text,email_input text,language_input text,choice text,period text,accepted boolean,day_input date)
returns void language plpgsql security definer set search_path='' as $$
declare e text:=nullif(lower(trim(email_input)),'');
begin
 if accepted is not true or language_input is null or language_input not in ('ar','fr','en','es')
 or phone_input is null or phone_input !~ '^[+][1-9][0-9]{7,14}$'
 or length(email_input)>254 or e !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@.]{2,}$'
 or day_input < (now() at time zone 'Africa/Casablanca')::date
 or choice is null or period is null then raise exception 'Invalid request'; end if;
 perform pg_advisory_xact_lock(72911024136);
 if (select count(*) from balance_therapy.signups where consented_at>now()-interval '10 minutes') >= 60
 then raise exception 'Try later'; end if;
 insert into balance_therapy.signups(email,phone,locale,service,preferred_date,preferred_time,consent_version)
 select e,phone_input,language_input,choice,day_input,period,'booking-contact-v3'
 where not exists(select 1 from balance_therapy.signups where phone=phone_input
 and preferred_date is not distinct from day_input and service=choice and preferred_time=period and email is not distinct from e and consented_at > now()-interval '15 minutes');
end;$$;
revoke all on function balance_therapy.request_appointment(text,text,text,text,text,boolean,date) from public,anon,authenticated;
grant execute on function balance_therapy.request_appointment(text,text,text,text,text,boolean,date) to anon;
create function public.balance_therapy_appointment(phone_input text,email_input text,language_input text,choice text,period text,accepted boolean,day_input date)
returns void language sql security invoker set search_path='' as $$
 select balance_therapy.request_appointment(phone_input,email_input,language_input,choice,period,accepted,day_input);
$$;
revoke all on function public.balance_therapy_appointment(text,text,text,text,text,boolean,date) from public,anon,authenticated;
grant execute on function public.balance_therapy_appointment(text,text,text,text,text,boolean,date) to anon;
