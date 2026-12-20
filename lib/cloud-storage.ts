import "server-only";
import { put } from "@vercel/blob";
import { randomUUID } from "crypto";

export type TicketInput = {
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

export const saveValues = async (values: TicketInput) => {
  const id = randomUUID();
  const newData = {
    id,
    ...values,
    qr: values.qr ?? id,
    createdAt: new Date().toISOString(),
  };

  await put(`users/${id}.json`, JSON.stringify(newData), {
    access: "private",
    contentType: "application/json",
  });

  return id;
};