import type { ScannedTicket } from "@/types/scan";

const CHECKED_IN_KEY = "checkedInTickets";
const SCANNED_KEY = "scannedTicket";

const readIds = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(CHECKED_IN_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
};

export const isCheckedIn = (bookingId: string) => readIds().includes(bookingId);

export const markCheckedIn = (bookingId: string) => {
  const ids = readIds();
  if (!ids.includes(bookingId)) {
    localStorage.setItem(CHECKED_IN_KEY, JSON.stringify([...ids, bookingId]));
  }
};

// /scan хуудаснаас /check-in руу дамжуулах тасалбар
export const saveScannedTicket = (ticket: ScannedTicket) => {
  sessionStorage.setItem(SCANNED_KEY, JSON.stringify(ticket));
};

export const loadScannedTicket = (): ScannedTicket | null => {
  const raw = sessionStorage.getItem(SCANNED_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ScannedTicket;
  } catch {
    return null;
  }
};