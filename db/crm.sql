-- Existing requests stay intact. All new requests start in the new inbox.
alter table balance_therapy.signups
 add column service text check (service in ('massage','hijama','lift','heat','abdominal','advice')),
 add column preferred_time text check (preferred_time in ('morning','afternoon','evening','flexible')),
 add column stage text not null default 'new' check (stage in ('new','contacted','booked','closed')),
 add column follow_up date,
 add column reminder text not null default '' check (char_length(reminder)<=400),
 add column revision integer not null default 0;

create table balance_therapy.staff (
 user_id uuid primary key references auth.users(id) on delete cascade
);
alter table balance_therapy.staff enable row level security;
revoke all on balance_therapy.staff from public, anon, authenticated;

-- No staff are provisioned by a public signup. Only grant membership via the dashboard.
create function balance_therapy.manage(action text, entry uuid, next_stage text, followup date, memo text, expected integer)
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
 from (select id,email,phone,locale,consented_at,service,preferred_time,stage,follow_up,reminder,revision
       from balance_therapy.signups) q;
 return result;
end;$$;
revoke all on function balance_therapy.manage(text,uuid,text,date,text,int) from public,anon,authenticated;
grant usage on schema balance_therapy to authenticated;
grant execute on function balance_therapy.manage(text,uuid,text,date,text,int) to authenticated;
create function public.balance_therapy_crm(action text, entry uuid default null,next_stage text default null,
 followup date default null,memo text default null,expected integer default null)
returns jsonb language sql security invoker set search_path='' as $$
 select balance_therapy.manage(action,entry,next_stage,followup,memo,expected);
$$;
revoke all on function public.balance_therapy_crm(text,uuid,text,date,text,int) from public,anon,authenticated;
grant execute on function public.balance_therapy_crm(text,uuid,text,date,text,int) to authenticated;

create function balance_therapy.request_visit(phone_input text,email_input text,language_input text,choice text,period text,accepted boolean)
returns void language plpgsql security definer set search_path='' as $$
declare e text:=nullif(lower(trim(email_input)),'');
begin
 if accepted is not true or language_input is null or language_input not in ('ar','fr','en','es')
 or phone_input is null or phone_input !~ '^[+][1-9][0-9]{7,14}$'
 or length(email_input)>254 or e !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@.]{2,}$'
 or choice is null or period is null then raise exception 'Invalid request'; end if;
 perform pg_advisory_xact_lock(72911024136);
 if (select count(*) from balance_therapy.signups where consented_at>now()-interval '10 minutes') >= 60
 then raise exception 'Try later'; end if;
 insert into balance_therapy.signups(email,phone,locale,service,preferred_time,consent_version)
 select e,phone_input,language_input,choice,period,'booking-contact-v2'
 where not exists(select 1 from balance_therapy.signups where phone=phone_input
 and service=choice and preferred_time=period and email is not distinct from e and consented_at > now()-interval '15 minutes');
end;$$;
revoke all on function balance_therapy.request_visit(text,text,text,text,text,boolean) from public,anon,authenticated;
grant execute on function balance_therapy.request_visit(text,text,text,text,text,boolean) to anon;
create function public.balance_therapy_visit(phone_input text,email_input text,language_input text,choice text,period text,accepted boolean)
returns void language sql security invoker set search_path='' as $$
 select balance_therapy.request_visit(phone_input,email_input,language_input,choice,period,accepted);
$$;
revoke all on function public.balance_therapy_visit(text,text,text,text,text,boolean) from public,anon,authenticated;
grant execute on function public.balance_therapy_visit(text,text,text,text,text,boolean) to anon;
