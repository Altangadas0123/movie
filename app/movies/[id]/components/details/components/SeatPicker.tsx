import type { HallConfig } from "@/constants/hall";
import type { HallId } from "@/types/Booking";
import { Hall } from "./Hall";
import { ChooseYourShowtime } from "./ChooseYourShowtime";
import { Legend } from "./Legend";
import { StepHeader } from "./StepHeader";

type SeatPickerProps = {
  hall: HallConfig;
  hallId: HallId;
  isTimeSelected: boolean;
  activeSeat: string[];
  toggleSeat: (seatId: string) => void;
};

export const SeatPicker = ({ hall, hallId, isTimeSelected, activeSeat, toggleSeat }: SeatPickerProps) => {
  return (
    <div className="flex flex-col gap-6">
      <StepHeader step="02" title="Find your favorite seat" rightText={`Hall ${hallId}`} />

      <div className="flex flex-col items-center">
        {isTimeSelected ? (
          <div className="w-full h-[507.5px] flex items-center justify-center">
            <Hall hall={hall} toggleSeat={toggleSeat} activeSeat={activeSeat} />
          </div>
        ) : (
          <div className="w-full h-fit flex items-center justify-center">
            <ChooseYourShowtime />
          </div>
        )}

        <Legend />
      </div>
    </div>
  );
};