"use client";

import { useState, type ReactNode } from "react";
import { CookieNotice } from "@/components/Analytics";
import { Bubble, NameField, TradeChips, ViewSwitch } from "@/components/market/controls";
import { RollingShutter } from "@/components/market/objects";
import type { Trade, View } from "@/content/market";
import { helloFrom, spokenEn } from "@/content/spoken";

export function ShutterToggle({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <div className="k-live"><RollingShutter open={open} className="k-roller">{children}</RollingShutter><button type="button" className="btn btn-ink" onClick={() => setOpen(!open)}>{open ? "Close the shutter" : "Open the shutter"}</button></div>;
}

export function FoldToggle({ children }: { children: ReactNode }) {
  const [locked, setLocked] = useState(false);
  return <div className="k-live"><div className="k-mark" data-locked={locked ? "" : undefined}>{children}</div><button type="button" className="btn btn-ink" onClick={() => setLocked(!locked)}>{locked ? "Take it apart" : "Lock the parts"}</button></div>;
}

export function FieldStates() {
  const [v, setV] = useState("");
  const [full, setFull] = useState("Shri Ganesh Home Goods");
  return (
    <div className="k-fields">
      <div><NameField id="k1" label="Your shop or business name" value={v} placeholder="Sharma Rasoi" onType={setV} /><p>Default. Type here</p></div>
      <div><NameField id="k2" label="Your shop or business name" value={full} placeholder="" onType={setFull} /><p>Near the limit</p></div>
      <div><NameField id="k3" label="आपकी दुकान का नाम" value="शर्मा रसोई" placeholder="" onType={() => {}} /><p>Hindi</p></div>
      <div><NameField id="k4" label="Your shop or business name" value="" placeholder="Sharma Rasoi" onType={() => {}} error="Type your shop's name first, for example Sharma Rasoi." /><p>Error</p></div>
      <div><NameField id="k5" label="Your shop or business name" value="" placeholder="Sharma Rasoi" onType={() => {}} disabled /><p>Not available</p></div>
    </div>
  );
}

export function PickStates() {
  const [t, setT] = useState<Trade>("clinic");
  const [w, setW] = useState<View>("website");
  return (
    <div className="k-picks">
      <TradeChips name="k-trade" legend="What kind of business?" value={t} onPick={setT} />
      <div className="k-switch"><ViewSwitch name="k-view" value={w} onPick={setW} /></div>
      <TradeChips name="k-trade-off" legend="Not available" value="clinic" onPick={() => {}} disabled />
      <div className="k-switch"><ViewSwitch name="k-view-off" value="app" onPick={() => {}} disabled /></div>
    </div>
  );
}

export const KitBubble = () => <Bubble note="The message we will get">{helloFrom(spokenEn, "Sharma Rasoi", "restaurant")}</Bubble>;
export const NoticeSample = () => <CookieNotice onChoose={() => {}} />;
