import { QRCodeSVG } from "qrcode.react";
import type { TicketData } from "@/types/Booking";
import { encodeTicketQr } from "@/lib/ticket-qr";
import { TicketMovie } from "./TicketMovie";
import { TicketShowInfo } from "./TicketShowInfo";
import { TicketHolder } from "./TicketHolder";

type TicketProps = {
  data: TicketData;
};

export const Ticket = ({ data }: TicketProps) => {
  return (
    <div className="w-full flex flex-col items-center rounded-xl border overflow-hidden dark:border-[#525252] dark:bg-[#0A0A0A]">
      <div className="w-full flex flex-col">
        <div className="w-full h-9 flex items-center justify-between pr-4 pl-5.75 bg-[#171717] dark:bg-[#E5E5E5]">
          <p className="flex w-25 font-semibold text-sm text-[#FAFAFA] dark:text-[#171717]">▣ Box Office</p>
          <p className="text-xs text-[#FAFAFA] dark:text-[#171717]">ADMIT {data.seats.length}</p>
        </div>

        <TicketMovie title={data.movieTitle} posterPath={data.posterPath} date={data.date} />
        <TicketShowInfo showtime={data.showtime} hallId={data.hallId} seats={data.seats} />
        <TicketHolder
          name={data.holderName}
          phone={data.holderPhone}
          totalPrice={data.totalPrice}
          bookingId={data.bookingId}
        />
      </div>

      <div className="flex flex-col items-center gap-2 py-4">
        <div className="bg-white p-2 rounded-sm">
          <QRCodeSVG value={encodeTicketQr(data)} size={180} />
        </div>
        <p className="font-semibold text-xs dark:text-[#FAFAFA]">Scan at the entrance</p>
      </div>
    </div>
  );
};