"use client";

import { useEffect, useRef } from "react";

type Point = readonly [number, number];

// Corners of the phone's picture area inside each desk picture, measured from the 3D scene that drew it.
const wide: readonly Point[] = [[0.37617, 0.67], [0.45686, 0.65739], [0.47798, 0.80734], [0.39034, 0.82226]];
const tall: readonly Point[] = [[0.64005, 0.69805], [0.77396, 0.71245], [0.75635, 0.88615], [0.61102, 0.86915]];
const W = 432;
const H = 768;

/** CSS matrix that lays a W x H box onto four corners, given in pixels. */
function matrix(c: readonly Point[]): string {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = c;
  const [dx1, dx2, sx] = [x1 - x2, x3 - x2, x0 - x1 + x2 - x3];
  const [dy1, dy2, sy] = [y1 - y2, y3 - y2, y0 - y1 + y2 - y3];
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const h = (dx1 * sy - sx * dy1) / det;
  const m = [
    (x1 - x0 + g * x1) / W, (y1 - y0 + g * y1) / W, 0, g / W,
    (x3 - x0 + h * x3) / H, (y3 - y0 + h * y3) / H, 0, h / H,
    0, 0, 1, 0,
    x0, y0, 0, 1,
  ];
  return `matrix3d(${m.join(",")})`;
}

/** The real clip, playing on the phone in the picture. */
export function DeskVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    const picture = video?.parentElement;
    if (!video || !picture) return;
    const query = matchMedia("(min-width: 900px)");
    const place = () => {
      const { clientWidth: w, clientHeight: h } = picture;
      video.style.transform = matrix((query.matches ? wide : tall).map(([x, y]) => [x * w, y * h]));
    };
    const size = new ResizeObserver(place);
    size.observe(picture);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => size.disconnect();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!video.src) video.src = "/clipgenius/clip.mp4";
        video.play().catch(() => {});
      } else video.pause();
    });
    io.observe(video);
    return () => {
      size.disconnect();
      io.disconnect();
    };
  }, []);
  return <video ref={ref} className="desk-video" width={W} height={H} muted loop playsInline preload="none" poster="/clipgenius/clip-poster.webp" aria-hidden="true" tabIndex={-1} />;
}
