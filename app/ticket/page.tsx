"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { TicketData } from "@/types/Booking";
import { loadTicket } from "@/lib/ticket-storage";
import { Ticket } from "./components/Ticket";
import { TicketActions } from "./components/TicketActions";

const TicketPage = () => {
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const [loaded, setLoaded] = useState(false);
  const ticketRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTicket(loadTicket());
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  if (!ticket) {
    return (
      <div className="w-full flex flex-col items-center gap-4 py-20 text-[#FAFAFA]">
        <p>Ticket олдсонгүй.</p>
        <Link href="/" className="underline text-sm text-[#A1A1A1]">
          Нүүр хуудас руу буцах
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full h-fit flex justify-center">
      <div className="w-88 flex flex-col py-8">
        <div className="h-6 flex items-center font-semibold text-xl text-[#0A0A0A] dark:text-[#FAFAFA] mb-5.5">Booking confirmed</div>

        <div ref={ticketRef} className="mb-4">
          <Ticket data={ticket} />
        </div>

        <div className="font-semibold text-sm dark:text-[#FAFAFA] mb-1.25">Save your ticket before you leave.</div>
        <div className="flex text-sm text-[#A1A1A1] mb-3.75">
          Download it or take a screenshot with the QR code visible.
        </div>

        <TicketActions targetRef={ticketRef} fileName={`ticket-${ticket.bookingId.slice(0, 8)}`} />
      </div>
    </div>
  );
};

export default TicketPage;