import { useState } from "react";
import type { HallConfig } from "@/constants/hall";
import { VIP_PRICE, STANDARD_PRICE } from "@/constants/Price";
import type { SelectedSeat } from "@/types/Booking";

export const useSeatSelection = (hall: HallConfig) => {
  const [activeSeat, setActiveSeat] = useState<string[]>([]);

  const toggleSeat = (seatId: string) => {
    setActiveSeat((prev) =>
      prev.includes(seatId) ? prev.filter((id) => id !== seatId) : [...prev, seatId]
    );
  };

  const clearSeats = () => setActiveSeat([]);

  const isVipSeat = (seatId: string) => hall.vipRows.includes(seatId.charAt(0));

  const selectedSeats: SelectedSeat[] = activeSeat.map((seatId) => ({
    id: seatId,
    price: isVipSeat(seatId) ? VIP_PRICE : STANDARD_PRICE,
  }));

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return {
    activeSeat,
    selectedSeats,
    seatCount: activeSeat.length,
    totalPrice,
    toggleSeat,
    clearSeats,
  };
};