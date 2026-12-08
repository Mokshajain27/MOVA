-- Run once in Supabase SQL editor (old role name -> new)
update users set role = 'ADMIN' where role = 'TRANSPORT_OFFICER';
-- Make yourself admin:
-- update users set role = 'ADMIN' where email = 'your@email.com';
