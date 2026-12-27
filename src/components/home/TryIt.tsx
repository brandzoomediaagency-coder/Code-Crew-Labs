"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { WhatsAppDraft } from "@/components/WhatsAppDraft";
import { tradeInfo, type Trade, type View } from "@/content/market";
import { helloFrom, say } from "@/content/spoken";
import { fold, settle, wantsStill } from "../market/fold";
import { Board } from "../market/Board";
import { Head } from "../market/frames";
import { Icon } from "../market/Icon";
import { saveBoard } from "../market/save-board";
import { useSpoken } from "../market/Speak";
import { tellVisitor } from "../market/visitor";
import { Bubble, NameField, TradeChips, ViewSwitch } from "../market/controls";

const PAUSE = 900;

/** The finished example screens, made on the server. */
type Props = { previews: Record<Trade, Record<View, ReactNode>> };

/**
 * Scene 3. The visitor's own name on a painted board, which folds into an app, a website or a CRM (M1 and M2). On a
 * phone the board is the roof of the scene and stays on top while he types.
 */
export function TryIt({ previews }: Props) {
  const t = useSpoken();
  const { copy } = t;
  const [typed, setTyped] = useState("");
  const [trade, setTrade] = useState<Trade>("restaurant");
  const [view, setView] = useState<View>("app");
  const [typing, setTyping] = useState(false);
  const [said, setSaid] = useState("");
  const [saved, setSaved] = useState("");
  const [run, setRun] = useState<{ kind: "fold" | "settle"; n: number }>({ kind: "settle", n: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const own = useRef(false); // the visitor has already seen his own board become a website
  const touched = useRef(false);
  const pause = useRef<ReturnType<typeof setTimeout>>(undefined);
  const waiting = useRef<IntersectionObserver>(null);
  const playing = useRef<ReturnType<typeof fold>>(null);

  const name = typed.replace(/\s+/g, " ").trim();
  const shown = name || t.names[trade].example;

  useEffect(() => tellVisitor(name, trade), [name, trade]);

  /** Ends any movement at once. The example does not start after that. */
  const stop = useCallback(() => {
    touched.current = true;
    playing.current?.finish();
    delete stage.current?.dataset.first;
  }, []);

  const go = (kind: "fold" | "settle") => setRun((r) => ({ kind, n: r.n + 1 }));

  // The example plays once, on wide screens only, when the scene comes into view and nobody has touched it. The phone
  // is put away for it while the scene is still out of sight. A phone shows the finished screen from the start.
  useEffect(() => {
    const el = stage.current;
    if (!el || wantsStill() || !matchMedia("(min-width: 900px)").matches || el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.first = "";
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); if (!touched.current) go("fold"); }, { threshold: 0.55 });
    io.observe(el);
    return () => { io.disconnect(); delete el.dataset.first; };
  }, []);

  // A touch or a key ends the movement that is playing.
  useEffect(() => {
    const end = () => playing.current?.finish();
    addEventListener("pointerdown", end, true);
    addEventListener("keydown", end, true);
    return () => { removeEventListener("pointerdown", end, true); removeEventListener("keydown", end, true); };
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!run.n || !el) return;
    playing.current?.finish();
    waiting.current?.disconnect();
    delete el.dataset.first;
    if (wantsStill()) { delete el.dataset.waiting; return; }
    if (run.kind === "settle") { delete el.dataset.waiting; settle(el); return; }
    const f = fold(el);
    delete el.dataset.waiting;
    playing.current = f;
    f?.done.then(() => { if (playing.current === f) playing.current = null; });
  }, [run]);

  const become = () => {
    clearTimeout(pause.current);
    setTyping(false);
    if (own.current) { go("settle"); return; }
    own.current = true;
    const el = stage.current;
    const phone = el?.querySelector("[data-phone]");
    if (!el || !phone || wantsStill() || phone.getBoundingClientRect().top < innerHeight * 0.6) { go("fold"); return; }
    // On a phone the website is further down. His board waits there, and folds when he reaches it.
    el.dataset.waiting = "";
    waiting.current?.disconnect();
    waiting.current = new IntersectionObserver(([e]) => { if (e.isIntersecting) go("fold"); }, { rootMargin: "0px 0px -45% 0px" });
    waiting.current.observe(phone);
  };

  const type = (value: string) => {
    stop();
    clearTimeout(pause.current);
    setTyped(value);
    setSaved("");
    if (!value.trim()) { setTyping(false); own.current = false; waiting.current?.disconnect(); delete stage.current?.dataset.waiting; return; }
    if (!own.current) setTyping(true);
    pause.current = setTimeout(() => { become(); setSaid(say(t.ready, { name: value.trim() })); }, PAUSE);
  };

  const pickTrade = (next: Trade) => {
    stop();
    setTrade(next);
    setSaid(say(t.preview, { name: t.names[next].name }));
    if (name) become();
    else go("settle");
  };

  const pickView = (v: View) => { stop(); setView(v); setSaid(say(t.preview, { name: t.views[v] })); };

  const save = async () => {
    const face = stage.current?.querySelector<HTMLElement>("[data-face]");
    if (!face) return;
    stop();
    const result = await saveBoard(face, shown, t.credit);
    setSaved(result === "saved" ? t.saved : "");
  };

  const message = helloFrom(t, name, trade);
  const info = tradeInfo[trade];

  return (
    <section id="try" className="mk" data-typing={typing ? "" : undefined} style={{ "--accent": info.accent, "--on-accent": info.on } as React.CSSProperties}>
      <div ref={stage} className="mk-stage" onPointerDown={stop} onKeyDown={stop}>
        {/* On a phone this board is the roof of the scene and stays on top while he types. */}
        <div className="mk-track"><Board className="mk-roof" text={shown} hidden /></div>
        <div className="mk-scene"><Board text={shown} says={t.board} /></div>

        <div className="mk-words">
          <h2>{copy.h2}</h2>
          <p className="mk-lead">{copy.text}</p>
        </div>

        <NameField
          className="mk-name"
          id="shop-name"
          label={copy.label}
          value={typed}
          placeholder={t.names[trade].example}
          onType={type}
          onDone={() => { if (name) { stop(); become(); } }}
        />

        <TradeChips className="mk-trades" legend={copy.pick} name="trade" value={trade} onPick={pickTrade} />

        <div className="mk-device">
          <div className="handset" data-phone="">
            <div className="phone-in">
              <Head name={shown} />
              <div className="phone-screen" key={`${trade}-${view}`}>{previews[trade][view]}</div>
            </div>
          </div>
          <p className="mk-example">{t.example}</p>
          <ViewSwitch className="mk-views" name="view" value={view} onPick={pickView} />
        </div>

        <div className="mk-act" data-cta="">
          <div className="mk-buttons">
            <WhatsAppDraft message={message}>{copy.send}</WhatsAppDraft>
            <button type="button" className="mk-save" onClick={save}><Icon name="save" size={20} />{saved || copy.save}</button>
          </div>
          <Bubble className="mk-bubble" note={copy.note}>{message}</Bubble>
        </div>
        <p className="sr-only" aria-live="polite">{said}</p>
      </div>
    </section>
  );
}
