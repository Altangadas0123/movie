import type { RefObject } from "react";
import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ScannerStatus } from "@/types/scan";
import { CameraFrame } from "./CameraFrame";

type ScannerCardProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  status: ScannerStatus;
  error: string;
  onStart: () => void;
  onStop: () => void;
};

export const ScannerCard = ({ videoRef, status, error, onStart, onStop }: ScannerCardProps) => {
  const isActive = status === "scanning" || status === "starting";

  return (
    <div className="flex flex-col gap-4 rounded-2xl border dark:border-[#404040] dark:bg-[#171717] p-5">
      <CameraFrame videoRef={videoRef} status={status} />

      {error && (
        <p role="alert" className="text-xs text-[#F87171]">
          {error}
        </p>
      )}

      <Button
        onClick={isActive ? onStop : onStart}
        className="w-full h-10.5 rounded-[10px] dark:bg-[#E5E5E5] font-medium text-sm dark:text-[#171717] hover:bg-[#727070b4]"
      >
        <Camera className="w-4 h-4" />
        {isActive ? "Stop camera" : "Enable camera"}
      </Button>

      <p className="text-[11px] leading-relaxed text-[#A1A1A1]">
        Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a
        successful scan.
      </p>
    </div>
  );
};