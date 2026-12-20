"use client";

import { Button } from "@/components/ui/button";
import type { HallConfig } from "@/constants/hall";

type ScreenSeatsProps = {
  hall: HallConfig;
  toggleSeat: (seatId: string) => void;
  activeSeat: string[];
  takenSeats: string[];
};

type SeatRowProps = Pick<
  ScreenSeatsProps,
  "activeSeat" | "takenSeats" | "toggleSeat"
> & {
  hall: HallConfig;
  rowLabel: string;
};

const SeatRow = ({
  hall,
  rowLabel,
  toggleSeat,
  activeSeat,
  takenSeats,
}: SeatRowProps) => {
  const isVipRow = hall.vipRows.includes(rowLabel);

  return (
    <div className="w-fit flex justify-center items-center gap-6">
      <div
        aria-hidden="true"
        className="w-3 h-3.75 text-[10px] flex justify-center items-center leading-3.25 text-[#A1A1A1]"
      >
        {rowLabel}
      </div>

      <div className="flex gap-2">
        {Array.from({ length: hall.columns }, (_, columnIndex) => {
          const seatNumber = columnIndex + 1;
          const seatId = `${rowLabel}${seatNumber}`;
          const isRemoved = hall.removed.includes(seatId);
          const hasAisleAfter = hall.aislesAfter.includes(seatNumber);
          const isTaken = takenSeats.includes(seatId);
          const isActive = !isTaken && activeSeat.includes(seatId);

          return (
            <div
              key={seatId}
              className={hasAisleAfter ? "mr-5" : ""}
            >
              {isRemoved ? (
                <div aria-hidden="true" className="w-8 h-8 invisible" />
              ) : (
                <Button
                  type="button"
                  aria-label={`Seat ${seatId}${isTaken ? ", taken" : isActive ? ", selected" : ""}`}
                  aria-pressed={isActive}
                  disabled={isTaken}
                  onClick={() => toggleSeat(seatId)}
                  className={`w-8 h-8 flex justify-center pt-2 pb-2.75 border-x-0 border-t-0 border-b-[3px] rounded-t-[10px] rounded-b-[3px] text-[10px] ${
                    isTaken
                      ? "border-[#52525B] bg-[#27272A] text-[#71717A]"
                      : isActive
                        ? "border-[#9F0712] bg-[#E5E5E5] text-[#171717] hover:bg-[#f2f2f295]"
                        : isVipRow
                          ? "border-[#E17100] bg-[#FE9A0033] text-[#FEE685] hover:bg-[#92400E]"
                          : "border-[#71717B] bg-[#71717B33] text-[#FAFAFA]"
                  }`}
                >
                  {seatNumber}
                </Button>
              )}
            </div>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="w-3 h-3.75 text-[10px] flex justify-center items-center leading-3.25 text-[#A1A1A1]"
      >
        {rowLabel}
      </div>
    </div>
  );
};

export const ScreenSeats = ({
  hall,
  toggleSeat,
  activeSeat,
  takenSeats,
}: ScreenSeatsProps) => (
  <div className="flex flex-col items-center justify-center w-141 h-fit space-y-2">
    {Array.from({ length: hall.rows }, (_, index) => {
      const rowLabel = String.fromCharCode(65 + index);

      return (
        <SeatRow
          key={rowLabel}
          hall={hall}
          rowLabel={rowLabel}
          toggleSeat={toggleSeat}
          activeSeat={activeSeat}
          takenSeats={takenSeats}
        />
      );
    })}
  </div>
);