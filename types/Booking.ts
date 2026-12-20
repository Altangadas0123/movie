import type { HALLS } from "@/constants/hall";

export type HallId = keyof typeof HALLS;

export type MovieShowtime = {
  id: number;
  title: string;
  time?: string;
  poster_path?: string | null;
};

export type SelectedSeat = {
  id: string;
  price: number;
};

export type TicketData = {
  bookingId: string;
  movieTitle: string;
  posterPath?: string | null;
  date: string; 
  showtime: string;
  hallId: HallId;
  seats: SelectedSeat[];
  totalPrice: number;
  holderName: string;
  holderPhone: string;
};

export type Credits = {
  
}