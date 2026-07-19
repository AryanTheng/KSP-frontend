# Police FIR System - Frontend

React + Vite + Tailwind CSS client for the Karnataka Police FIR System.

## Setup

```bash
cd frontend
npm install
cp .env.example .env   # point VITE_API_BASE_URL at your backend
npm run dev
```

Runs at http://localhost:5173, expects the backend at
`http://localhost:8000/api/v1` by default.

## Structure

- `src/pages/` - route-level screens (Dashboard, FIR Register, Register New
  FIR, Case File detail with tabs for every child entity, Ask the Record)
- `src/components/` - `Shell` (sidebar layout), `LookupSelect` (generic
  dropdown fed by `/lookups/{table}`), `InlineAddForm`
- `src/lib/api.js` - single Axios client, JWT attach + refresh interceptor
- `src/context/AuthContext.jsx` - session state

## Auth flow

Sign-in credentials are meant to be verified by the Zoho Catalyst Web SDK
(email/password or org SSO, configured entirely in the Catalyst console).
`Login.jsx` currently exchanges a KGID directly against the backend's
`/auth/exchange/{kgid}` endpoint as a placeholder - wire in the actual
Catalyst Web SDK sign-in call before production, then pass the verified
KGID/ticket through to that same exchange call.

## Design tokens

Defined in `tailwind.config.js`: navy `ink` for structure/sidebar, `paper`
background, hairline `line` borders, a restrained `brass` accent for the
department mark, and `signal.amber/red/green` for case-status color coding.
