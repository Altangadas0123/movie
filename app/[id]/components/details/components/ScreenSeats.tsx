import { Button } from "@/components/ui/button";

export const ScreenSeats = ({ movie, hall, hallId }: any) => {
  return (
    <div className="flex flex-col items-center w-141 h-[425.5px] space-y-2">
      {Array.from({ length: hall.rows }, (_, index) => {
        const rowLabel = String.fromCharCode(65 + index);
        const isVipRow = hall?.vipRows?.includes(rowLabel);

        return (
          <div
            className="w-8 h-8 flex justify-center items-center gap-6"
            key={`row-${rowLabel}`}
          >
            <div className="w-3 h-3.75 text-[10px] flex justify-center items-center leading-3.25 text-[#A1A1A1]">
              {rowLabel}
            </div>

            <div className="flex gap-2">
              {Array.from({ length: hall.columns }, (_, columnIndex) => {
                const seatNumber = columnIndex + 1;
                const seatId = rowLabel + seatNumber;
                const isRemoved = hall?.removed?.includes(seatId);
                const hasAisleAfter = hall?.aislesAfter?.includes(seatNumber);

                return (
                  <div
                    key={`rcolumn-${columnIndex}`}
                    className={hasAisleAfter ? "mr-5" : ""}
                  >
                    {isRemoved ? (
                      <div className="w-8 h-8 invisible" />
                    ) : (
                      <Button
                        className={`w-8 h-8 flex justify-center p-t-2 p-b-[11px] border-x-0 border-t-0 border-b-[3px] rounded-t-[10px] rounded-b-[3px] text-[10px] text-[#FAFAFA] ${
                          isVipRow
                            ? "border-[#E17100] bg-[#FE9A0033] text-[#FEE685] hover:bg-[#92400E]"
                            : "border-[#71717B] bg-[#71717B33]"
                        }`}
                        key={seatId}
                      >
                        {seatNumber}
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="w-3 h-3.75 text-[10px] flex justify-center items-center leading-3.25 text-[#A1A1A1]">
              {rowLabel}
            </div>
          </div>
        );
      })}
    </div>
  );
};