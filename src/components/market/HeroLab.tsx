"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { WhatsAppDraft } from "@/components/WhatsAppDraft";
import { copy, heroMessage, NAME_MAX, tradeInfo, trades, viewName, views, type Trade, type View } from "@/content/market";
import { fold, settle, wantsStill } from "./fold";
import { Icon, type IconName } from "./Icon";
import { Painted, type Fit } from "./Painted";
import { Preview } from "./Preview";
import { saveBoard } from "./save-board";

export type Version = "a" | "b" | "c";
/** Everything that makes one version's board: how the name fits, and the width of the sample name before the page can measure it. */
type Setup = { board: Fit; head: Fit; seed: number };
const setups: Record<Version, Setup> = {
  a: { board: { ratio: 4.1, one: 0.66, two: 0.385 }, head: { ratio: 5, one: 0.62, two: 0.37 }, seed: 6.55 },
  b: { board: { ratio: 5.2, one: 0.76, two: 0.4 }, head: { ratio: 5, one: 0.62, two: 0.37 }, seed: 6.85 },
  c: { board: { ratio: 4.3, one: 0.7, two: 0.4 }, head: { ratio: 5, one: 0.62, two: 0.37 }, seed: 6.25 },
};
const chipIcon: Record<Trade, IconName> = { restaurant: "table", clinic: "calendar", coaching: "book", property: "plan", shop: "cart" };
const PAUSE = 900;

