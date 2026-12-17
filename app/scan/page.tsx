"use client";
import { useState } from "react";
import { STAFF_PIN } from "@/constants/staff";
import { isCheckedIn, markCheckedIn } from "@/lib/checkin-storage";
import { parseTicketQr } from "@/lib/ticket-qr";
import type { ScannedTicket } from "@/types/scan";
import { useQrScanner } from "./hooks/userQrScanner";
import { ScanHeader } from "./components/ScanHeader";
import { ScannerCard } from "./components/ScannerCard";
import { TicketResult } from "./components/TicketResult";

const ScanPage = () => {
  const [ticket, setTicket] = useState<ScannedTicket | null>(null);
  const [checkedIn, setCheckedIn] = useState(false);
  const [error, setError] = useState("");

  const handleDetect = (text: string) => {
    const parsed = parseTicketQr(text);
    if (!parsed) {
      setError("This QR is not a Box Office ticket.");
      return;
    }
    setError("");
    setTicket(parsed);
    setCheckedIn(isCheckedIn(parsed.bookingId));
  };

  const { videoRef, status, start, stop } = useQrScanner(handleDetect);

  const handleStart = () => {
    setError("");
    start();
  };

  const handleCheckIn = (pin: string) => {
    if (!ticket || pin !== STAFF_PIN) return false;
    markCheckedIn(ticket.bookingId);
    setCheckedIn(true);
    return true;
  };

  const handleReset = () => {
    setTicket(null);
    setCheckedIn(false);
    setError("");
  };

  return (
    <div className="w-full flex justify-center px-5 pt-14 pb-10">
      <div className="w-full max-w-106 flex flex-col gap-9">
        <ScanHeader />

        {ticket ? (
          <TicketResult ticket={ticket} checkedIn={checkedIn} onCheckIn={handleCheckIn} onReset={handleReset} />
        ) : (
          <ScannerCard videoRef={videoRef} status={status} error={error} onStart={handleStart} onStop={stop} />
        )}
      </div>
    </div>
  );
};

export default ScanPage;