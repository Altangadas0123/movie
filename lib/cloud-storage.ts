import "server-only";
import { del, list, put } from "@vercel/blob";
import { randomUUID } from "crypto";

export type SeatSlot = {
  movieId: number;
  showDate: string;
  showtime: string;
  hall: string;
};

export type TicketInput = {
  movieId: number;
  showDate: string;
  movieName: string;
  date: string;
  showtime: string;
  hall: string;
  seats: string[];
  ticketHolder: string;
  phoneNumber: string | number;
  total: number;
  qr?: string;
};

export class SeatConflictError extends Error {
  constructor(public readonly takenSeats: string[]) {
    super("One or more selected seats are already taken.");
    this.name = "SeatConflictError";
  }
}

const getSeatPrefix = ({ movieId, showDate, showtime, hall }: SeatSlot) =>
  `seat-reservations/${movieId}/${showDate}/${showtime.replace(":", "-")}/${hall}/`;

const getSeatPath = (slot: SeatSlot, seatId: string) =>
  `${getSeatPrefix(slot)}${seatId}.json`;

export const getTakenSeats = async (slot: SeatSlot) => {
  const prefix = getSeatPrefix(slot);
  const seatIds: string[] = [];
  let cursor: string | undefined;

  do {
    const result = await list({ prefix, limit: 1000, cursor });
    for (const blob of result.blobs) {
      const seatId = blob.pathname.slice(prefix.length).replace(/\.json$/, "");
      if (seatId) seatIds.push(seatId);
    }
    cursor = result.hasMore ? result.cursor : undefined;
  } while (cursor);

  return seatIds;
};

export const saveValues = async (values: TicketInput) => {
  const id = randomUUID();
  const slot = {
    movieId: values.movieId,
    showDate: values.showDate,
    showtime: values.showtime,
    hall: values.hall,
  };
  const acquiredPaths: string[] = [];
  const ticketPath = `users/${id}.json`;

  try {
    for (const seatId of values.seats) {
      const path = getSeatPath(slot, seatId);

      try {
        await put(
          path,
          JSON.stringify({ bookingId: id, seatId }),
          {
            access: "private",
            addRandomSuffix: false,
            contentType: "application/json",
            cacheControlMaxAge: 60,
          },
        );
        acquiredPaths.push(path);
      } catch (error) {
        const existing = await list({ prefix: path, limit: 1 });
        if (existing.blobs.some((blob) => blob.pathname === path)) {
          throw new SeatConflictError([seatId]);
        }
        throw error;
      }
    }

    const newData = {
      id,
      ...values,
      qr: values.qr ?? id,
      createdAt: new Date().toISOString(),
    };

    await put(ticketPath, JSON.stringify(newData), {
      access: "private",
      contentType: "application/json",
    });

    return id;
  } catch (error) {
    try {
      if (acquiredPaths.length > 0) await del(acquiredPaths);
    } catch (cleanupError) {
      console.error("Failed to release seat reservations after booking error:", cleanupError);
    }
    throw error;
  }
};