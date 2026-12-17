import { useState } from "react";
import { format } from "date-fns";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { maskPhone } from "@/lib/ticket-storage";
import type { ScannedTicket } from "@/types/scan";

type TicketResultProps = {
  ticket: ScannedTicket;
  checkedIn: boolean;
  onCheckIn: (pin: string) => boolean;
  onReset: () => void;
};

export const TicketResult = ({ ticket, checkedIn, onCheckIn, onReset }: TicketResultProps) => {
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");

  const handleCheckIn = () => {
    const ok = onCheckIn(pin);
    setPinError(ok ? "" : "Incorrect staff PIN.");
    if (ok) setPin("");
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#404040] bg-[#171717] p-5">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-sm text-[#FAFAFA]">Booking found</p>
        {checkedIn && (
          <span className="flex items-center gap-1 text-xs font-medium text-[#4ADE80]">
            <CircleCheck className="w-4 h-4" />
            Checked in
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <p className="font-semibold text-lg text-[#FAFAFA] leading-tight">{ticket.movieTitle}</p>
        <p className="text-sm text-[#A1A1A1]">
          {format(new Date(ticket.date), "EEE, MMM d")} · {ticket.showtime} · Hall {ticket.hallId}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {ticket.seats.map((seat) => (
          <span
            key={seat}
            className="px-2.5 py-1 rounded-md border border-[#525252] bg-[#262626] text-xs font-medium text-[#FAFAFA]"
          >
            {seat}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-1.5 rounded-xl border border-[#525252] bg-[#0A0A0A] p-4">
        <p className="text-xs text-[#A1A1A1]">Ticket holder</p>
        <p className="font-semibold text-base text-[#FAFAFA]">{ticket.holderName}</p>
        <p className="text-xs text-[#A1A1A1]">{maskPhone(ticket.phoneLast2)}</p>
        <p className="font-bold text-lg text-[#FAFAFA]">Total ₮ {ticket.totalPrice.toLocaleString()}</p>
        <p className="text-xs text-[#E7E5E4] break-all">{ticket.bookingId}</p>
      </div>

      {checkedIn ? (
        <p className="text-xs text-[#A1A1A1]">This ticket has already been checked in.</p>
      ) : (
        <div className="flex flex-col gap-2">
          <label htmlFor="staff-pin" className="font-medium text-sm text-[#FAFAFA]">
            Staff PIN
          </label>
          <Input
            id="staff-pin"
            type="password"
            inputMode="numeric"
            maxLength={6}
            placeholder="••••"
            value={pin}
            aria-invalid={Boolean(pinError)}
            onChange={(event) => {
              setPin(event.target.value);
              setPinError("");
            }}
          />
          {pinError && (
            <p role="alert" className="text-xs text-[#F87171]">
              {pinError}
            </p>
          )}
          <Button
            onClick={handleCheckIn}
            disabled={pin.length === 0}
            className="w-full h-10.5 rounded-[10px] bg-[#E5E5E5] font-medium text-sm text-[#171717] hover:bg-[#dededeb4]"
          >
            Check in
          </Button>
        </div>
      )}

      <Button
        onClick={onReset}
        className="w-full h-10.5 rounded-[10px] border border-[#525252] bg-[#FFFFFF0B] font-medium text-sm text-[#FAFAFA]"
      >
        Scan another ticket
      </Button>
    </div>
  );
};