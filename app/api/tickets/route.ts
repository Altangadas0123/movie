import { NextResponse } from "next/server";
import { z } from "zod";
import { getTakenSeats, saveValues, SeatConflictError } from "@/lib/cloud-storage";
import { HALLS } from "@/constants/hall";

const slotSchema = z.object({
  movieId: z.coerce.number().int().positive(),
  showDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  showtime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  hall: z.enum(["A", "B", "C", "D", "E"]),
});

const ticketSchema = slotSchema.extend({
  movieName: z.string().min(1),
  date: z.string().min(1),
  seats: z
    .array(z.string().regex(/^[A-J](?:[1-9]|1[0-4])$/))
    .min(1)
    .max(8)
    .refine((seats) => new Set(seats).size === seats.length),
  ticketHolder: z.string().trim().min(2).max(80),
  phoneNumber: z.string().regex(/^\d{8}$/),
  total: z.number().nonnegative(),
});

const isValidSeat = (hallId: keyof typeof HALLS, seatId: string) => {
  const match = /^([A-J])(\d{1,2})$/.exec(seatId);
  if (!match) return false;

  const rowIndex = match[1].charCodeAt(0) - 65;
  const column = Number(match[2]);
  const hall = HALLS[hallId];

  return (
    rowIndex < hall.rows &&
    column <= hall.columns &&
    !hall.removed.some((removedSeat) => removedSeat === seatId)
  );
};

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = slotSchema.safeParse({
    movieId: url.searchParams.get("movieId"),
    showDate: url.searchParams.get("showDate"),
    showtime: url.searchParams.get("showtime"),
    hall: url.searchParams.get("hall"),
  });

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid showtime." }, { status: 400 });
  }

  try {
    const takenSeats = await getTakenSeats(parsed.data);
    return NextResponse.json(
      { takenSeats },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to load taken seats from Vercel Blob:", error);
    return NextResponse.json(
      { error: "Could not load seat availability." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = ticketSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid ticket data." }, { status: 400 });
  }

  if (!parsed.data.seats.every((seatId) => isValidSeat(parsed.data.hall, seatId))) {
    return NextResponse.json({ error: "Invalid seat selection." }, { status: 400 });
  }

  try {
    const id = await saveValues(parsed.data);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    if (error instanceof SeatConflictError) {
      return NextResponse.json(
        {
          error: "Some selected seats are no longer available.",
          takenSeats: error.takenSeats,
        },
        { status: 409 },
      );
    }

    console.error("Failed to save ticket to Vercel Blob:", error);
    return NextResponse.json({ error: "Failed to save ticket." }, { status: 500 });
  }
}