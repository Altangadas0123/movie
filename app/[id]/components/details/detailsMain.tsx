import { Button } from "../../../../components/ui/button";
import { Hall } from "./components/Hall";
import { SeatState } from "./components/seatState";
import { ArrowRight } from "lucide-react";

import { addDays } from 'date-fns';
import { DateSelector } from "./components/DateSelector";







export const DetailsMain = ({movie}: any) => {


  const today = new Date();
  const nextWeek = addDays(today, 1); 

  console.log(nextWeek); 
  // console.log(movie);/




  return (
    <div className="w-full h-246.5 py-12 px-5">
      <div className="flex flex-col w-full h-full">
        <div className="w-full h-8 flex justify-between mb-6">
          <div className="flex gap-3 w-fit">
            <div className="w-8 h-8 rounded-full flex justify-center items-center bg-[#E5E5E51A] font-semibold text-sm text-[#E7E5E4]">01</div>
            <p className="w-fit flex font-semibold text-xl text-[#FAFAFA]">Pick your moment</p>
          </div>

          <p className="flex items-center text-xs text-[#A1A1A1]">Asia/Ulaanbaatar</p>
        </div>

        <div className="flex flex-col gap-7 mb-12">
          <div className="flex">
            {/* <Button className="w-24 h-16 flex flex-col items-center justify-center gap-1.5 rounded-[14px] border border-[#525252] bg-[#FFFFFF0B]">
              <span className="font-medium text-[10px] text-[#FAFAFA]">TODAY</span>
              <span className="font-medium text-sm text-[#FAFAFA]">Dec 10</span>
            </Button> */}
            <DateSelector />
          </div>

          <Button className="w-18.25 h-12 radius-[10px] border border-[#E5E5E5] bg-[#E5E5E51A]">{movie.time}</Button>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex justify-between">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full flex justify-center items-center bg-[#E5E5E51A] font-semibold text-xs text-[#E7E5E4]">02</div>
              <h2 className="flex items-center font-semibold text-xl text-[#FAFAFA]">Find your favorite seat</h2>
            </div>

            <span className="flex items-center text-xs text-[#A1A1A1]">Hall A</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-full h-147.5 bg-[green] flex items-center justify-center">
              <Hall movie={movie}/>
            </div>

            <div className="flex justify-center gap-5">
              <SeatState />
            </div>

            <div className="w-fit h-fit justify-center items-center text-[10px] leading-3.25 text-[#A1A1A1]">96 seats · Standard ₮ 20,000 · Select up to 8 · Use arrow keys to move between seats</div>
          </div>
        </div>
      </div>
      <div className="fixed right-0 bottom-0 flex items-center justify-between w-full h-18.25 border-t px-5 border-[#525252] bg-[#0A0A0AF2]">
        <div className="flex flex-col justify-between">
          <p className="font-bold text-base text-[#FAFAFA]">₮ 40,000</p>
          <p className="text-xs text-[#A1A1A1]">2 seats selected</p>
        </div>

        <Button className="w-[130.61px] h-8 rounded-[10px] border border-[#71717B] bg-[#E5E5E5] items-center justify-center font-medium text-sm text-[#171717]">
          Review seats
          <ArrowRight className="w-4 h-4 items-center text-[#171717]" />
        </Button>
      </div>
    </div>
  );
};
