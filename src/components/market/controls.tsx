"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { NAME_MAX, lettersOf, trades, views, type Trade, type View } from "@/content/market";
import { Icon, type IconName } from "./Icon";
import { useSpoken } from "./Speak";

/* The controls of the redesign. Native inputs do the work, so arrow keys, screen readers and forms need no extra code. */

const tradeIcon: Record<Trade, IconName> = { restaurant: "table", clinic: "calendar", coaching: "book", property: "plan", shop: "cart" };

type FieldProps = { id: string; label: string; value: string; placeholder: string; onType: (v: string) => void; onDone?: () => void; className?: string; error?: string; disabled?: boolean };

/** E3. The name of the shop, in any script. The count shows when eight letters are left. */
export function NameField({ id, label, value, placeholder, onType, onDone, className = "", error, disabled }: FieldProps) {
  const left = NAME_MAX - lettersOf(value).length;
  // At the limit a new letter is not taken. A long name that was pasted is cut.
  const take = (next: string) => {
    const letters = lettersOf(next);
    onType(letters.length <= NAME_MAX ? next : left <= 0 ? value : letters.slice(0, NAME_MAX).join(""));
  };
  const t = useSpoken();
  return (
    <div className={className}>
      <label htmlFor={id}>{label}</label>
      <div className="mk-field">
        <input
          id={id}
          type="text"
          value={value}
          maxLength={NAME_MAX * 6}
          autoComplete="off"
          autoCapitalize="words"
          spellCheck={false}
          enterKeyHint="done"
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-count ${id}-error` : `${id}-count`}
          onChange={(e) => take(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.currentTarget.blur(); onDone?.(); } }}
        />
        <span id={`${id}-count`} className="mk-count" data-near={left < 8 ? "" : undefined}>{left}<span className="sr-only"> {t.left}</span></span>
      </div>
      {error && <p id={`${id}-error`} className="field-help">{error}</p>}
    </div>
  );
}

/** E7. The exact message, before it is sent. */
export function Bubble({ note, children, className = "" }: { note?: string; children: ReactNode; className?: string }) {
  return <p className={`say ${className}`}>{note && <span className="sr-only">{note}: </span>}{children}</p>;
}

/** E4. One tap, or arrow keys. */
export function TradeChips({ value, onPick, legend, name, className = "", disabled = false }: { value: Trade; onPick: (t: Trade) => void; legend: string; name: string; className?: string; disabled?: boolean }) {
  const { names } = useSpoken();
  return (
    <fieldset className={`chips ${className}`} disabled={disabled}>
      <legend>{legend}</legend>
      <div>
        {trades.map((t) => (
          <label key={t} className="chip">
            <input type="radio" name={name} value={t} checked={t === value} onChange={() => onPick(t)} />
            <span><Icon name={tradeIcon[t]} size={20} />{names[t].name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** E6. The chosen part slides like a painted tab. */
export function ViewSwitch({ value, onPick, name, className = "", disabled = false }: { value: View; onPick: (v: View) => void; name: string; className?: string; disabled?: boolean }) {
  const t = useSpoken();
  return (
    <fieldset className={`switch ${className}`} disabled={disabled} style={{ "--at": views.indexOf(value) } as CSSProperties}>
      <legend className="sr-only">{t.as}</legend>
      <i />
      {views.map((v) => <label key={v}><input type="radio" name={name} value={v} checked={v === value} onChange={() => onPick(v)} /><span>{t.views[v]}</span></label>)}
    </fieldset>
  );
}

/** M4. Adds `data-on` when the shutter first reaches the middle of the screen, or when a shut one is tapped. That first tap only opens it. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: "0px 0px -25% 0px", threshold: 0.5 });
    io.observe(el.querySelector(".work-door") ?? el);
    return () => io.disconnect();
  }, []);
  const tap = (e: MouseEvent) => { if (!on && (e.target as Element).closest(".work-door")) { e.preventDefault(); setOn(true); } };
  return <div ref={ref} className={className} data-on={on ? "" : undefined} onClickCapture={tap}>{children}</div>;
}
