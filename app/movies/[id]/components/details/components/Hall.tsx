import type { HallConfig } from "@/constants/hall";
import { ScreenSeats } from "./ScreenSeats";

type HallProps = {
  hall: HallConfig;
  toggleSeat: (seatId: string) => void;
  activeSeat: string[];
};

export const Hall = ({ hall, toggleSeat, activeSeat }: HallProps) => {
  return (
    <div className="w-176 h-[507.5px] flex flex-col justify-center items-center bg-[#171717]">
      <div className="w-[451.19px] h-[45.5px] rounded-[50%] border-t-2 border-[#FF6467]" />
      <ScreenSeats hall={hall} toggleSeat={toggleSeat} activeSeat={activeSeat} />
    </div>
  );
};
