"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The thing on the counter slides under the screen, and its content comes up as rows. The page is sent in the finished
 * state; CSS holds the start of the movement only while a script can let it go (`data-go`), once half of it is in view.
 */
export function Turn({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.go = ""; io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`turn ${className}`}>{children}</div>;
}
