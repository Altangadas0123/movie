import { format } from "date-fns";
import { Armchair, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HallId, SelectedSeat } from "@/types/Booking";

type SelectionSummaryProps = {
  isOpen: boolean;
  selectedDate: Date;
  showtime?: string;
  hallId: HallId;
  selectedSeats: SelectedSeat[];
  totalPrice: number;
  canContinue: boolean;
  onClose: () => void;
  onContinue: () => void;
};

export const SelectionSummary = ({
  isOpen,
  selectedDate,
  showtime,
  hallId,
  selectedSeats,
  totalPrice,
  canContinue,
  onClose,
  onContinue,
}: SelectionSummaryProps) => {
  return (
    <div
      className={`${isOpen ? "flex" : "hidden"} fixed right-0 bottom-0 flex-col gap-4 w-full lg:w-100 h-101.5 border-t rounded-t-[18px] px-5 border-[#525252] bg-[#FFFFFF]
       lg:h-fit lg:rounded-[18px] lg:border lg:border-[#E5E5E5] lg:flex lg:static lg:pt-6.25 lg:pr-6.25 lg:pl-5.75 lg:pb-5.75 dark:bg-[#171717] dark:border-[#525252]`}
    >
      <div className="w-full h-14 flex justify-between items-center p-4 mb-4 lg:hidden">
        <div className="font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">Your movie night</div>
        <Button onClick={onClose} className="w-7 h-7 bg-transparent">
          <X size={16} className="text-[#0A0A0A] dark:text-[#FAFAFA]" />
        </Button>
      </div>

      <div className="flex flex-col gap-5">
        <div className="h-5 flex gap-2 items-center text-[white]">
          <Armchair className="text-[#FB2C36]" />
          <p className="font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">Your selection</p>
        </div>

        <p className="w-fit text-sm text-[#A1A1A1]">
          {format(selectedDate, "EEE, MMM d, yyyy")} · {showtime || "Showtime unavailable"} · Hall {hallId}
        </p>

        <div className="flex flex-wrap gap-2 w-full">
          {selectedSeats.length > 0 ? (
            selectedSeats.map((seat) => (
              <div
                key={seat.id}
                className="flex justify-center items-center p-3 w-fit h-8.5 rounded-[10px] border border-[#9F0712] text-xs text-[#171717] dark:text-[#E7E5E4]"
              >
                {seat.id} · ₮ {seat.price.toLocaleString()}
              </div>
            ))
          ) : (
            <p className="text-xs text-[#A1A1A1]">No seats selected</p>
          )}
        </div>

        <div className="h-12.25 flex w-full items-baseline-last justify-between border-t border-[#E5E5E5] dark:border-[#525252]">
          <p className="text-sm text-[#737373]">{selectedSeats.length} seats</p>
          <h2 className="font-bold text-2xl text-[#0A0A0A] dark:text-[#FAFAFA]">₮ {totalPrice.toLocaleString()}</h2>
        </div>

        <Button
          type="button"
          onClick={onContinue}
          disabled={!canContinue}
          className="w-full h-12 rounded-[10px] border border-[#71717B] flex justify-center items-center font-medium text-sm bg-[#171717] text-[#FAFAFA] gap-1 hover:bg-[#dededeb4] dark:bg-[#E5E5E5] dark:border-[#000000] dark:text-[#171717] dark:hover:bg-[#e4e4e4bd]"
        >
          Continue
          <ArrowRight className="w-4 h-4 flex items-center" />
        </Button>

        <div className="w-full h-4.25 text-[10px] text-[#A1A1A1] flex justify-center items-center">
          Seats are reserved when you confirm your booking.
        </div>
      </div>
    </div>
  );
};