"use client"
import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Hall } from "./components/Hall";
import { ChooseYourShowtime } from "./components/ChooseYourShowtime";
import { Armchair, ArrowRight, X } from "lucide-react";
import { addDays } from 'date-fns';
import { DateSelector } from "./components/DateSelector";
import { Legend } from "./components/Legend";


export const DetailsMain = ({movie, hall, hallId}: any) => {

  const [isTimeSelected, setIsTimeSelected] = useState(false);

  const today = new Date();
  const nextWeek = addDays(today, 1); 
  const [activeSeat, setActiveSeat] = useState<string[]>([]);
  const toggleSeat = (seatId: string) => {
    setActiveSeat((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };
  const VIP_PRICE = 40000;
  const STANDARD_PRICE = 20000;
  const isVipSeat = (seatId: string) => {
    const rowLabel = seatId.charAt(0);
    return Boolean(hall?.vipRows?.includes(rowLabel));
  };

  const vipSeats = activeSeat.filter((seatId) => isVipSeat(seatId));
  const standardSeats = activeSeat.filter((seatId) => !isVipSeat(seatId));
  const totalPrice = vipSeats.length * VIP_PRICE + standardSeats.length * STANDARD_PRICE;

  // const date = new Date(2026, 11, 17);
  // const shortDay = format(date, "EEE"); 
  // const [selectedWD setSelectedWD] = useState("")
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
            <DateSelector
              movie={movie}
              isTimeSelected={isTimeSelected}
              onTimeSelect={() => setIsTimeSelected(true)}
              onResetSelection={() => {
                setIsTimeSelected(false);
                setActiveSeat([]);
              }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex justify-between">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full flex justify-center items-center bg-[#E5E5E51A] font-semibold text-xs text-[#E7E5E4]">02</div>
              <h2 className="flex items-center font-semibold text-xl text-[#FAFAFA]">Find your favorite seat</h2>
            </div>

            <span className="flex items-center text-xs text-[#A1A1A1]">Hall {hallId}</span>
          </div>

          <div className="flex flex-col items-center">
            {isTimeSelected 
              ? <div className="w-full h-[507.5px] flex items-center justify-center">
                  <Hall movie={movie} hall={hall} hallId={hallId} toggleSeat={toggleSeat} activeSeat={activeSeat} />
                </div>
              : <div className="w-full h-fit flex items-center justify-center">
                  <ChooseYourShowtime  />
                </div>}
            
            <Legend />
          </div>
        </div>
      </div>



      <div className="hidden fixed right-0 bottom-0  items-center justify-between w-full h-18.25 border-t px-5 border-[#525252] bg-[#0A0A0AF2]">
        <div className="flex flex-col justify-between">
          <p className="font-bold text-base text-[#FAFAFA]">₮ {totalPrice}</p>
          <p className="text-xs text-[#A1A1A1]">{vipSeats.length + standardSeats.length} seats selected</p>
        </div>

        <Button 
          // onClick={dfgi}
          className="w-[130.61px] h-8 rounded-[10px] border border-[#71717B] bg-[#E5E5E5] items-center justify-center font-medium text-sm text-[#171717] hover:bg-[#e7e7e758] ">
          Review seats
          <ArrowRight className="w-4 h-4 items-center text-[#171717] " />
        </Button>
      </div>
      <div className="fixed right-0 bottom-0 flex flex-col w-full h-101.5 border-t rounded-t-[18px] px-5 border-[#525252] bg-[#0A0A0A]">
        <div className="w-full h-14 flex justify-between items-center p-4 mb-4">
          <div className="font-medium text-[#FAFAFA]">Your movie night</div>
          <X size={16} className="text-[#FAFAFA]"/>
        </div>

        <div className="w-full h-[333.28px] p-6 flex gap-5">

          <div className="h-5 flex gap-2 items-center text-[white]">
            <Armchair className="text-[#FB2C36]"/>
            <p>Your selection</p>
          </div>

          <div className="">
            <p className="text-[#A1A1A1]"></p>
            <p className="text-[#A1A1A1]"></p>
            <p className="text-[#A1A1A1]"></p>
            <p className="text-[#A1A1A1]"></p>
            <p className="text-[#A1A1A1]"></p>
          </div>

          <div className="text-[white]"></div>

          <div className="text-[white]"></div>

          <div className="text-[white]"></div>

          <div className="text-[white]"></div>

        </div>
      </div>

    </div>
  );
};
