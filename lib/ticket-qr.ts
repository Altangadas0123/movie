import { z } from "zod";
import type { TicketData } from "@/types/Booking";
import type { ScannedTicket } from "@/types/scan";

// "Box Office" тасалбарыг бусад QR-аас ялгах тэмдэг
const PREFIX = "BOXOFFICE1:";

const qrSchema = z.object({
  id: z.string(),
  t: z.string(),
  d: z.string(),
  s: z.string(),
  h: z.string(),
  q: z.array(z.string()),
  p: z.number(),
  n: z.string(),
  ph: z.string(),
});

// Тасалбарыг QR-д хийх текст болгоно (түлхүүрийг богино байлгав)
export const encodeTicketQr = (ticket: TicketData) =>
  PREFIX +
  JSON.stringify({
    id: ticket.bookingId,
    t: ticket.movieTitle,
    d: ticket.date,
    s: ticket.showtime,
    h: String(ticket.hallId),
    q: ticket.seats.map((seat) => seat.id),
    p: ticket.totalPrice,
    n: ticket.holderName,
    ph: ticket.holderPhone.slice(-2),
  });

// QR-аас уншсан текстийг шалгаж буцаана. Буруу бол null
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