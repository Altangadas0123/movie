import { maskPhone } from "@/lib/ticket-storage";

type TicketHolderProps = {
  name: string;
  phone: string;
  totalPrice: number;
  bookingId: string;
};

export const TicketHolder = ({ name, phone, totalPrice, bookingId }: TicketHolderProps) => {
  return (
    <div className="w-full flex flex-col gap-1.5 px-4 py-4 border-t border-[#525252] bg-[#171717]">
      <p className="text-xs text-[#A1A1A1]">Ticket holder</p>
      <p className="font-semibold text-base text-[#FAFAFA]">{name}</p>
      <p className="text-xs text-[#A1A1A1]">{maskPhone(phone)}</p>
      <p className="font-bold text-lg text-[#FAFAFA]">Total ₮ {totalPrice.toLocaleString()}</p>
      <p className="text-xs text-[#E7E5E4] break-all">{bookingId}</p>
    </div>
  );
};