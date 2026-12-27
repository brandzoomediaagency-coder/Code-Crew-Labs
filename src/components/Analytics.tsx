"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { track, type EventName } from "@/lib/track";
import { useSpoken } from "./market/Speak";

const GTM: string = site.tagManager;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
const KEY = "ccl-consent";
const CHANGED = "ccl-consent-changed";
export const analyticsInUse = Boolean(GTM || PIXEL);

type Choice = "yes" | "no" | "ask";

function read(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "yes" || v === "no" ? v : "ask";
  } catch {
    return "no";
  }
}
function save(v: Choice) {
  try {
    if (v === "ask") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, v);
  } catch {}
  dispatchEvent(new Event(CHANGED));
}
function subscribe(fn: () => void) {
  addEventListener(CHANGED, fn);
  return () => removeEventListener(CHANGED, fn);
}

function loadScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.append(s);
}

function start() {
  if (GTM && !window.gtag) {
    window.dataLayer = [];
    window.gtag = function gtag() {
      // Google's script expects the arguments object itself.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    // Visitors say yes to counting visits, not to advertising. This also stops Google's tag from collecting emails and phone numbers for ads.
    window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    window.gtag("js", new Date());
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM)}`);
  }
  if (PIXEL && !window.fbq) {
    const fbq: NonNullable<Window["fbq"]> = (...args) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    window.fbq = window._fbq = fbq;
    // Stops the pixel from reading buttons and form fields by itself.
    fbq("set", "autoConfig", false, PIXEL);
    fbq("init", PIXEL);
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
  }
}

function forget() {
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!/^(_ga|_fbp|_fbc)/.test(name)) continue;
    const host = location.hostname.split(".");
    for (let i = 0; i < host.length; i++) document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host.slice(i).join(".")}`;
    document.cookie = `${name}=; Max-Age=0; path=/`;
  }
}

/** Asks once, loads nothing before a yes, and counts clicks on contact links. */
export function Analytics() {
  const choice = useSyncExternalStore<Choice>(subscribe, read, () => "no");
  const path = usePathname();
  const pixelPath = useRef("");

  useEffect(() => {
    // Google's script writes its cookie once more while the page closes, so a withdrawn yes is cleared again here.
    if (read() !== "yes") forget();
    if (!analyticsInUse || choice !== "yes") return;
    start();
    if (pixelPath.current !== path) {
      pixelPath.current = path;
      window.fbq?.("track", "PageView");
    }
  }, [choice, path]);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const name = (e.target as Element | null)?.closest<HTMLElement>("[data-event]")?.dataset.event;
      if (name) track(name as EventName);
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);

  if (!analyticsInUse || choice !== "ask") return null;
  return <CookieNotice onChoose={save} />;
}

/** Two equal choices. Its own component so the kit page can show it without asking anybody. */
export function CookieNotice({ onChoose }: { onChoose: (v: "yes" | "no") => void }) {
  const { cookies } = useSpoken();
  return (
    <section className="consent" aria-label={cookies.label}>
      <p>
        {cookies.text} <Link href="/privacy">{cookies.privacy}</Link>
      </p>
      <div>
        <button type="button" className="btn btn-ink" onClick={() => onChoose("no")}>{cookies.no}</button>
        <button type="button" className="btn btn-ink" onClick={() => onChoose("yes")}>{cookies.yes}</button>
      </div>
    </section>
  );
}

export function CookieChoice() {
  const { cookies } = useSpoken();
  if (!analyticsInUse) return null;
  const change = () => {
    const wasOn = read() === "yes";
    save("ask");
    if (wasOn) {
      forget();
      location.reload(); // the scripts already loaded can only be removed with the page
    }
  };
  return <button type="button" onClick={change}>{cookies.change}</button>;
}
