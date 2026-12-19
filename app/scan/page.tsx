"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveScannedTicket } from "@/lib/checkin-storage";
import { parseTicketQr } from "@/lib/ticket-qr";
import { useQrScanner } from "./hooks/userQrScanner";
import { ScanHeader } from "./components/ScanHeader";
import { ScannerCard } from "./components/ScannerCard";

const ScanPage = () => {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleDetect = (text: string) => {
    const parsed = parseTicketQr(text);
    if (!parsed) {
      setError("This QR is not a Box Office ticket.");
      return;
    }
    saveScannedTicket(parsed);
    router.push("/check-in");
  };

  const { videoRef, status, start, stop } = useQrScanner(handleDetect);

  const handleStart = () => {
    setError("");
    start();
  };

  return (
    <div className="w-full flex justify-center px-5 pt-14 pb-10">
      <div className="w-full max-w-106 flex flex-col gap-9">
        <ScanHeader />
        <ScannerCard videoRef={videoRef} status={status} error={error} onStart={handleStart} onStop={stop} />
      </div>
    </div>
  );
};

export default ScanPage;