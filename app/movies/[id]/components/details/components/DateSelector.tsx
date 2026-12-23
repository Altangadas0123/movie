"use client";

import { addDays, format, isSameDay } from "date-fns";
import { Button } from "@/components/ui/button";

type DateSelectorProps = {
  movie: { time?: string };
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  onTimeSelect: () => void;
  onResetSelection: () => void;
};

export const DateSelector = ({
  movie,
  selectedDate,
  onDateSelect,
  onTimeSelect,
  onResetSelection,
}: DateSelectorProps) => {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, index) => addDays(today, index));

  const isShowtimePast = (selectedDayIndex: number, timeStr?: string) => {
    if (selectedDayIndex !== 0 || !timeStr) return false;

    const [hoursStr, minutesStr] = timeStr.split(":");
    const hours = Number(hoursStr);
    const minutes = Number(minutesStr);

    if (Number.isNaN(hours) || Number.isNaN(minutes)) return false;

    const now = new Date();
    const showtimeDate = new Date();
    showtimeDate.setHours(hours, minutes, 0, 0);

    return now > showtimeDate;
  };

  const activeDayIndex = days.findIndex((date) => isSameDay(date, selectedDate));
  const isPast = isShowtimePast(activeDayIndex, movie.time);

  const handleSelectDay = (date: Date) => {
    onDateSelect(date);
    onResetSelection();
  };

  return (
    <div className="flex flex-col gap-7 mb-12">
      <div className="flex gap-2 no-scrollbar overflow-x-auto">
        {days.map((date, index) => {
          const isActive = isSameDay(date, selectedDate);

          return (
            <Button
              type="button"
              onClick={() => handleSelectDay(date)}
              key={date.toISOString()}
              className={
                isActive
                  ? "w-24 h-16 flex flex-col items-center justify-center gap-1.5 rounded-[14px] border border-[black] bg-[#171717] shrink-0 hover:bg-[#5a5a5a] dark:bg-[#E5E5E5] dark:hover:bg-[#5a5a5a]"
                  : "w-24 h-16 flex flex-col items-center justify-center gap-1.5 rounded-[14px] border border-[#D6D3D1] bg-[#FFFFFF] shrink-0 hover:bg-[#8686867a] dark:bg-[#FFFFFF0B] dark:border-[#525252] dark:hover:bg-[#8686867a]"
              }
            >
              <span
                className={
                  isActive
                    ? "font-medium text-[10px] text-[#FAFAFA] uppercase dark:text-[#171717]"
                    : "font-medium text-[10px] text-[#0A0A0A] uppercase dark:text-[#FAFAFA]"
                }
              >
                {index === 0 ? "TODAY" : format(date, "EEE")}
              </span>
              <span
                className={
                  isActive
                    ? "font-medium text-sm text-[#FAFAFA] dark:text-[#171717]"
                    : "font-medium text-sm text-[#0A0A0A] dark:text-[#FAFAFA]"
                }
              >
                {format(date, "MMM d")}
              </span>
            </Button>
          );
        })}
      </div>

      <Button
        type="button"
        disabled={isPast || !movie.time}
        onClick={onTimeSelect}
        className={`w-fit h-12 radius-[10px] ${
          isPast
            ? "border border-[#4a48487c] bg-[#928f8f22] text-[#d1d0d04b]"
            : "border border-[#171717] bg-[#1717171A] dark:border-[#E5E5E5] dark:bg-[#E5E5E51A] text-[#171717] dark:text-[#E7E5E4] dark:hover:bg-[#8382829d]"
        }`}
      >
        {!movie.time
          ? "Showtime unavailable"
          : isPast
            ? `${movie.time} started`
            : movie.time}
      </Button>
    </div>
  );
};