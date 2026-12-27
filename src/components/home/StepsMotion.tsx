"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { scrollMotion } from "@/lib/scroll-motion";

/** M7. One part of the logo comes home for every two steps. The last one pushes the other two a little, and then all three sit still. */
export function StepsMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return scrollMotion(root, (gsap) => {
      const part = (name: string) => root.querySelector<SVGGElement>(`.part-${name}`)!;
      const [ink, peacock, marigold] = ["ink", "peacock", "marigold"].map(part);
      const t = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: { trigger: root.querySelector(".step-list"), start: "top 62%", end: "bottom 88%", scrub: true } });
      t.fromTo(ink, { "--away": 1.25 }, { "--away": 0, duration: 0.8 }, 0)
        .fromTo(peacock, { "--away": 1.25 }, { "--away": 0, duration: 0.8 }, 1)
        .fromTo(marigold, { "--away": 1.25 }, { "--away": 0, duration: 0.9, ease: "power2.in" }, 2)
        .to([ink, peacock], { "--away": 0.09, duration: 0.07, ease: "power1.out" }, 2.86)
        .to([ink, peacock], { "--away": 0, duration: 0.14, ease: "power1.in" }, 2.93);
    });
  }, []);
  return <div ref={ref} className="wrap how-in">{children}</div>;
}
