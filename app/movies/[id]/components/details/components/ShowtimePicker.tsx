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
    <section className="w-full min-w-0 max-w-full">
      <div className="mb-6 min-w-0">
        <StepHeader step="01" title="Pick your moment" rightText="Asia/Ulaanbaatar" />
      </div>

      <div className="flex flex-col gap-7 mb-12 min-w-0">
        <div className=" w-full min-w-0 max-w-full overflow-x-auto pb-1">
          <DateSelector
            movie={movie}
            selectedDate={selectedDate}
            onDateSelect={onDateSelect}
            onTimeSelect={onTimeSelect}
            onResetSelection={onResetSelection}
          />
        </div>
      </div>
    </section>
  );
};