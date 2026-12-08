# MOVA Frontend

    npm install
    npm run dev                      # development
    npm run build && npm run preview # production build, needed to test offline/PWA

Demo accounts: student@ / driver@ / conductor@ / admin@college.edu, code 123456.

## What is simulated
- Sign-in is mocked and provides **no security**. Route protection is in the browser only.
- GPS movement, ETAs, ridership, merge suggestions and savings are sample data.
- No server: SOS and location sharing contact no one; sync is simulated.
- Records are stored per browser (localStorage). The pending-sync queue uses IndexedDB.

## Offline
The production build caches the app files. Map tiles and live data need a connection.
PWA install requires HTTPS or localhost.

## Backend integration
- `src/services/mockAuth.js`: replace with server-side OTP and sessions; enforce roles on the server.
- `src/services/locationService.js`: replace the mock GPS feed with polling or WebSocket.
- `src/services/api.js`: Axios client and proposed endpoints (`VITE_API_BASE_URL`).
  Only the outbox uses it; reading data still comes from `DataContext` and must be wired up.

## Structure
`src/layouts` (one per role), `src/pages/<role>`, `src/components`, `src/context`,
`src/services`, `src/data` (sample data), `src/hooks`, `src/utils`, `src/routes`.
