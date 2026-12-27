"use client";

import { useEffect, useRef } from "react";

/** The real clip, five seconds. It plays once when it comes into view and then stands still on its last frame. */
export function Clip({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { video.pause(); return; }
      if (video.ended) return;
      if (!video.src) video.src = "/clipgenius/clip-5s.mp4";
      video.play().catch(() => {});
    }, { threshold: 0.6 });
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} className="own-video" width={432} height={768} muted playsInline preload="none" poster="/clipgenius/clip-5s.webp" aria-label={label} />;
}
