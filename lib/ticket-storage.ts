import type { TicketData } from "@/types/Booking";

const KEY = "lastTicket";

export const saveTicket = (ticket: TicketData) => {
  sessionStorage.setItem(KEY, JSON.stringify(ticket));
};

export const loadTicket = (): TicketData | null => {
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as TicketData;
  } catch {
    return null;
  }
};

export const maskPhone = (phone: string) => `•••• ••••${phone.slice(8)}`;