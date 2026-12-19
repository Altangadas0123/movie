export type ScannedTicket = {
  bookingId: string;
  movieTitle: string;
  posterPath?: string | null;
  date: string;
  showtime: string;
  hallId: string;
  seats: string[];
  totalPrice: number;
  holderName: string;
  phoneLast2: string;
};

export type ScannerStatus = "idle" | "starting" | "scanning" | "denied" | "unsupported";