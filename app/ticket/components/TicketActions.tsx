"use client";
import { toPng } from "html-to-image";
import type { RefObject } from "react";
import { Button } from "@/components/ui/button";

type TicketActionsProps = {
  targetRef: RefObject<HTMLDivElement | null>;
  fileName: string;
};

const makeImage = (node: HTMLElement) =>
  toPng(node, { pixelRatio: 2, cacheBust: true, backgroundColor: "#0A0A0A" });

export const TicketActions = ({ targetRef, fileName }: TicketActionsProps) => {
  const download = async () => {
    if (!targetRef.current) return;
    const dataUrl = await makeImage(targetRef.current);
    const link = document.createElement("a");
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    link.click();
  };

  const share = async () => {
    if (!targetRef.current) return;
    const dataUrl = await makeImage(targetRef.current);
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], `${fileName}.png`, { type: "image/png" });

    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: "My movie ticket" });
    } else {
      await download();
    }
  };

  return (
    <div className="h-12 w-full flex justify-between items-center">
      <Button
        onClick={download}
        className="w-61.75 h-full rounded-[7px] font-semibold text-sm dark:bg-[#E5E5E5] dark:text-[#171717] hover:bg-[#dededeb4]"
      >
        ↓ Download ticket
      </Button>
      <Button
        onClick={share}
        className="w-24.25 h-full rounded-[7px] font-semibold text-sm border border-[#D6D3D1] dark:border-[#525252] bg-[#FFFFFF] dark:bg-[#FFFFFF0B] text-[#0A0A0A] dark:text-[#FAFAFA]"
      >
        Share
      </Button>
    </div>
  );
};