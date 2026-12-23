import type { HallConfig } from "@/constants/hall";
import { ScreenSeats } from "./ScreenSeats";

type HallProps = {
  hall: HallConfig;
  toggleSeat: (seatId: string) => void;
  activeSeat: string[];
  takenSeats: string[];
};

export const Hall = ({ hall, toggleSeat, activeSeat, takenSeats }: HallProps) => {
  return (
    <div className=" no-scrollbar w-full min-w-0 overflow-x-auto h-[507.5px] flex flex-col justify-center sm:items-center border rounded-[18px] border-[#E5E5E5] bg-[#FFFFFF] dark:bg-[#171717] dark:border-[#525252]">
      <div className="flex flex-col items-center w-fit h-fit">
        <div className="w-[451.19px] h-[45.5px] rounded-[50%] border-t-2 border-[#FF6467]"></div>
        <ScreenSeats
          hall={hall}
          toggleSeat={toggleSeat}
          activeSeat={activeSeat}
          takenSeats={takenSeats}
        />
      </div>
      
    </div>
  );
};

