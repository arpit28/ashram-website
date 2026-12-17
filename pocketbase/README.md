# PocketBase Schema for Hari Bol Mandir

## Collections

### 1. `rooms` (base)
- `name` (text, required) - e.g. "Deluxe Double"
- `capacity` (number, required)
- `total_rooms` (number, required)
- `facilities` (text) - Comma separated or JSON
- `price_per_night` (number, required)
- `description_hi` (text)
- `description_en` (text)
- `photos` (file, multiple, images only)

### 2. `bookings` (base)
- `room_type` (relation, required, single, collection: rooms)
- `check_in` (date, required)
- `check_out` (date, required)
- `num_guests` (number, required)
- `guest_name` (text, required)
- `guest_phone` (text, required)
- `guest_city` (text, required)
- `status` (select, required, options: pending, confirmed, rejected, cancelled, expired)
- `utr_id` (text, unique)
- `payment_screenshot` (file, single, images only)
- `reference_id` (text, required, unique)
- `internal_note` (text)
- `guest_id_doc` (file, single, images/pdf, admin-only)

### 3. `settings` (base)
- `key` (text, required, unique)
- `value` (json)

### 4. `content` (base)
- `page` (select, required, options: home, guruji, parampara, ashram, contact)
- `section` (text, required)
- `title_hi` (text)
- `title_en` (text)
- `body_hi` (editor)
- `body_en` (editor)
- `images` (file, multiple, images only)

## Access Rules
- `rooms`: List/View (Public), Create/Edit/Delete (Admin)
- `bookings`: List/View (None), Create (Public - with rate limit), Edit/Delete (Admin)
- `settings`: View (Public), Edit (Admin)
- `content`: View (Public), Edit (Admin)
