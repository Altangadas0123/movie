import { z } from "zod";
import type { TicketData } from "@/types/Booking";
import type { ScannedTicket } from "@/types/scan";

const PREFIX = "BOXOFFICE1:";

const qrSchema = z.object({
  id: z.string(),
  t: z.string(),
  po: z.string().optional(),
  d: z.string(),
  s: z.string(),
  h: z.string(),
  q: z.array(z.string()),
  p: z.number(),
  n: z.string(),
  ph: z.string(),
});

export const encodeTicketQr = (ticket: TicketData) =>
  PREFIX +
  JSON.stringify({
    id: ticket.bookingId,
    t: ticket.movieTitle,
    po: ticket.posterPath ?? undefined,
    d: ticket.date,
    s: ticket.showtime,
    h: String(ticket.hallId),
    q: ticket.seats.map((seat) => seat.id),
    p: ticket.totalPrice,
    n: ticket.holderName,
    ph: ticket.holderPhone.slice(-2),
  });

export const parseTicketQr = (text: string): ScannedTicket | null => {
  if (!text.startsWith(PREFIX)) return null;

  try {
    const result = qrSchema.safeParse(JSON.parse(text.slice(PREFIX.length)));
    if (!result.success) return null;

    const data = result.data;
    if (Number.isNaN(Date.parse(data.d))) return null;

    return {
      bookingId: data.id,
      movieTitle: data.t,
      posterPath: data.po,
      date: data.d,
      showtime: data.s,
      hallId: data.h,
      seats: data.q,
      totalPrice: data.p,
      holderName: data.n,
      phoneLast2: data.ph,
    };
  } catch {
    return null;
  }
};