import { useCallback, useState } from "react";
import type { HallConfig } from "@/constants/hall";
import { VIP_PRICE, STANDARD_PRICE } from "@/constants/Price";
import type { SelectedSeat } from "@/types/Booking";

export const useSeatSelection = (hall: HallConfig) => {
  const [activeSeat, setActiveSeat] = useState<string[]>([]);

  const toggleSeat = (seatId: string) => {
    setActiveSeat((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((id) => id !== seatId);
      }
      return prev.length >= 8 ? prev : [...prev, seatId];
    });
  };

  const clearSeats = () => setActiveSeat([]);

  const removeUnavailableSeats = useCallback((unavailableSeats: string[]) => {
    setActiveSeat((currentSeats) => {
      const availableSeats = currentSeats.filter(
        (seatId) => !unavailableSeats.includes(seatId),
      );
      return availableSeats.length === currentSeats.length
        ? currentSeats
        : availableSeats;
    });
  }, []);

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
    removeUnavailableSeats,
  };
};