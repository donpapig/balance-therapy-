-- No personal data in the public schema. No reads or changes by site visitors.
create schema balance_therapy;
revoke all on schema balance_therapy from public, anon, authenticated;
create table balance_therapy.signups (
  id uuid primary key default gen_random_uuid(),
  email text,
  phone text,
  locale text not null check (locale in ('ar','fr','en','es')),
  consent_version text not null default 'contact-v1',
  consented_at timestamptz not null default now(),
  check (email is not null or phone is not null)
);
alter table balance_therapy.signups enable row level security;
revoke all on balance_therapy.signups from public, anon, authenticated;
create index balance_signup_time on balance_therapy.signups(consented_at);

create function balance_therapy.register(email_input text, phone_input text, language_input text, accepted boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare
  e text := nullif(lower(trim(email_input)), '');
  p text := nullif(regexp_replace(phone_input, '[[:space:]().-]', '', 'g'), '');
begin
  if accepted is not true or language_input is null or language_input not in ('ar','fr','en','es')
    or (e is null and p is null)
    or length(email_input)>254 or length(phone_input)>32
    or e !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@.]{2,}$'
    or p !~ '^[+]?[0-9]{8,15}$'
    then raise exception 'Invalid contact'; end if;
  perform pg_advisory_xact_lock(72911024136);
  if (select count(*) from balance_therapy.signups where consented_at > now() - interval '10 minutes') >= 60
    then raise exception 'Try later'; end if;
  insert into balance_therapy.signups(email,phone,locale)
    select e,p,language_input where not exists (
      select 1 from balance_therapy.signups where consented_at > now() - interval '24 hours'
      and email is not distinct from e and phone is not distinct from p);
end;
$$;
revoke all on function balance_therapy.register(text,text,text,boolean) from public, anon, authenticated;
grant usage on schema balance_therapy to anon;
grant execute on function balance_therapy.register(text,text,text,boolean) to anon;
create function public.balance_therapy_signup(email_input text, phone_input text, language_input text, accepted boolean)
returns void language sql security invoker set search_path = '' as $$
  select balance_therapy.register(email_input,phone_input,language_input,accepted);
$$;
revoke all on function public.balance_therapy_signup(text,text,text,boolean) from public, anon, authenticated;
grant execute on function public.balance_therapy_signup(text,text,text,boolean) to anon;
