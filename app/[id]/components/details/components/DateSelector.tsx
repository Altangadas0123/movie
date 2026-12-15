"use client";

import { addDays, format } from 'date-fns';
import { Button } from '@/components/ui/button'; 
import { useState } from 'react';
import { is } from 'date-fns/locale';

type DateSelectorProps = {
  movie: { time?: string };
  isTimeSelected: boolean;
  onTimeSelect: () => void;
  onResetSelection: () => void;
};


export const DateSelector = ({movie, isTimeSelected, onTimeSelect, onResetSelection}: any) => {
  const [activeBtn, setActiveBtn] = useState(0);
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

  const isPast = isShowtimePast(activeBtn, movie?.time);

  const handleSelectDay = (index: number) => {
    setActiveBtn(index);
    onResetSelection();
  };
  

  return (
    <div className="flex flex-col gap-7 mb-12">
      <div className="flex gap-2 overflow-x-auto">
        {days.map((date, index) => {
          const isActive = activeBtn === index

          return (
            <Button
              onClick={() => handleSelectDay(index)}
              key={date.toISOString()}
              className={
                isActive 
                  ? "w-24 h-16 flex flex-col items-center justify-center gap-1.5 rounded-[14px] border border-[black] bg-[#E5E5E5] shrink-0 hover:bg-[#bbbaba]" 
                  : "w-24 h-16 flex flex-col items-center justify-center gap-1.5 rounded-[14px] border border-[#525252] bg-[#FFFFFF0B] shrink-0 hover:bg-[#fcfcfc1a]"
              }
            >
              <span className={
                isActive
                  ? "font-medium text-[10px] text-[#171717] uppercase"
                  : "font-medium text-[10px] text-[#FAFAFA] uppercase"
              }>
                {index === 0 ? 'TODAY' : format(date, 'EEE')}
              </span>
              <span className={
                isActive
                  ? "font-medium text-sm text-[#171717]"
                  : "font-medium text-sm text-[#FAFAFA]"
              }>
                {format(date, 'MMM d')}
              </span>
            </Button>
        )
        })}
      </div>

      <Button 
        disabled={isPast} 
        onClick={onTimeSelect}
        className={`w-fit h-12 radius-[10px] ${
            isPast
              ? "border border-[#4a48487c] bg-[#928f8f22] text-[#d1d0d04b]"
              // : isTimeSelected
              //     ? ""
              //     : ""
              : "border border-[#525252] bg-[#E5E5E51A]"
        }`}>{isPast
              ? `${movie.time} started`
              : `${movie.time}`}</Button>
    </div>
      
  );
}

// w-18.25 h-12 radius-[10px] border border-[#E5E5E5] bg-[#E5E5E51A]
// {movie.time}