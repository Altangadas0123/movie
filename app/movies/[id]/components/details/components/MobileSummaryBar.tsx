import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type MobileSummaryBarProps = {
  totalPrice: number;
  seatCount: number;
  hidden: boolean;
  onReview: () => void;
};

export const MobileSummaryBar = ({ totalPrice, seatCount, hidden, onReview }: MobileSummaryBarProps) => {
  return (
    <div
      className={`${hidden ? "hidden" : "flex"} fixed right-0 bottom-0 items-center justify-between w-full h-18.25 border-t px-5 border-[#525252] bg-[#0A0A0AF2] lg:hidden`}
    >
      <div className="flex flex-col justify-between">
        <p className="font-bold text-base text-[#FAFAFA]">₮ {totalPrice.toLocaleString()}</p>
        <p className="text-xs text-[#A1A1A1]">{seatCount} seats selected</p>
      </div>

      <Button
        onClick={onReview}
        className="w-[130.61px] h-8 rounded-[10px] border border-[#71717B] bg-[#E5E5E5] items-center justify-center font-medium text-sm text-[#171717] hover:bg-[#e7e7e758]"
      >
        Review seats
        <ArrowRight className="w-4 h-4 items-center text-[#171717]" />
      </Button>
    </div>
  );
};