# SehatCare Routing Fix v3

This version replaces the generic `app/[role]/[screen].tsx` route with four explicit role routes:

- `app/patient/[screen].tsx`
- `app/doctor/[screen].tsx`
- `app/receptionist/[screen].tsx`
- `app/admin/[screen].tsx`

Each route normalizes the Expo Router `screen` parameter before looking it up in the 102-screen manifest. This prevents a valid role URL from falling back to the root role launcher on web.

## Web test URLs

- `/patient/shared_001_splash`
- `/doctor/doctor_001_login`
- `/receptionist/receptionist_001_login`
- `/admin/admin_001_login`

## Validation

- `npm run typecheck`
- `npm run validate:screens`
