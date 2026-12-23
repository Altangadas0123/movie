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
  takenSeats: string[];
  availabilityError: string | null;
  toggleSeat: (seatId: string) => void;
};

export const SeatPicker = ({
  hall,
  hallId,
  isTimeSelected,
  activeSeat,
  takenSeats,
  availabilityError,
  toggleSeat,
}: SeatPickerProps) => {
  return (
    <div className="flex flex-col gap-6 w-full">
      <StepHeader step="02" title="Find your favorite seat" rightText={`Hall ${hallId}`} />

      <div className="flex w-full flex-col items-center">
        {isTimeSelected ? (
          <div className="w-full flex items-center justify-center">
            <Hall
              hall={hall}
              toggleSeat={toggleSeat}
              activeSeat={activeSeat}
              takenSeats={takenSeats}
            />
          </div>
        ) : (
          <div className="w-full h-fit flex items-center justify-center">
            <ChooseYourShowtime />
          </div>
        )}

        <Legend />
        {availabilityError && (
          <p role="status" className="mt-2 text-sm text-[#F87171]">
            {availabilityError}
          </p>
        )}
      </div>
    </div>
  );
};