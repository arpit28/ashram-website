# Hari Bol Mandir — Ashram Website & Booking System

A free, mobile-first website and room-booking system for the Hari Bol Mandir ashram in Vrindavan.

---

## Table of Contents
- [Features](#features)
- [Tech Stack (all free)](#tech-stack-all-free)
- [Setup](#setup)
- [PocketBase Collections](#pocketbase-collections)
- [Environment Variables](#environment-variables)
- [Running Locally](#running-locally)
- [Cron Jobs](#cron-jobs)
- [Admin Guide / एडमिन गाइड](#admin-guide-एडमिन-गाइड)
- [Cost](#cost)

---

## Features

- **Pages:** Home, Guru, Parampara, Ashram, Rooms/Booking, Donate, Contact
- **Hindi / English toggle** on every page (persisted per session in browser)
- **Room booking** with a ₹200 UPI deposit (manual verification by admin — no payment gateway)
- **Double-booking prevention** — availability overlap check before each booking
- **48-hour auto-release** — pending bookings that are not verified in time are automatically expired
- **Admin panel** — booking verification (UTR + screenshot), room management, calendar view, editable content, UPI settings
- **CAPTCHA** (math) + rate limiting (5 req/min per IP) on the booking form
- **Mobile-first, slow-connection friendly** design (saffron/cream devotional palette)

---

## Tech Stack (all free)

| Layer | Tool | Cost |
|---|---|---|
| Frontend | Next.js (App Router) | Free |
| Styling | Tailwind CSS | Free |
| Backend / DB | PocketBase (SQLite) | Free, single binary |
| Auth | PocketBase superuser admin | Free |
| Hosting (free option) | Any VPS / Oracle Cloud Free Tier / Railway free tier | Free |
| UPI payments | Manual UPI transfer + admin verification | Free |

> **Constraint:** This is a non-profit project. Only free or near-free tools are used.

---

## Setup

### 1. Install dependencies
```bash
cd haribol-mandir
npm install
```

### 2. Set up PocketBase
PocketBase is a single Go binary — no external database needed.

```bash
# Download PocketBase for your platform
# https://pocketbase.io/docs/
# Place the binary in your project root, then:
mkdir -p .pb_data
./pocketbase start --data .pb_data
```

PocketBase will be available at `http://127.0.0.1:8090`.

### 3. Create the PocketBase admin account
Open `http://127.0.0.1:8090/_/` → create an admin user (this is the **superuser** for the admin panel and the auto-release script).

### 4. Create the collections
Open `http://127.0.0.1:8090/_/` → Collections and create the following:

**`rooms`**
| Field | Type | Notes |
|---|---|---|
| name | text | Room type name |
| description | text | |
| capacity | number | Max guests |
| price_per_night | number | ₹ per night |
| image | file | Optional |

**`bookings`**
| Field | Type | Notes |
|---|---|---|
| reference_id | text | Auto-generated, unique |
| guest_name | text | |
| guest_phone | text | |
| email | text | |
| room_type | text | references `rooms.id` |
| check_in | date | |
| check_out | date | |
| status | select | `pending` / `confirmed` / `rejected` / `cancelled` / `expired` |
| utr_id | text | UTR number after UPI payment |
| payment_screenshot | file | Admin uploads |
| internal_note | text | Admin notes |
| created | auto | Auto-set by PocketBase |

**`settings`**
| Field | Type | Notes |
|---|---|---|
| key | text | e.g. `site` |
| value | json | e.g. `{"upi_id":"...","trust_name":"...","qr_image":"..."}` |

**`content`**
| Field | Type | Notes |
|---|---|---|
| page | select | `home` / `guru` / `parampara` / `ashram` / `donate` / `contact` |
| section | text | |
| title_hi | text | |
| title_en | text | |
| body_hi | text | |
| body_en | text | |

**`admins`**
| Field | Type | Notes |
|---|---|---|
| email | text | Unique |
| password | text | Hashed (use PocketBase auth) |

> **Tip:** The `admins` collection should be a PocketBase auth collection. The admin login endpoint (`/api/admin/login`) calls `pb.admins.authWithPassword(email, password)`.

---

## Environment Variables

Create a `.env.local` file in the project root:

```
NEXT_PUBLIC_POCKETBASE_URL=http://127.0.0.1:8090
PB_ADMIN_EMAIL=your-admin@haribolmandir.org
PB_ADMIN_PASSWORD=your-strong-password
```

- `NEXT_PUBLIC_POCKETBASE_URL` — used by the frontend and the admin panel
- `PB_ADMIN_EMAIL` / `PB_ADMIN_PASSWORD` — used by `scripts/auto-release.cjs`
- `RELEASE_AFTER_HOURS` — optional, default `48`, controls how long a pending booking stays open

---

## Running Locally

```bash
npm run dev
# → http://localhost:3000
```

For production:
```bash
npm run build
npm start
```

---

## Cron Jobs

### Auto-release (every hour)
Pending bookings older than 48 hours are automatically marked `expired`.

```bash
# crontab -e
0 * * * * cd /path/to/haribol-mandir && \
  PB_ADMIN_EMAIL=... PB_ADMIN_PASSWORD=... \
  node scripts/auto-release.cjs >> /var/log/haribol-autorelease.log 2>&1
```

### Daily backup (3 AM)
Tars the PocketBase data directory; keeps the last 7.

```bash
0 3 * * * cd /path/to/haribol-mandir && \
  PB_DATA_DIR=/path/to/.pb_data \
  BACKUP_DIR=/path/to/haribol-mandir/backups \
  ./scripts/backup.sh >> /var/log/haribol-backup.log 2>&1
```

> **Note:** Stop PocketBase before running a backup for a fully consistent snapshot. The script works live but a stopped server gives the safest backup.

---

## Admin Guide / एडमिन गाइड

**Login URL:** `/admin`  (or `/admin/login`)

### Verifying a pending booking / लंबित बुकिंग की जाँच
1. Open the **Bookings** tab.
2. Find the booking in **Pending** status (yellow).
3. Enter the **UTR number** from the guest's UPI screenshot.
4. Upload the **payment screenshot** (click the file input next to the UTR field).
5. Click **Confirm** — the booking becomes `confirmed` and the room is held.
6. To reject, enter a reason in the prompt and click **Reject** — status becomes `rejected` and the room is freed.

> **Hindi:** बुकिंग परम (Pending) स्थिति में होगी। UTR नंबर भरें, स्क्रीनशॉट अपलोड करें, "Confirm" दबाएँ। मना करने के लिए "Reject" दबाएँ और कारण बताएँ।

### Adding a room / कमरा जोड़ना
- Go to **Rooms** tab → click **Add Room** → fill in name, capacity, price, description.
- Use **Delete** to remove a room type.

> **Hindi:** "Rooms" टैब पर जाएँ → "Add Room" दबाएँ → नाम, क्षमता, दाम भरें। हटाने के लिए "Delete" दबाएँ।

### Editing page content / पेज कंटेंट बदलना
- Go to **Content** tab.
- Each block is a card — edit the Hindi/English title and body, then click **Save** on that card.

> **Hindi:** "Content" टैब पर जाएँ। प्रत्येक कार्ड में हिंदी/अंग्रेज़ी शीर्षक और विवरण बदलें, फिर "Save" दबाएँ।

### Changing UPI details / UPI विवरण बदलना
- Go to **Settings** tab.
- Enter the new **UPI ID** and **Trust Name**.
- Upload a new **QR image** (optional).
- Click **Save**.

> **Hindi:** "Settings" टैब पर जाएँ → नया UPI ID और Trust Name भरें → QR अपलोड करें (वैकल्पिक) → "Save" दबाएँ।

### Calendar view / कैलेंडर
The **Bookings** tab shows a monthly calendar. Coloured dots mark confirmed (green) and pending (yellow) check-in dates. Use the ‹ / › arrows to navigate months.

> **Hindi:** "Bookings" टैब में मासिक कैलेंडर दिखाया गया है। हरे बिंदु = पुष्टि बुकिंग, पीले बिंदु = लंबित बुकिंग। तीर से महीने बदलें।

### Multiple admin accounts / अधिक एडमिन खाते
Add more accounts in PocketBase → Collections → `admins`. The admin panel and auto-release both use PocketBase superuser auth.

> **Hindi:** PocketBase → Collections → `admins` में और खाते जोड़ें। एडमिन पैनल और ऑटो-रिलीज़ दोनों PocketBase auth का उपयोग करते हैं।

---

## Cost

| Item | Cost |
|---|---|
| Next.js frontend | Free (open source) |
| PocketBase | Free (single binary, no license) |
| SQLite (inside PocketBase) | Free |
| VPS / Free-tier host | Free (Oracle Cloud, Railway free tier) or ~₹500/mo (Hetzner, DigitalOcean $5 tier) |
| Domain | ~₹700/yr (or free subdomain) |
| Payment gateway | Free — manual UPI, no API fees |

**Total running cost: ₹0 – ₹500/month** depending on host choice.
