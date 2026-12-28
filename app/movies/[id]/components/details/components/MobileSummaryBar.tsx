import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type MobileSummaryBarProps = {
  totalPrice: number;
  seatCount: number;
  hidden: boolean;
  onReview: () => void;
};

export const MobileSummaryBar = ({ totalPrice, seatCount, hidden, onReview }: MobileSummaryBarProps) => {
  const isDisabled = totalPrice <= 0;
  
  return (
    <div
      className={`${hidden ? "hidden" : "flex"} fixed right-0 bottom-0 items-center justify-between w-full h-18.25 border-t px-5 dark:border-[#525252] border-[#E5E5E5] bg-[#FFFFFFF2] dark:bg-[#0A0A0AF2] lg:hidden`}
    >
      <div className="flex flex-col justify-between">
        <p className="font-bold text-base dark:text-[#FAFAFA]">₮ {totalPrice.toLocaleString()}</p>
        <p className="text-xs text-[#A1A1A1]">{seatCount} seats selected</p>
      </div>

      <Button
        onClick={onReview}
        disabled={isDisabled}
        className="w-[130.61px] h-8 rounded-[10px] border border-[#71717B] dark:bg-[#E5E5E5] items-center justify-center font-medium text-sm dark:text-[#171717] dark:hover:bg-[#e7e7e758] hover:bg-[#e7e7e758]"
      >
        Review seats
        <ArrowRight className="w-4 h-4 items-center dark:text-[#171717]" />
      </Button>
    </div>
  );
};