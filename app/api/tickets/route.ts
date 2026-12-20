import { NextResponse } from "next/server";
import { z } from "zod";
import { saveValues } from "@/lib/cloud-storage";

const ticketSchema = z.object({
  movieName: z.string().min(1),
  date: z.string().min(1),
  showtime: z.string().min(1),
  hall: z.string().min(1),
  seats: z.array(z.string()).min(1),
  ticketHolder: z.string().trim().min(2).max(80),
  phoneNumber: z.string().regex(/^\d{8}$/),
  total: z.number().nonnegative(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = ticketSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid ticket data." }, { status: 400 });
  }

  try {
    const id = await saveValues(parsed.data);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    console.error("Failed to save ticket to Vercel Blob:", error);
    return NextResponse.json({ error: "Failed to save ticket." }, { status: 500 });
  }
}