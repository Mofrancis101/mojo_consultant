import { handleBooking } from "@/lib/booking";

const MAX_BYTES = 10_000;

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BYTES)
    return Response.json({ ok: false, code: "invalid", message: "The request was too large." }, { status: 413 });

  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    input = null;
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const { status, body } = await handleBooking(input, ip);
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
