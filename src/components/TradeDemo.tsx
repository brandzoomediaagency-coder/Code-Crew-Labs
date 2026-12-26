"use client";

import { useId, useState, type ReactNode } from "react";
import { clinic, coaching, demoHint, property, restaurant } from "@/content/trade-demos";
import type { TradeId } from "@/content/trade-pages";

const demos: Record<TradeId, () => ReactNode> = {
  restaurants: Restaurant,
  clinics: Clinic,
  "coaching-centres": Coaching,
  "property-dealers": Property,
};

export function TradeDemo({ trade }: { trade: TradeId }) {
  const Demo = demos[trade];
  return <div className="demo"><Demo /></div>;
}

/** The customer's phone, and the message that reaches the owner. */
function Frame({ message, children }: { message: string; children: ReactNode }) {
  return (
    <div className="demo-in">
      <p className="demo-hint">{demoHint}</p>
      <form className="demo-phone" aria-label="Example page" onSubmit={(e) => e.preventDefault()}>{children}</form>
      <div className="demo-say" aria-live="polite">
        <p key={message} className="bubble">{message}</p>
      </div>
    </div>
  );
}

type PickProps<T extends string> = { legend: string; hideLegend?: boolean; options: readonly T[]; value: T; onPick: (v: T) => void };

function Pick<T extends string>({ legend, hideLegend, options, value, onPick }: PickProps<T>) {
  const name = useId();
  return (
    <fieldset className="demo-pick">
      <legend className={hideLegend ? "sr-only" : undefined}>{legend}</legend>
      <div>
        {options.map((o) => (
          <label key={o}>
            <input type="radio" name={name} checked={o === value} onChange={() => onPick(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* ---- Restaurant: a thali from above, and the menu with its marks ---- */
function Restaurant() {
  const r = restaurant;
  const [filter, setFilter] = useState<(typeof r.filters)[number]>(r.filters[0]);
  const [guests, setGuests] = useState<(typeof r.guests)[number]>(r.guests[1]);
  const [when, setWhen] = useState<(typeof r.when)[number]>(r.when[0]);
  return (
    <Frame message={r.message(guests, when)}>
      <Thali veg={filter === "Veg only"} />
      <p className="demo-name">{r.name}<small>{r.hours}</small></p>
      <Pick legend="Menu" hideLegend options={r.filters} value={filter} onPick={setFilter} />
      <ul className="demo-menu">
        {r.menu[filter].map(([dish, veg]) => (
          <li key={dish}>
            <svg viewBox="0 0 16 16" width="16" height="16" role="img" aria-label={veg ? "Veg" : "Non-veg"} className={veg ? "veg" : "nonveg"}>
              <rect x="1" y="1" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" />
              {veg ? <circle cx="8" cy="8" r="3.7" fill="currentColor" /> : <path d="M8 3.8 12.4 12H3.6Z" fill="currentColor" />}
            </svg>
            {dish}
          </li>
        ))}
      </ul>
      <Pick legend="Table for" options={r.guests} value={guests} onPick={setGuests} />
      <Pick legend="When" hideLegend options={r.when} value={when} onPick={setWhen} />
    </Frame>
  );
}

function Thali({ veg }: { veg: boolean }) {
  return (
    <svg className="demo-art" viewBox="0 0 300 138" aria-hidden="true">
      <rect width="300" height="138" fill="#00525a" />
      <ellipse cx="160" cy="154" rx="142" ry="142" fill="#00363c" opacity="0.55" />
      <circle cx="150" cy="142" r="136" fill="#c3ced3" />
      <circle cx="150" cy="142" r="130" fill="#eef3f5" />
      <circle cx="150" cy="142" r="120" fill="#dbe4e8" />
      {/* dal */}
      <Bowl x={66} y={92} fill="#e39a1b"><path d="M55 92c6-9 17-9 22 0" stroke="#fff3d6" strokeWidth="3" fill="none" strokeLinecap="round" /></Bowl>
      {/* curry: changes with the menu */}
      <Bowl x={120} y={49} fill={veg ? "#4f8a34" : "#b9431f"}>
        {veg
          ? <g fill="#fff8e7"><rect x="108" y="40" width="10" height="10" rx="2" transform="rotate(12 113 45)" /><rect x="122" y="47" width="10" height="10" rx="2" transform="rotate(-18 127 52)" /><rect x="110" y="55" width="9" height="9" rx="2" /></g>
          : <g fill="#7d2a12"><ellipse cx="113" cy="46" rx="8" ry="6" /><ellipse cx="127" cy="53" rx="8" ry="6" /><path d="M108 58c8 5 16 4 21 0" stroke="#ffe3b0" strokeWidth="2.5" fill="none" strokeLinecap="round" /></g>}
      </Bowl>
      {/* raita */}
      <Bowl x={182} y={50} fill="#fbfdfb"><g fill="#7fae5c"><circle cx="174" cy="46" r="2.6" /><circle cx="187" cy="43" r="2.2" /><circle cx="184" cy="56" r="2.8" /><circle cx="173" cy="57" r="2" /></g></Bowl>
      {/* chutney */}
      <Bowl x={232} y={88} r={20} fill="#2f7a3f" />
      {/* roti and rice */}
      <circle cx="184" cy="128" r="37" fill="#c9d4d9" />
      <circle cx="182" cy="126" r="36" fill="#e8bd7a" />
      <g fill="#b97d36" opacity="0.75"><circle cx="170" cy="108" r="4.4" /><circle cx="190" cy="103" r="3" /><circle cx="198" cy="121" r="4" /><circle cx="176" cy="126" r="2.6" /></g>
      <ellipse cx="117" cy="119" rx="29" ry="22" fill="#c9d4d9" />
      <ellipse cx="115" cy="116" rx="28" ry="21" fill="#fff" />
      <g stroke="#dfe5e7" strokeWidth="2" strokeLinecap="round"><path d="M103 109l5 2M117 105l5-2M126 114l5 2M108 122l5-2M120 125l5 1M112 114l4 2" /></g>
    </svg>
  );
}

function Bowl({ x, y, r = 27, fill, children }: { x: number; y: number; r?: number; fill: string; children?: ReactNode }) {
  return (
    <>
      <circle cx={x + 3} cy={y + 4} r={r} fill="#8fa1a9" opacity="0.6" />
      <circle cx={x} cy={y} r={r} fill="#aab8bf" />
      <circle cx={x} cy={y} r={r - 3} fill="#f6f9fa" />
      <circle cx={x} cy={y} r={r - 6} fill={fill} />
      {children}
    </>
  );
}

/* ---- Clinic: the name plate on the door, and the week ---- */
function Clinic() {
  const c = clinic;
  const [slot, setSlot] = useState("Thu Evening");
  const [day, session] = slot.split(" ") as [keyof typeof c.full, string];
  const name = useId();
  return (
    <Frame message={c.message(c.full[day], session)}>
      <div className="demo-door">
        <p><b>{c.doctor}</b>{c.degree}<small>{c.registration}</small></p>
      </div>
      <p className="demo-name">This week</p>
      {c.sessions.map((s) => (
        <fieldset key={s.name} className="demo-pick demo-week">
          <legend>{s.name}, {s.hours}</legend>
          <div>
            {c.days.map((d) => {
              const id = `${d} ${s.name}`;
              const open = (s.days as readonly string[]).includes(d);
              return (
                <label key={d}>
                  <input type="radio" name={name} aria-label={`${c.full[d]} ${s.name.toLowerCase()}${open ? "" : ", no clinic"}`} disabled={!open} checked={slot === id} onChange={() => setSlot(id)} />
                  <span>{d}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}
      <p className="demo-foot">{c.bring}</p>
    </Frame>
  );
}

/* ---- Coaching: the board changes with the subject ---- */
function Coaching() {
  const c = coaching;
  const [cls, setCls] = useState<(typeof c.classes)[number]>(c.classes[0]);
  const [subject, setSubject] = useState<(typeof c.subjects)[number]>(c.subjects[0]);
  const batch = c.batches[subject];
  const time = batch.time[c.classes.indexOf(cls)];
  return (
    <Frame message={c.message(cls, subject, batch.days, time)}>
      <Board key={subject} subject={subject} />
      <p className="demo-name">{c.name}</p>
      <Pick legend="Class" hideLegend options={c.classes} value={cls} onPick={setCls} />
      <Pick legend="Subject" hideLegend options={c.subjects} value={subject} onPick={setSubject} />
      <dl className="demo-facts">
        <div><dt>Days</dt><dd>{batch.days}</dd></div>
        <div><dt>Starts at</dt><dd>{time}</dd></div>
        <div><dt>Taught by</dt><dd>{batch.teacher}</dd></div>
      </dl>
    </Frame>
  );
}

function Board({ subject }: { subject: "Maths" | "Physics" | "Chemistry" }) {
  return (
    <svg className="demo-art demo-board" viewBox="0 0 300 150" aria-hidden="true">
      <rect width="300" height="150" fill="#9a6a3a" />
      <rect x="7" y="7" width="286" height="130" fill="#1b3a34" />
      <rect x="196" y="137" width="26" height="5" rx="2.5" fill="#fff" />
      <rect x="230" y="137" width="16" height="5" rx="2.5" fill="#ffb31a" />
      <g className="chalk">
        {subject === "Maths" && (
          <>
            <path pathLength="1" d="M40 112H176" /><path pathLength="1" d="M106 122V22" />
            <path pathLength="1" className="key" d="M62 32Q106 192 150 32" />
            <path pathLength="1" className="thin" d="M114 117.5 156 41" />
            <text x="196" y="52">y = x²</text><text x="196" y="84">dy/dx = 2x</text>
          </>
        )}
        {subject === "Physics" && (
          <>
            <path pathLength="1" d="M36 116H190L36 40Z" />
            <path pathLength="1" className="key" d="M92 44 122 59 109 85 79 70Z" />
            <path pathLength="1" className="thin" d="M100 65V104M100 104l-5-8M100 104l5-8" />
            <path pathLength="1" className="thin" d="M100 65 122 26M122 26l-8 5M122 26v9" />
            <text x="128" y="32">N</text><text x="106" y="105">mg</text><text x="142" y="111">θ</text><text x="196" y="66">N = mg cos θ</text>
          </>
        )}
        {subject === "Chemistry" && (
          <>
            <path pathLength="1" d="M92 28 126 48V88L92 108 58 88V48Z" />
            <path pathLength="1" className="thin" d="M92 38 117 53M117 83 92 98M67 83V53" />
            <path pathLength="1" className="key" d="M126 48 152 33" />
            <text x="157" y="36">OH</text><text x="196" y="80">C₆H₅OH</text>
          </>
        )}
      </g>
    </svg>
  );
}

/* ---- Property: the plan is drawn again for each size ---- */
type Home = (typeof property.homes)[number];
type Plan = { outer: string; inner: string; doors: string; windows: string; rooms: readonly (readonly [string, number, number])[] };

const plans: Record<Home, Plan> = {
  "1 BHK": {
    outer: "M228 175H260V15H40V175H200",
    inner: "M150 15V60M150 84V100H40M105 100V130M105 152V175M185 15V40M185 64V75H260",
    doors: "M200 175V147A28 28 0 0 1 228 175M150 84H126A24 24 0 0 1 150 60M105 152H83A22 22 0 0 1 105 130M185 64H209A24 24 0 0 0 185 40",
    windows: "M70 15H112M260 105V148M212 15H242",
    rooms: [["Bedroom", 86, 56], ["Bath", 64, 128], ["Kitchen", 228, 36], ["Living", 184, 122]],
  },
  "2 BHK": {
    outer: "M243 178H275V12H25V178H215",
    inner: "M120 12V56M120 80V85H25M90 85V91M90 113V120M25 120H120V126M120 150V178M205 12V36M205 60V72H275",
    doors: "M215 178V150A28 28 0 0 1 243 178M120 80H96A24 24 0 0 1 120 56M90 113H68A22 22 0 0 1 90 91M120 126H96A24 24 0 0 0 120 150M205 60H229A24 24 0 0 0 205 36",
    windows: "M48 12H94M25 135V165M275 95V148M226 12H258",
    rooms: [["Bedroom", 66, 48], ["Bath", 47, 107], ["Bedroom", 62, 158], ["Kitchen", 246, 33], ["Living", 184, 112]],
  },
  "3 BHK": {
    outer: "M170 182H288V8H12V182H142",
    inner: "M100 8V50M100 74V78H12M72 78V84M72 106V112M12 112H100V118M100 142V182M212 8V30M212 54V62H288M232 62V70M232 92V100M288 100H212V108M212 132V182",
    doors: "M142 182V154A28 28 0 0 1 170 182M100 74H76A24 24 0 0 1 100 50M72 106H50A22 22 0 0 1 72 84M100 118H76A24 24 0 0 0 100 142M212 54H236A24 24 0 0 0 212 30M232 92H254A22 22 0 0 0 232 70M212 108H236A24 24 0 0 1 212 132",
    windows: "M34 8H76M12 130V166M288 122V162M234 8H268M128 8H184",
    rooms: [["Bedroom", 50, 38], ["Bath", 32, 99], ["Bedroom", 46, 162], ["Kitchen", 256, 27], ["Bath", 268, 86], ["Bedroom", 256, 158], ["Living", 156, 92]],
  },
};

function Property() {
  const p = property;
  const [deal, setDeal] = useState<(typeof p.deals)[number]>(p.deals[0]);
  const [home, setHome] = useState<Home>(p.homes[1]);
  const [day, setDay] = useState<(typeof p.visit)[number]>(p.visit[0]);
  const plan = plans[home];
  return (
    <Frame message={p.message(home, deal, day)}>
      <svg key={home} className="demo-art demo-plan" viewBox="0 0 300 190" aria-hidden="true">
        <rect width="300" height="190" fill="#e8eef1" />
        <path className="inside" d={plan.outer} />
        <path className="doors" d={plan.doors} />
        <path pathLength="1" className="walls inner" d={plan.inner} />
        <path pathLength="1" className="walls" d={plan.outer} />
        <path className="glass" d={plan.windows} />
        {plan.rooms.map(([room, x, y], i) => <text key={i} x={x} y={y}>{room}</text>)}
      </svg>
      <Pick legend="Rent or buy" hideLegend options={p.deals} value={deal} onPick={setDeal} />
      <Pick legend="Size" hideLegend options={p.homes} value={home} onPick={setHome} />
      <dl className="demo-facts">
        <div><dt>Carpet area</dt><dd>{p.area[home]}</dd></div>
        <div><dt>Floor</dt><dd>{p.floor}</dd></div>
        <div><dt>RERA no.</dt><dd>{p.registration}</dd></div>
      </dl>
      <Pick legend="Visit on" options={p.visit} value={day} onPick={setDay} />
    </Frame>
  );
}
