import type { MovieShowtime } from "@/types/Booking";
import { DateSelector } from "./DateSelector";
import { StepHeader } from "./StepHeader";

type ShowtimePickerProps = {
  movie: MovieShowtime;
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  onTimeSelect: () => void;
  onResetSelection: () => void;
};

export const ShowtimePicker = ({
  movie,
  selectedDate,
  onDateSelect,
  onTimeSelect,
  onResetSelection,
}: ShowtimePickerProps) => {
  return (
    <>
      <div className="mb-6">
        <StepHeader step="01" title="Pick your moment" rightText="Asia/Ulaanbaatar" />
      </div>

      <div className="flex flex-col gap-7 mb-12">
        <div className="flex">
          <DateSelector
            movie={movie}
            selectedDate={selectedDate}
            onDateSelect={onDateSelect}
            onTimeSelect={onTimeSelect}
            onResetSelection={onResetSelection}
          />
        </div>
      </div>
    </>
  );
};