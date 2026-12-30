begin;

alter table public.enquiries
  drop constraint if exists enquiries_status_check;

update public.enquiries
set status = case status
  when 'reviewed' then 'in_progress'
  when 'archived' then 'closed'
  else status
end
where status in ('reviewed', 'archived');

alter table public.enquiries
  add constraint enquiries_status_check
  check (status in ('new', 'in_progress', 'closed'));

commit;
