"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const SignScene = dynamic(() => import("./SignScene"), { ssr: false });

type Hints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

/** Add ?scene=always to the address to see the 3D on a machine without a graphics chip, for example in tests. */
const forced = () => new URLSearchParams(location.search).get("scene") === "always";

/** 3D only where it will run well. Everyone else keeps the still picture. */
function canRun3d(): boolean {
  if (forced()) return true;
  const nav = navigator as Hints;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4) return false;
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  // Without a graphics chip the browser draws 3D in software, which freezes the page.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const chip = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(chip);
}

export function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    let cancel = () => {};
    const start = () => {
      // Someone already reading further down keeps the still page: nothing may move under them.
      const go = () => scrollY < innerHeight * 0.3 && canRun3d() && setRun(true);
      if ("requestIdleCallback" in window) {
        const id = requestIdleCallback(go, { timeout: 2500 });
        cancel = () => cancelIdleCallback(id);
      } else {
        const id = setTimeout(go, 400);
        cancel = () => clearTimeout(id);
      }
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => {
      removeEventListener("load", start);
      cancel();
    };
  }, []);

  /** The live scene makes the hero taller, so it only takes over while the page is at the top. */
  const showScene = () => {
    const show = () => {
      if (scrollY > innerHeight * 0.05) return;
      removeEventListener("scroll", show);
      stage.current?.closest<HTMLElement>(".hero")?.setAttribute("data-3d", "on");
    };
    addEventListener("scroll", show, { passive: true });
    show();
  };

  /** Too slow on this device: back to the still picture, unless the visitor is already on the way through. */
  const dropScene = () => {
    if (forced() || scrollY > innerHeight * 0.05) return;
    stage.current?.closest<HTMLElement>(".hero")?.setAttribute("data-3d", "off");
    setRun(false);
  };

  return (
    <div ref={stage} className="hero-track">
      <div className="hero-stage">
        {run && <SignScene onReady={showScene} onSlow={dropScene} />}
      </div>
    </div>
  );
}
