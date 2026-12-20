"use client";
import { useEffect, useState } from "react";
import { NotFoundView } from "@/components/not-found/NotFoundView";
import { STAFF_PIN } from "@/constants/staff";
import { isCheckedIn, loadScannedTicket, markCheckedIn } from "@/lib/checkin-storage";
import type { ScannedTicket } from "@/types/scan";
import { CheckInTicket } from "./components/CheckInTicket";
import { StaffAdmission } from "./components/StaffAdmission";

const CheckInPage = () => {
  const [ticket, setTicket] = useState<ScannedTicket | null>(null);
  const [checkedIn, setCheckedIn] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = loadScannedTicket();
    setTicket(saved);
    setCheckedIn(saved ? isCheckedIn(saved.bookingId) : false);
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  // Scan хийгээгүй үед 404 харуулна
  if (!ticket) return <NotFoundView />;

  const handleCheckIn = (pin: string) => {
    if (pin !== STAFF_PIN) return false;
    markCheckedIn(ticket.bookingId);
    setCheckedIn(true);
    return true;
  };

  return (
    <div className="w-full flex justify-center px-5">
      <div className="w-88 flex flex-col gap-4 py-8">
        <h1 className="h-6 flex items-center font-semibold text-xl text-[#0A0A0A] dark:text-[#FAFAFA] mb-1.5">Ticket check-in</h1>
        <CheckInTicket ticket={ticket} />
        <StaffAdmission checkedIn={checkedIn} onCheckIn={handleCheckIn} />
      </div>
    </div>
  );
};

export default CheckInPage;