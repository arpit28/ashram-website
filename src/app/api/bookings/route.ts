import { pb } from "@/lib/pocketbase";
import { isRoomTypeAvailable } from "@/lib/bookings";

// Rate limiting for public booking creation (simple in-memory limiter)
const RATE_LIMIT = 5; // requests per minute
const hits: Record<string, number[]> = {};

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const list = (hits[key] = hits[key] || []).filter((t) => now - t < 60000);
  if (list.length >= RATE_LIMIT) return true;
  list.push(now);
  hits[key] = list;
  return false;
}

// Verify CAPTCHA: recompute the expected answer from the question
function verifyCaptcha(question: string, answer: string | number): boolean {
  const parts = question.split("+");
  if (parts.length !== 2) return false;
  const a = parseInt(parts[0].trim(), 10);
  const b = parseInt(parts[1].trim(), 10);
  if (isNaN(a) || isNaN(b)) return false;
  return String(a + b) === String(answer).trim();
}

export async function POST(request: Request) {
  try {
    // Rate limit: 5 booking submissions per minute per IP
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return Response.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const body = await request.json();
    const {
      room_type, check_in, check_out, num_guests,
      guest_name, guest_phone, guest_city,
      reference_id, captcha_question, captcha_answer,
    } = body;

    // Validate required fields
    if (!room_type || !check_in || !check_out || !num_guests ||
        !guest_name || !guest_phone || !guest_city || !reference_id) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Validate CAPTCHA
    if (!captcha_question || !captcha_answer) {
      return Response.json({ error: "CAPTCHA required" }, { status: 400 });
    }
    if (!verifyCaptcha(captcha_question, captcha_answer)) {
      return Response.json({ error: "Incorrect CAPTCHA answer" }, { status: 400 });
    }

    // Validate date range
    if (check_out <= check_in) {
      return Response.json({ error: "Check-out must be after check-in" }, { status: 400 });
    }

    // Check room availability (prevents double booking)
    const isAvailable = await isRoomTypeAvailable(room_type, check_in, check_out);
    if (!isAvailable) {
      return Response.json({ error: "Selected room type is not available for these dates" }, { status: 409 });
    }

    // Create booking with status pending (awaiting UPI deposit)
    const booking = await pb.collection("bookings").create({
      room_type,
      check_in,
      check_out,
      num_guests,
      guest_name,
      guest_phone,
      guest_city,
      status: "pending",
      utr_id: "",
      reference_id,
      internal_note: "",
    });

    return Response.json({ success: true, id: booking.id }, { status: 201 });
  } catch (error: any) {
    return Response.json({ error: error.message || "Failed to create booking" }, { status: 500 });
  }
}