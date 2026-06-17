# SehatCare React Native Frontend

A single Expo + TypeScript project covering four role-based mobile experiences:

- Patient: 35 screens
- Doctor: 17 screens
- Receptionist: 13 screens
- Clinic / Hospital Admin: 37 screens
- Total: 102 configured screens

The UI is implemented with reusable React Native components. The uploaded PNGs are included under `design-reference/` only for visual comparison; the running app does not render screenshots as screens.

## Run

```bash
npm install
npx expo install --fix
npm run validate:screens
npm run start
```

Use Node.js 22.13 or newer for Expo SDK 56. Scan the QR code with a compatible development client, or launch Android/iOS/web from the Expo terminal.

## Main structure

```text
app/
  index.tsx                 Role launcher used during development
  [role]/[screen].tsx       Dynamic route for all role screens
src/
  components/               Reusable UI and screen renderer
  config/                   102-screen manifest and bottom navigation
  context/                  Replaceable session/auth context
  services/                 API client and mock integration adapters
  theme/                    Colors, spacing and shared tokens
design-reference/           Original UI screenshots, not bundled into app usage
flow-reference/             Uploaded flow documents
scripts/validate-screens.mjs Route and screen-count validation
```

## Backend/API integration

1. Copy `.env.example` to `.env`.
2. Set `EXPO_PUBLIC_API_BASE_URL`.
3. Replace mock returns in `src/services/mockAdapters.ts` with `apiRequest(...)` calls.
4. Store the real auth token in secure storage and expose it through `SessionContext`.
5. Replace manifest mock values with data loaded from your API screen-by-screen.

The centralized endpoint placeholders are in `src/services/apiClient.ts`.

## Route examples

```text
/patient/patient_003_home
/doctor/doctor_005_active_consultation
/receptionist/receptionist_006_live_queue
/admin/admin_005_dashboard
```

## Design implementation approach

The uploaded screens use a common green healthcare visual system. This codebase converts that system into reusable cards, list rows, metrics, forms, calendars, queue views, billing views, video consultation views and success/error states. This prevents 102 duplicated screen files and makes later API binding substantially easier.
