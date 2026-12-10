import { addDays, format } from 'date-fns';
import { Button } from '@/components/ui/button'; 

export const DateSelector = () => {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, index) => addDays(today, index));

  return (
    <div className="flex gap-2 overflow-x-auto">
      {days.map((date, index) => (
        <Button
          key={date.toISOString()}
          className="w-24 h-16 flex flex-col items-center justify-center gap-1.5 rounded-[14px] border border-[#525252] bg-[#FFFFFF0B] shrink-0"
        >
          <span className="font-medium text-[10px] text-[#FAFAFA] uppercase">
            {index === 0 ? 'TODAY' : format(date, 'EEE')}
          </span>
          <span className="font-medium text-sm text-[#FAFAFA]">
            {format(date, 'MMM d')}
          </span>
        </Button>
      ))}
    </div>
  );
}
