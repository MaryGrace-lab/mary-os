"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type CameraStatus = "idle" | "starting" | "active" | "error";

export type CameraError = "denied" | "not-found" | "in-use" | "unsupported" | "insecure" | "unknown";

function toCameraError(error: unknown): CameraError {
  if (!(error instanceof DOMException)) return "unknown";
  switch (error.name) {
    case "NotAllowedError":
    case "SecurityError":
      return "denied";
    case "NotFoundError":
    case "OverconstrainedError":
      return "not-found";
    case "NotReadableError":
    case "AbortError":
      return "in-use";
    default:
      return "unknown";
  }
}

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mountedRef = useRef(false);
  const [status, setStatus] = useState<CameraStatus>("idle");
  const [error, setError] = useState<CameraError | null>(null);

  const releaseStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  // The hidden <video> can mount after the stream starts, so the stream is attached here too.
  const attachVideo = useCallback((video: HTMLVideoElement | null) => {
    videoRef.current = video;
    if (video && streamRef.current) video.srcObject = streamRef.current;
  }, []);

  const getVideo = useCallback(() => videoRef.current, []);

  const stop = useCallback(() => {
    releaseStream();
    setStatus("idle");
  }, [releaseStream]);

  const start = useCallback(async () => {
    if (!window.isSecureContext) {
      setError("insecure");
      setStatus("error");
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("unsupported");
      setStatus("error");
      return;
    }

    setError(null);
    setStatus("starting");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: "environment", width: { ideal: 640 }, height: { ideal: 480 } },
      });

      // The visitor may have left the page while the permission prompt was open.
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      const [track] = stream.getVideoTracks();
      track.addEventListener("ended", stop);
      streamRef.current = stream;

      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play();
      }
      setStatus("active");
    } catch (cause) {
      releaseStream();
      setError(toCameraError(cause));
      setStatus("error");
    }
  }, [releaseStream, stop]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      releaseStream();
    };
  }, [releaseStream]);

  return { attachVideo, getVideo, status, error, start, stop };
}

export type Camera = ReturnType<typeof useCamera>;
