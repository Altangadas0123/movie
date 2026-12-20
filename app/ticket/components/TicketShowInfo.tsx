import type { HallId, SelectedSeat } from "@/types/Booking";

type TicketShowInfoProps = {
  showtime: string;
  hallId: HallId;
  seats: SelectedSeat[];
};

export const TicketShowInfo = ({ showtime, hallId, seats }: TicketShowInfoProps) => {
  return (
    <div className="w-full flex gap-6 px-4 py-4 border-t dark:border-[#525252]">
      <div className="flex flex-col gap-1">
        <p className="text-xs text-[#A1A1A1]">Showtime</p>
        <p className="font-semibold text-xl dark:text-[#FAFAFA]">{showtime}</p>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-xs text-[#A1A1A1]">Hall</p>
        <p className="font-semibold text-xl dark:text-[#FAFAFA]">{hallId}</p>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-xs text-[#A1A1A1]">Seats</p>
        <div className="flex flex-wrap gap-2">
          {seats.map((seat) => (
            <span
              key={seat.id}
              className="px-2.5 py-1 rounded-md border border-[#D6D3D1] dark:border-[#525252] bg-[#F5F5F5] dark:bg-[#262626] text-xs font-medium dark:text-[#FAFAFA]"
            >
              {seat.id}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};