export function HeroLab({ version, scenes, header }: { version: Version; scenes: Record<Trade, ReactNode>; header: ReactNode }) {
  const [typed, setTyped] = useState("");
  const [trade, setTrade] = useState<Trade>("restaurant");
  const [view, setView] = useState<View>("website");
  const [typing, setTyping] = useState(false);
  const [said, setSaid] = useState("");
  const [saved, setSaved] = useState("");
  const [run, setRun] = useState<{ kind: "fold" | "settle"; n: number }>({ kind: "settle", n: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const own = useRef(false); // the visitor has already seen his own board become a website
  const touched = useRef(false);
  const pause = useRef<ReturnType<typeof setTimeout>>(undefined);
  const playing = useRef<ReturnType<typeof fold>>(null);

  const setup = setups[version];
  const name = typed.replace(/\s+/g, " ").trim();
  const shown = name || tradeInfo[trade].example;

  /** Ends any movement at once. */
  const stop = useCallback(() => {
    touched.current = true;
    playing.current?.finish();
    delete stage.current?.dataset.first;
  }, []);

  // Any touch or key ends whatever is playing, and the example never starts after that.
  useEffect(() => {
    addEventListener("pointerdown", stop, true);
    addEventListener("keydown", stop, true);
    return () => { removeEventListener("pointerdown", stop, true); removeEventListener("keydown", stop, true); };
  }, [stop]);

  const go = (kind: "fold" | "settle") => setRun((r) => ({ kind, n: r.n + 1 }));

  // The example plays once, on wide screens only, if nobody has touched anything. A phone shows it finished: the photo
  // appears at once, and most of the movement would be below the fold.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const first = el.dataset.first !== undefined;
    let live = true;
    document.fonts.ready.then(() => {
      const phone = el.querySelector("[data-phone]")?.getBoundingClientRect();
      const seen = phone && phone.top < innerHeight * 0.75;
      if (!live || !first) return;
      if (touched.current || !seen) delete el.dataset.first;
      else setTimeout(() => live && !touched.current && go("fold"), 500);
    });
    return () => { live = false; };
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!run.n || !el) return;
    playing.current?.finish();
    delete el.dataset.first;
    if (wantsStill()) return;
    if (run.kind === "settle") { settle(el); return; }
    const f = fold(el);
    playing.current = f;
    f?.done.then(() => { if (playing.current === f) playing.current = null; });
  }, [run]);

  const become = () => {
    clearTimeout(pause.current);
    setTyping(false);
    go(own.current ? "settle" : "fold");
    own.current = true;
  };

  const type = (value: string) => {
    stop();
    clearTimeout(pause.current);
    setTyped(value);
    setSaved("");
    if (!value.trim()) { setTyping(false); own.current = false; return; }
    if (!own.current) setTyping(true);
    pause.current = setTimeout(() => { become(); setSaid(`Preview ready for ${value.trim()}`); }, PAUSE);
  };

  const pickTrade = (t: Trade) => {
    stop();
    setTrade(t);
    setSaid(`${tradeInfo[t].name} preview`);
    if (name) become();
    else go("settle");
  };

  const pickView = (v: View) => { stop(); setView(v); setSaid(`${viewName[v]} preview`); };

  const save = async () => {
    const face = stage.current?.querySelector<HTMLElement>("[data-face]");
    if (!face) return;
    stop();
    const result = await saveBoard(face, shown);
    setSaved(result === "saved" ? "Saved to your downloads" : "");
  };

  const message = heroMessage(name, trade);
  const info = tradeInfo[trade];

  return (
    <section className={`mk mk-${version}`} data-typing={typing ? "" : undefined} style={{ "--accent": info.accent, "--on-accent": info.on } as React.CSSProperties}>
      {header}
      <div ref={stage} className="mk-stage" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: "if(matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)').matches)document.currentScript.parentNode.dataset.first=''" }} />
        <div className="mk-scene">
          {scenes[trade]}
          <div className="board" role="img" aria-label={`Painted signboard: ${shown}`}>
            <i className="board-tube" />
            <div className="board-face" data-face="">
              <i className="board-line" />
              <Corner /><Corner /><Corner /><Corner />
              <Painted text={shown} seed={setup.seed} fit={setup.board} />
            </div>
          </div>
          {version === "b" && <i className="mk-crease" data-crease="" />}
        </div>

        <div className="mk-words">
          <h1>{copy.h1[0]} <span>{copy.h1[1]}</span></h1>
          <p className="mk-lead">{copy.lead}</p>
        </div>

        <div className="mk-name">
          <label htmlFor="shop-name">{copy.label}</label>
          <div className="mk-field">
            <input
              ref={field}
              id="shop-name"
              type="text"
              value={typed}
              maxLength={NAME_MAX}
              autoComplete="off"
              autoCapitalize="words"
              spellCheck={false}
              enterKeyHint="done"
              placeholder={info.example}
              aria-describedby="shop-count"
              onChange={(e) => type(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.currentTarget.blur(); if (name) { stop(); become(); } } }}
            />
            <span id="shop-count" className="mk-count" data-near={typed.length > NAME_MAX - 8 ? "" : undefined}>{NAME_MAX - typed.length}<span className="sr-only"> letters left</span></span>
          </div>
        </div>

        <fieldset className="mk-trades">
          <legend>{copy.pick}</legend>
          <div>
            {trades.map((t) => (
              <label key={t} className="mk-chip">
                <input type="radio" name="trade" value={t} checked={t === trade} onChange={() => pickTrade(t)} />
                <span><Icon name={chipIcon[t]} size={20} />{tradeInfo[t].name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mk-device">
          <div className="handset" data-phone="">
            <div className="phone-in">
              <div className="phone-head" data-head=""><i className="board-line" /><Painted text={shown} seed={setup.seed} fit={setup.head} /></div>
              <div className="phone-screen" key={`${trade}-${view}`} data-view={view}><Preview trade={trade} view={view} /></div>
            </div>
          </div>
          <p className="mk-example">Example</p>
          <fieldset className="mk-views" style={{ "--at": views.indexOf(view) } as React.CSSProperties}>
            <legend className="sr-only">Show it as</legend>
            <i />
            {views.map((v) => (
              <label key={v}><input type="radio" name="view" value={v} checked={v === view} onChange={() => pickView(v)} /><span>{viewName[v]}</span></label>
            ))}
          </fieldset>
        </div>

        <div className="mk-act" data-cta="">
          <div className="mk-buttons">
            <WhatsAppDraft message={message}>{copy.send}</WhatsAppDraft>
            <button type="button" className="mk-save" onClick={save}><Icon name="save" size={20} />{saved || copy.save}</button>
          </div>
          <p className="mk-bubble"><span className="sr-only">{copy.note}: </span>{message}</p>
        </div>
        <p className="sr-only" aria-live="polite">{said}</p>
      </div>
    </section>
  );
}

/** Painted corner: half a lotus, the way sign-painters fill the space beside the name. */
function Corner() {
  return (
    <svg className="board-corner" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M0 0h34q-2 12-12 13 6 8-2 9-1 8-9 2-1 10-11 10z" /><circle cx="29" cy="24" r="3" /><circle cx="24" cy="29" r="3" />
    </svg>
  );
}
