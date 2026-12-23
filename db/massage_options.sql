-- Expand the existing allowlist without changing past requests or staff permissions.
alter table balance_therapy.signups
 drop constraint signups_service_check,
 add constraint signups_service_check check
 (service in ('massage','hijama','lift','heat','abdominal','advice','madero','lymphatic','therapeutic'));
