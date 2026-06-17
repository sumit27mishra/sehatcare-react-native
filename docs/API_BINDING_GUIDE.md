# API Binding Guide

## Authentication

Replace `login()` in `src/services/mockAdapters.ts` with the real endpoint. On success, write the access/refresh tokens to secure storage and call `setSession(role, token)`.

Recommended response contract:

```json
{
  "accessToken": "...",
  "refreshToken": "...",
  "user": { "id": "...", "name": "...", "role": "patient" }
}
```

## List screens

For doctor lists, appointments, patients, queue entries, invoices and notifications:

- Load data in a role-specific hook/service.
- Map API records to a presentational view model.
- Pass the view model into reusable list/card components.
- Keep raw backend objects out of UI components.

## Forms

Each form currently uses local uncontrolled inputs for frontend demonstration. During binding:

- Add controlled state or React Hook Form.
- Add schema validation.
- Submit through a service function.
- Show loading, success and API error states.
- Invalidate/refetch the relevant list after save.

## Uploads and video calls

Health record upload and video consultation screens are UI placeholders. Connect them to the selected document-storage and video provider APIs after backend contracts are finalized.
