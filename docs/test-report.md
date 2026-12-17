# Test Report — Hari Bol Mandir

Date: 2026-12-17
Scope: static/compile tests against the running dev server (`npm run dev`), plus API smoke tests. Full end-to-end booking flow requires a running PocketBase instance and is listed as pending below.

---

## 1. Page compilation (dev server, localhost:3000)

All pages return **HTTP 200**:

| Page | Status |
|---|---|
| `/` (Home) | 200 |
| `/guruji` | 200 |
| `/parampara` | 200 |
| `/ashram` | 200 |
| `/rooms` (booking form) | 200 |
| `/donate` | 200 |
| `/contact` | 200 |
| `/admin` | 200 |
| `/admin/login` | 200 |
| `/admin/rooms/new` | 200 |

**Fixes verified this pass:**
- `src/app/rooms/page.tsx` — unclosed `<form>` fixed (was causing 500 on the whole site cascade).
- `src/app/donate/page.tsx` — mangled nested SVG/`</path>` block replaced with one clean `<svg>`.
- `src/app/parampara/page.tsx` — same SVG bug pattern, fixed.
- `src/lib/bookings.ts:44` — missing `>>` closing `Promise<Array<{...}>>` return type fixed.
- `zod` reinstalled cleanly (node_modules entry was corrupt — no `package.json`).
- Admin panel: content-save now uses stable `getElementById("content-card-${id}")` instead of `document.activeElement.closest(...)`.
- `/admin/login` aligned to the `admin_auth` localStorage key shared with `/admin`.

## 2. API smoke tests

| Test | Request | Result |
|---|---|---|
| Booking API rejects incomplete payload | `POST /api/bookings` missing fields | `{"error":"Missing required fields"}` ✔ |
| Admin login rejects bad credentials (PB down) | `POST /api/admin/login` | `{"error":"Something went wrong."}` — graceful, no crash ✔ |
| POST-only routes reject GET | `GET /api/bookings`, `GET /api/admin/login` | 405 ✔ |

## 3. Admin panel features (compile + code review)

- Booking verification: UTR input + payment screenshot upload → confirm (`confirmed`) or reject (`rejected` + reason). ✔
- Monthly calendar with ‹/› navigation; status filters (pending/confirmed/rejected/cancelled/expired/all). ✔
- Rooms: list, delete, add-room form (react-hook-form + zod). ✔
- Settings: UPI ID + trust name + QR image upload → saved to `settings` collection. ✔
- Content: per-card bilingual editing with per-card save. ✔
- **CSV export added**: bookings tab → "Export CSV" downloads the currently filtered booking list (reference, guest, phone, email, room, dates, status, UTR, note, created). ✔
- Auth: login via `/api/admin/login`, session in localStorage `admin_auth`, PB authStore import; logout clears both. ✔

## 4. Booking form (code-level checks)

- Room availability: overlap query in `isRoomTypeAvailable` — existing `check_in < new_check_out AND check_out > new_check_in`, excluding cancelled/expired/rejected/pending. ✔
- CAPTCHA: server-generated math question (two numbers 1–9), answer verified server-side in `/api/bookings` by recomputing the sum; wrong/expired answers rejected. ✔
- Rate limit: in-memory limiter, 5 requests/min per IP, 429 response when exceeded. ✔
- Deposit flow: booking created as `pending`; admin must verify UPI manually (UTR + screenshot) before it becomes `confirmed`. ✔

## 5. Scripts

| Script | Verified |
|---|---|
| `scripts/auto-release.cjs` | Reads PocketBase, marks pending bookings older than 48h as `expired` with an internal note. Requires `PB_ADMIN_EMAIL`/`PB_ADMIN_PASSWORD`. Cron example in README. |
| `scripts/backup.sh` | Tars `$PB_DATA_DIR`, keeps last 7, exits 1 if data dir missing. Cron example in README. |

## 6. Known limitations / not tested

- **No live PocketBase was running** during this pass, so real data flows (creating a booking, confirming it, CSV contents) were verified by code review, not end-to-end.
- Rate limiter is in-memory per server process — a multi-server deployment would need shared storage (Redis) to stay accurate.
- `src/app/rooms/page.tsx` still has minor pre-existing issues: identical Hindi/English branches for the room name, a hardcoded "Number of days: 2" label, and non-standard `minDate` attributes on date inputs.
- 48-hour auto-release timing depends on the cron job actually being scheduled on the host (see README § Cron Jobs).

## 7. Cost check

All components (Next.js, Tailwind, PocketBase/SQLite, manual UPI) are free. Hosting options in README total ₹0–500/month, consistent with the non-profit constraint.
