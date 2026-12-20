import Image from "next/image";
import { format } from "date-fns";
import { maskPhone } from "@/lib/ticket-storage";
import type { ScannedTicket } from "@/types/scan";

type CheckInTicketProps = {
  ticket: ScannedTicket;
};

export const CheckInTicket = ({ ticket }: CheckInTicketProps) => {
  const posterUrl = ticket.posterPath
    ? `https://image.tmdb.org/t/p/w500/${ticket.posterPath.replace(/^\/+/, "")}`
    : undefined;

  return (
    <div className="w-full flex flex-col rounded-xl border overflow-hidden dark:border-[#525252] dark:bg-[#0A0A0A]">
      <div className="w-full h-9 flex items-center justify-between pr-4 pl-5.75 bg-[#171717] dark:bg-[#E5E5E5]">
        <p className="font-semibold text-sm text-[#FAFAFA] dark:text-[#171717]">▣ Box Office</p>
        <p className="text-xs text-[#FAFAFA] dark:text-[#171717]">ADMIT {ticket.seats.length}</p>
      </div>

      <div className="w-full flex items-center px-4 py-4 gap-4">
        <div className="relative h-30 w-20 shrink-0 rounded-md overflow-hidden bg-[#262626]">
          {posterUrl && (
            <Image src={posterUrl} alt={ticket.movieTitle} fill sizes="80px" className="object-cover" />
          )}
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="font-semibold text-lg dark:text-[#FAFAFA] leading-tight">{ticket.movieTitle}</h2>
          <p className="text-sm text-[#A1A1A1]">{format(new Date(ticket.date), "EEEE, MMMM d, yyyy")}</p>
        </div>
      </div>

      <div className="w-full flex gap-6 px-4 py-4 border-t border-[#E5E5E5] dark:border-[#525252]">
        <div className="flex flex-col gap-1">
          <p className="text-xs text-[#A1A1A1]">Showtime</p>
          <p className="font-semibold text-xl dark:text-[#FAFAFA]">{ticket.showtime}</p>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-xs text-[#A1A1A1]">Hall</p>
          <p className="font-semibold text-xl dark:text-[#FAFAFA]">{ticket.hallId}</p>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-xs text-[#A1A1A1]">Seats</p>
          <div className="flex flex-wrap gap-2">
            {ticket.seats.map((seat) => (
              <span
                key={seat}
                className="px-2.5 py-1 rounded-md border border-[#D6D3D1] dark:border-[#525252] bg-[#F5F5F5] dark:bg-[#262626] text-xs font-medium dark:text-[#FAFAFA]"
              >
                {seat}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-1.5 px-4 py-4 border-t dark:border-[#525252] bg-[#F5F5F580] dark:bg-[#171717]">
        <p className="text-xs text-[#A1A1A1]">Ticket holder</p>
        <p className="font-semibold text-base dark:text-[#FAFAFA]">{ticket.holderName}</p>
        <p className="text-xs text-[#A1A1A1]">{maskPhone(ticket.phoneLast2)}</p>
        <p className="text-sm text-[#0A0A0A] dark:text-[#FAFAFA]">
          Total <span className="font-bold text-[#0A0A0A] dark:text-[#FAFAFA]">₮ {ticket.totalPrice.toLocaleString()}</span>
        </p>
        <p className="text-[10px] tracking-wide text-[#A1A1A1] break-all uppercase">{ticket.bookingId}</p>
      </div>
    </div>
  );
};