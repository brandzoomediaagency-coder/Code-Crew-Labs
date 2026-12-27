"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Footer and phone bar of the inner pages. The homepage and the private pages bring their own. Goes away in Phase 5, when every page has the new ones. */
export function OldFrame({ children }: { children: ReactNode }) {
  const path = usePathname();
  return path === "/" || path.startsWith("/lab") ? null : children;
}
