import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const HALLS = [ "All halls", "A", "B", "C", "D", "E"];

type MoviesFilterProps = {
  selectedHall: string;
  setSelectedHall: (hall: string) => void;
};

export const MoviesFilter = ({selectedHall, setSelectedHall}: MoviesFilterProps) => {
  return (
    <div className="w-full h-fit flex flex-wrap gap-2 items-center">
      <SlidersHorizontal className="w-4 h-4 mr-2 text-[#737373] dark:text-[#A1A1A1]" />

      {HALLS.map((hall) => {
        const label = hall === "All halls" ? hall : `Hall ${hall}`;

        return (
          <Button
            key={hall}
            onClick={() => setSelectedHall(hall)}
            variant="default"
            className={`h-7 rounded-full font-medium text-[12.8px] leading-4.25 dark:text-[#151515] ${
              selectedHall === hall? "bg-[#171717] text-white dark:bg-[#E5E5E5] dark:text-[#171717]": "bg-white text-[#0A0A0A] border border-[#D6D3D1] dark:bg-[#151515] dark:text-[#FAFAFA] dark:border-[#525252]"
            }`}
          >
            {label}
          </Button>
        );
      })}
    </div>
  );
};
