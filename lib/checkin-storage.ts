const KEY = "checkedInTickets";

const readIds = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
};

export const isCheckedIn = (bookingId: string) => readIds().includes(bookingId);

export const markCheckedIn = (bookingId: string) => {
  const ids = readIds();
  if (!ids.includes(bookingId)) {
    localStorage.setItem(KEY, JSON.stringify([...ids, bookingId]));
  }
};