import type { RefObject } from "react";
import { ScanLine } from "lucide-react";
import type { ScannerStatus } from "@/types/scan";

type CameraFrameProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  status: ScannerStatus;
};

const MESSAGES: Record<ScannerStatus, string> = {
  idle: "Position the ticket QR inside the frame",
  starting: "Starting camera…",
  scanning: "",
  denied: "Camera permission was denied",
  unsupported: "This browser can’t access the camera",
};

export const CameraFrame = ({ videoRef, status }: CameraFrameProps) => {
  const isScanning = status === "scanning";

  return (
    <div className="relative w-full h-64.5 rounded-xl overflow-hidden bg-black">
      <video
        ref={videoRef}
        muted
        playsInline
        className={`${isScanning ? "block" : "hidden"} w-full h-full object-cover`}
      />

      {isScanning ? (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-44 h-44 rounded-xl border-2 border-white/70" />
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <ScanLine className="w-12 h-12 text-[#71717B]" strokeWidth={1.5} />
          <p className="text-xs text-[#71717B]">{MESSAGES[status]}</p>
        </div>
      )}
    </div>
  );
};