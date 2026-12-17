import { useCallback, useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import type { ScannerStatus } from "@/types/scan";

const MAX_WIDTH = 640;

export const useQrScanner = (onDetect: (text: string) => void) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const frameRef = useRef<number | null>(null);
  const onDetectRef = useRef(onDetect);
  const [status, setStatus] = useState<ScannerStatus>("idle");

  useEffect(() => {
    onDetectRef.current = onDetect;
  }, [onDetect]);

  const releaseCamera = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  const stop = useCallback(() => {
    releaseCamera();
    setStatus("idle");
  }, [releaseCamera]);

  const start = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("unsupported");
      return;
    }

    setStatus("starting");

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
    } catch {
      setStatus("denied");
      return;
    }

    const video = videoRef.current;
    if (!video) {
      stream.getTracks().forEach((track) => track.stop());
      return;
    }

    streamRef.current = stream;
    video.srcObject = stream;
    await video.play();
    setStatus("scanning");

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true });

    const tick = () => {
      if (context && video.readyState === video.HAVE_ENOUGH_DATA) {
        const scale = Math.min(1, MAX_WIDTH / video.videoWidth);
        canvas.width = Math.round(video.videoWidth * scale);
        canvas.height = Math.round(video.videoHeight * scale);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        const image = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(image.data, image.width, image.height, {
          inversionAttempts: "dontInvert",
        });

        // Амжилттай уншвал камерыг зогсооно
        if (code?.data) {
          stop();
          onDetectRef.current(code.data);
          return;
        }
      }
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
  };

  // Хуудаснаас гарахад камерыг заавал унтраана
  useEffect(() => releaseCamera, [releaseCamera]);

  return { videoRef, status, start, stop };
};