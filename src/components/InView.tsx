"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Marks a block with data-live while it is on screen, so looping motion only runs when someone can see it. */
export function InView({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-live", e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} {...(label ? { role: "img", "aria-label": label } : {})}>
      {children}
    </div>
  );
}
