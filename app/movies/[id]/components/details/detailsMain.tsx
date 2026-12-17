"use client";
import { useState } from "react";
import { Button } from "../../../../../components/ui/button";
import { Hall } from "./components/Hall";
import { ChooseYourShowtime } from "./components/ChooseYourShowtime";
import { Armchair, ArrowRight, ShieldCheck, X } from "lucide-react";
import { addDays } from "date-fns";
import { DateSelector } from "./components/DateSelector";
import { Legend } from "./components/Legend";
import { Input } from "@/components/ui/input";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Form } from "./components/Form";

// ene hesgiig daraa components bolgoj huvaana!!

export const DetailsMain = ({ movie, hall, hallId }: any) => {
  const [reviewClk, setReviewClk] = useState(false);
  const [isTimeSelected, setIsTimeSelected] = useState(false);
  const [booking, setBooking] = useState(false);

  const today = new Date();
  const nextWeek = addDays(today, 1);
  const [activeSeat, setActiveSeat] = useState<string[]>([]);
  const toggleSeat = (seatId: string) => {
    setActiveSeat((prev) => (prev.includes(seatId) ? prev.filter((id) => id !== seatId) : [...prev, seatId]));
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

  const bookForm = () => {
    setReviewClk(false);
    setBooking(true);
  };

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

        <div className="flex flex-col lg:flex-row lg:gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex justify-between">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full flex justify-center items-center bg-[#E5E5E51A] font-semibold text-xs text-[#E7E5E4]">02</div>
                <h2 className="flex items-center font-semibold text-xl text-[#FAFAFA]">Find your favorite seat</h2>
              </div>

              <span className="flex items-center text-xs text-[#A1A1A1]">Hall {hallId}</span>
            </div>

            <div className="flex flex-col items-center">
              {isTimeSelected ? (
                <div className="w-full h-[507.5px] flex items-center justify-center">
                  <Hall movie={movie} hall={hall} hallId={hallId} toggleSeat={toggleSeat} activeSeat={activeSeat} />
                </div>
              ) : (
                <div className="w-full h-fit flex items-center justify-center">
                  <ChooseYourShowtime />
                </div>
              )}

              <Legend />
            </div>
          </div>

          {/* tusd ni component bolgoh */}
          <div className={` ${reviewClk ? "hidden" : "flex"} fixed right-0 bottom-0  items-center justify-between w-full h-18.25 border-t px-5 border-[#525252] bg-[#0A0A0AF2] lg:hidden`}>
            <div className="flex flex-col justify-between">
              <p className="font-bold text-base text-[#FAFAFA]">₮ {totalPrice}</p>
              <p className="text-xs text-[#A1A1A1]">{vipSeats.length + standardSeats.length} seats selected</p>
            </div>

            <Button
              onClick={() => setReviewClk(!reviewClk)}
              className="w-[130.61px] h-8 rounded-[10px] border border-[#71717B] bg-[#E5E5E5] items-center justify-center font-medium text-sm text-[#171717] hover:bg-[#e7e7e758] "
            >
              Review seats
              <ArrowRight className="w-4 h-4 items-center text-[#171717] " />
            </Button>
          </div>

          <div
            className={` ${reviewClk ? "flex" : "hidden"} fixed right-0 bottom-0 flex-col gap-4 w-full h-101.5 border-t rounded-t-[18px] px-5 border-[#525252] bg-[#0A0A0A]
            lg:w-75 lg:h-84 lg:rounded-[18px] lg:border lg:border-[#E5E5E5] lg:flex lg:static lg:pt-6.25 lg:pr-6.25 lg:pl-5.75 lg:pb-5.75`}
          >
            <div className="w-full h-14 flex justify-between items-center p-4 mb-4 lg:hidden">
              <div className="font-medium text-[#FAFAFA]">Your movie night</div>
              <Button onClick={() => setReviewClk(!reviewClk)} className="w-7 h-7 bg-[]">
                <X size={16} className="text-[#FAFAFA]" />
              </Button>
            </div>

            <div className="flex flex-col gap-5">
              <div className="h-5 flex gap-2 items-center text-[white]">
                <Armchair className="text-[#FB2C36]" />
                <p>Your selection</p>
              </div>

              <div className="flex w-full h-fit ">
                <p className="w-fit text-sm text-[#A1A1A1]">{`Fri,Nov 13,2026 · 10:00 · Hall A`}</p>
              </div>

              <div className="w-full ">
                <div className="flex justify-center items-center p-3 w-fit h-8.5 rounded-[10px] border border-[#9F0712] text-xs text-[#E7E5E4]">D5 · ₮ 20,000</div>
              </div>

              <div className="h-12.25 flex w-full items-baseline-last justify-between border-t border-[#525252]">
                <p className="text-sm text-[#A1A1A1]">{vipSeats.length + standardSeats.length} seats</p>
                <h2 className="font-bold text-2xl text-[#FAFAFA]">₮ {totalPrice}</h2>
              </div>

              <Button
                onClick={() => bookForm()}
                className="w-full h-12 rounded-[10px] border border-[#71717B] flex justify-center items-center font-medium text-sm bg-[#E5E5E5] text-[#171717] gap-1 hover:bg-[#dededeb4]"
              >
                Continue
                <ArrowRight className="w-4 h-4 flex items-center" />
              </Button>

              <div className="w-full h-4.25 text-[10px] text-[#A1A1A1] flex justify-center items-center">Seats are reserved when you confirm your booking.</div>
            </div>
          </div>

          <Form vipSeats={vipSeats} standardSeats={standardSeats} totalPrice={totalPrice} booking={booking} setBooking={setBooking} />
        </div>
      </div>
    </div>
  );
};

// https://movies-app-kj-220f.vercel.app/movies/1003596
// https://movies-app-kj-220f.vercel.app/ticket/d14ee9dd-a19e-403d-a479-6f54834325ae
