import type { CSSProperties, ReactNode } from "react";
import type { Screen, Trade } from "@/content/market";
import { apps, crms, dash, flow, previewWords, sentNote, sites, tool, wides } from "@/content/previews";
import type { PreviewWords } from "@/content/words";
import { accentOf } from "./frames";
import { Icon, type IconName } from "./Icon";

/* The five example websites, apps and CRMs. They render on the server and need no script: filters and choices are real
   form controls, and CSS (`:has`) shows the result. `id` keeps two previews on one page apart. */

/** The English words. The Hindi homepage passes its own. */
const english = { sentNote, sites, wides, apps, crms, tool, dash, flow, ui: previewWords } as PreviewWords;
type P = { id: string; w: PreviewWords };

type Size = "wide" | "small" | "crop";
const widths: Record<Size, readonly [number, number]> = { wide: [640, 960], small: [160, 320], crop: [160, 240] };

export function Photo({ name, alt, size = "wide", sizes = size === "wide" ? "300px" : "90px", eager = false, first = false }: { name: string; alt: string; size?: Size; sizes?: string; eager?: boolean; /** The biggest thing on the first screen of its page. */ first?: boolean }) {
  const [a, b] = widths[size];
  const set = (ext: string) => `/market/${name}-${a}.${ext} ${a}w, /market/${name}-${b}.${ext} ${b}w`;
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src={`/market/${name}-${b}.webp`} srcSet={set("webp")} sizes={sizes} alt={alt} width={b} height={size === "wide" ? 719 : b} loading={eager || first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" />
    </picture>
  );
}

/** Green square with a dot: veg. Brown square with a triangle: non-veg. The marks Indian law asks for. */
export function Diet({ veg, ui = previewWords }: { veg: boolean; ui?: { veg: string; nonveg: string } }) {
  return (
    <svg viewBox="0 0 14 14" className="diet" role="img" aria-label={veg ? ui.veg : ui.nonveg}>
      <path fill="#fff" stroke={veg ? "#0a7a34" : "#8a3b12"} strokeWidth="1.6" d="M1 1h12v12H1z" />
      {veg ? <circle cx="7" cy="7" r="3" fill="#0a7a34" /> : <path fill="#8a3b12" d="M7 3.600l3.600 6.400H3.400z" />}
    </svg>
  );
}

function Foot({ ui }: { ui: PreviewWords["ui"] }) {
  return <ul className="pv-bar" data-settle=""><li><Icon name="call" size="1.500em" />{ui.call}</li><li><Icon name="pin" size="1.500em" />{ui.way}</li><li><Icon name="chat" size="1.500em" />{ui.chat}</li></ul>;
}

/** A row of choices inside a preview. `hide` keeps the question for screen readers only. */
function Pick({ id, legend, options, first = 0, hide = false, className = "", face }: { id: string; legend: string; options: readonly string[]; first?: number; hide?: boolean; className?: string; face?: (o: string, i: number) => ReactNode }) {
  return (
    <fieldset className={`pv-pick ${className}`}>
      <legend className={hide ? "sr-only" : undefined}>{legend}</legend>
      {options.map((o, i) => <label key={o}><input type="radio" name={id} value={o} defaultChecked={i === first} /><span>{face ? face(o, i) : o}</span></label>)}
    </fieldset>
  );
}

/** The main button of an example website. It opens the message the shop would get. */
function Ask({ action, note, children }: { action: ReactNode; note: string; children: ReactNode }) {
  return (
    <details className="pv-ask" data-settle="">
      <summary className="pv-btn">{action}</summary>
      <div className="pv-sent"><p>{children}</p><p>{note}</p></div>
    </details>
  );
}

/** One word for each choice; CSS shows the chosen one. */
const Chosen = ({ of }: { of: readonly string[] }) => of.map((w, i) => <b key={w} data-pick={i}>{w}</b>);

function RestaurantSite({ id, w }: P) {
  const s = w.sites.restaurant;
  return (
    <div className="pv-site pv-food">
      <div className="pv-photo" data-settle=""><Photo eager name="restaurant-thali" alt={w.wides.restaurant.alt} /><p className="pv-flag">{s.open}</p></div>
      <div className="pv-row" data-settle=""><b>{w.ui.menu}</b><label className="pv-switch"><input type="checkbox" name={`${id}-veg`} /><i /><Diet veg ui={w.ui} /> {s.vegOnly}</label></div>
      <ul className="pv-dishes" data-settle="">
        {s.dishes.map(([img, n, p, veg]) => <li key={n} data-veg={veg}><Photo size={/[456]$/.test(img) ? "crop" : "small"} name={img} alt="" /><span>{n}</span><b><Diet veg={veg} ui={w.ui} /> {p}</b></li>)}
      </ul>
      <div className="pv-pad" data-settle=""><Pick id={`${id}-table`} legend={s.table} options={s.guests} first={1} /></div>
      <Ask action={s.action} note={w.sentNote}>{s.message[0]}<Chosen of={s.guests} />{s.message[1]}</Ask>
      <p className="pv-fine" data-settle="">{s.fine}</p>
      <Foot ui={w.ui} />
    </div>
  );
}

function ClinicSite({ id, w }: P) {
  const s = w.sites.clinic;
  return (
    <div className="pv-site">
      <div className="pv-photo" data-settle=""><Photo name="clinic-reception" alt={w.wides.clinic.alt} /></div>
      <div className="pv-pad" data-settle=""><p className="pv-title">{s.doctor}</p><p className="pv-sub">{s.degree}</p></div>
      <div data-settle=""><Pick className="pv-hours" hide id={`${id}-sitting`} legend={w.ui.sitting} options={s.sittings.map(([n]) => n)} first={1} face={(o, i) => <>{o}<b>{s.sittings[i][1]}</b></>} /></div>
      <div className="pv-pad" data-settle=""><ul className="pv-ticks">{s.services.map((t) => <li key={t}>{t}</li>)}</ul><p className="pv-note">{s.bring}</p></div>
      <Ask action={s.action} note={w.sentNote}>{s.message[0]}<Chosen of={s.sittings.map(([n]) => n.toLowerCase())} />{s.message[1]}</Ask>
      <p className="pv-fine" data-settle="">{s.fine}</p>
      <Foot ui={w.ui} />
    </div>
  );
}

function CoachingSite({ id, w }: P) {
  const s = w.sites.coaching;
  return (
    <div className="pv-site pv-class">
      <div className="pv-pad pv-chalk" data-settle=""><p className="pv-title">{s.title}</p><p className="pv-sub">{s.sub}</p></div>
      <div className="pv-photo" data-settle=""><Photo name="coaching-room" alt={w.wides.coaching.alt} /></div>
      <div className="pv-pad" data-settle=""><Pick id={`${id}-class`} legend={w.ui.class} options={s.filter} /></div>
      <table className="pv-table" data-settle="">
        <thead><tr>{s.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{s.batches.map((b) => <tr key={b.join()} data-class={b[0]}>{b.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
      <p className="pv-note pv-pad" data-settle="">{s.teachers}</p>
      <Ask action={s.action} note={w.sentNote}>{s.message[0]}<Chosen of={["11", "10", "11", "12"].map((c, i) => (i ? c : `${c} `))} />{s.message[1]}</Ask>
      <p className="pv-fine" data-settle="">{s.fine}</p>
      <Foot ui={w.ui} />
    </div>
  );
}

function FlatPlan({ plan = previewWords.plan }: { plan?: PreviewWords["ui"]["plan"] }) {
  return (
    <svg viewBox="0 0 260 104" role="img" aria-label={plan.label}>
      <path fill="#fff" d="M2 2h256v100H2z" /><path fill="#ffe3a8" d="M4 4h88v60H4z" /><path fill="#dcebe7" d="M92 4h62v44H92zM154 4h52v44h-52z" /><path fill="#f3d3c4" d="M206 4h50v44h-50z" /><path fill="#eef3f1" d="M4 64h60v36H4zM190 60h66v40h-66z" />
      <path fill="none" stroke="#0b1b2a" strokeWidth="4" d="M3 3h254v98H3zM92 3v24M92 48h20M126 48h42M154 3v45M206 3v45M182 48h75M3 64h46M64 64v37M190 60v41M190 60h24" />
      <g className="pv-plan-t"><text x="48" y="38">{plan.hall}</text><text x="123" y="30">{plan.bed}</text><text x="180" y="30">{plan.bed}</text><text x="231" y="30">{plan.bed}</text><text x="34" y="86">{plan.kitchen}</text><text x="224" y="86">{plan.balcony}</text></g>
    </svg>
  );
}

function PropertySite({ id, w }: P) {
  const s = w.sites.property;
  return (
    <div className="pv-site">
      <div className="pv-photo" data-settle=""><Photo name="flat-living-room" alt={w.wides.property.alt} /><p className="pv-flag">{s.photos}</p></div>
      <div className="pv-pad" data-settle=""><p className="pv-title">{s.title}</p><p className="pv-sub">{s.sub}</p><p className="pv-line"><Icon name="pin" size="1.200em" /> {s.place}</p><p className="pv-price">{s.price}</p></div>
      <div className="pv-plan" data-settle=""><FlatPlan plan={w.ui.plan} /></div>
      <div className="pv-pad" data-settle=""><Pick id={`${id}-day`} legend={s.visit} options={s.days} /></div>
      <Ask action={s.action} note={w.sentNote}>{s.message[0]}<Chosen of={s.days.map((_, i) => Object.values(s.full)[i])} />{s.message[1]}</Ask>
      <p className="pv-fine" data-settle="">{s.fine}</p>
      <Foot ui={w.ui} />
    </div>
  );
}

function ShopSite({ id, w }: P) {
  const s = w.sites.shop;
  return (
    <div className="pv-site pv-shop">
      <div className="pv-photo" data-settle=""><Photo name="shop-shelf" alt={w.wides.shop.alt} /><p className="pv-flag">{s.open}</p></div>
      <p className="pv-pad pv-title" data-settle="">{s.title}</p>
      <ul className="pv-goods" data-settle="">
        {s.goods.map(([img, n, p], i) => (
          <li key={n}><label><Photo size="small" name={img} alt="" /><span>{n}</span><b>{p}</b><input type="checkbox" name={`${id}-item-${i}`} defaultChecked={i < 2} aria-label={`${n}, ${p}`} /><i className="pv-add" /></label></li>
        ))}
      </ul>
      <div className="pv-pad" data-settle="">{s.lines.map(([icon, t]) => <p key={t} className="pv-line"><Icon name={icon as IconName} size="1.300em" /> {t}</p>)}</div>
      <Ask action={<><span className="pv-count" />{s.action}</>} note={w.sentNote}>{s.message[0]}{s.goods.map(([, n], i) => <b key={n} data-item={i}>{n}</b>)}{s.message[1]}</Ask>
      <Foot ui={w.ui} />
    </div>
  );
}

const websites: Record<Trade, (p: P) => React.JSX.Element> = { restaurant: RestaurantSite, clinic: ClinicSite, coaching: CoachingSite, property: PropertySite, shop: ShopSite };

function AppScreen({ trade, w }: { trade: Trade; w: PreviewWords }) {
  const a = w.apps[trade];
  return (
    <div className="pv-app">
      <p className="pv-hello" data-settle="">{a.hello}</p>
      <div className="pv-card" data-settle=""><span>{a.card.title}</span><b>{a.card.big}</b><span>{a.card.text}</span><i>{a.card.action}</i></div>
      <ul className="pv-list" data-settle="">{a.rows.map(([icon, t, s]) => <li key={t}><Icon name={icon} size="1.500em" /><span><b>{t}</b>{s}</span></li>)}</ul>
      <ul className="pv-bar" data-settle="">{a.tabs.map(([icon, t], i) => <li key={t} data-on={i === 0 ? "" : undefined}><Icon name={icon} size="1.500em" />{t}</li>)}</ul>
    </div>
  );
}

function CrmScreen({ trade, w }: { trade: Trade; w: PreviewWords }) {
  const c = w.crms[trade];
  return (
    <div className="pv-crm">
      <p className="pv-title" data-settle="">{c.title}</p>
      <ul className="pv-stages" data-settle="">{c.stages.map(([s, n], i) => <li key={s} data-stage={i}><b>{n}</b>{s}</li>)}</ul>
      <ul className="pv-leads" data-settle="">{c.rows.map(([n, need, when, stage]) => <li key={n} data-stage={stage}><b>{n}</b><span>{need}</span><i>{when}</i><em>{c.stages[stage][0]}</em></li>)}</ul>
      <p className="pv-btn" data-settle="">{c.action}</p>
    </div>
  );
}

/** A web app for daily work: who has paid, who has not. */
function ToolScreen({ id, w }: P) {
  const t = w.tool;
  return (
    <div className="pv-tool">
      <div className="pv-tool-top" data-settle=""><p className="pv-title">{t.title}</p><label className="pv-switch"><input type="checkbox" name={`${id}-due`} /><i />{t.dueOnly}</label></div>
      <ul className="pv-sums" data-settle="">{t.sums.map(([k, n]) => <li key={k}><b>{n}</b>{k}</li>)}</ul>
      <ul className="pv-people" data-settle="">{t.rows.map(([who, what, state, paid]) => <li key={who} data-paid={paid}><b>{who}</b><span>{what}</span><em><Icon name={paid ? "tick" : "clock"} size="1.200em" />{state}</em></li>)}</ul>
      <p className="pv-btn" data-settle="">{t.action}</p>
    </div>
  );
}

/** Seven days of sales, today marked. One colour, because it is one shop. */
function Week({ w }: { w: PreviewWords }) {
  const { days, value, week } = w.dash;
  const top = Math.max(...days.map(([, n]) => n));
  return (
    <div className="pv-week" data-settle="">
      <p>{week}</p>
      <ul>{days.map(([day, n], i) => <li key={day} data-today={i === days.length - 1 ? "" : undefined} style={{ "--h": n / top } as CSSProperties}><b>{value.replace("{n}", String(n))}</b><i /><span>{day}</span></li>)}</ul>
    </div>
  );
}

function DashScreen({ w }: P) {
  const d = w.dash;
  return (
    <div className="pv-dash">
      <div className="pv-dash-top" data-settle=""><p className="pv-title">{d.title}</p><p>{d.time}</p></div>
      <ul className="pv-sums pv-sums-first" data-settle="">{d.sums.map(([k, n]) => <li key={k}><b>{n}</b>{k}</li>)}</ul>
      <Week w={w} />
      <div className="pv-low" data-settle=""><p>{d.low}</p><ul>{d.stock.map(([what, left]) => <li key={what}><span>{what}</span><b>{left}</b></li>)}</ul></div>
    </div>
  );
}

function FlowScreen({ w }: P) {
  const f = w.flow;
  return (
    <div className="pv-flow">
      <p className="pv-title" data-settle="">{f.title}</p>
      <ol data-settle="">{f.steps.map(([when, what, auto]) => <li key={what} data-auto={auto}><i><Icon name={auto ? "tick" : "person"} size="1.250em" /></i><span>{when}</span><b>{what}</b><em>{auto ? f.auto : f.you}</em></li>)}</ol>
      <p className="pv-flow-foot" data-settle="">{f.foot}</p>
    </div>
  );
}

const once = { tool: ToolScreen, dash: DashScreen, flow: FlowScreen } as const;

/** What the phone shows under the painted header. */
export function Preview({ trade, view, id = "pv", w = english }: { trade: Trade; view: Screen; id?: string; w?: PreviewWords }) {
  if (view === "tool" || view === "dash" || view === "flow") { const One = once[view]; return <One id={`${id}-${view}`} w={w} />; }
  if (view === "app") return <AppScreen trade={trade} w={w} />;
  if (view === "crm") return <CrmScreen trade={trade} w={w} />;
  const Site = websites[trade];
  return <Site id={`${id}-${trade}`} w={w} />;
}

/** The CRM on a laptop: the same people, as cards in three columns. */
export function CrmWide({ trade }: { trade: Trade }) {
  const c = crms[trade];
  return (
    <div className="crm-wide">
      <div className="crm-top"><b>{c.title}</b><span>{c.stages.reduce((n, [, k]) => n + k, 0)} this week</span><i>Add new</i></div>
      <div className="crm-cols">
        {c.stages.map(([s, n], i) => (
          <section key={s} data-stage={i}><p className="crm-stage">{s}<b>{n}</b></p>{c.rows.filter((r) => r[3] === i).map(([who, need, when]) => <div key={who} className="crm-lead"><b>{who}</b><span>{need}</span><span>{when}</span></div>)}<More n={n - c.rows.filter((r) => r[3] === i).length} /></section>
        ))}
      </div>
    </div>
  );
}

/** The fee register on a laptop: the same names as on the phone, as a table with a side menu. */
export function ToolWide() {
  return (
    <div className="tool-wide">
      <ul className="tool-side">{tool.menu.map((m) => <li key={m} data-on={m === "Fees" ? "" : undefined}>{m}</li>)}</ul>
      <div>
        <div className="crm-top"><b>{tool.title}</b><span>{tool.sums.map(([k, n]) => `${n} ${k.toLowerCase()}`).join(", ")}</span><i>{tool.action}</i></div>
        <ul className="tool-rows">{tool.rows.map(([who, what, state, paid]) => <li key={who} data-paid={paid}><b>{who}</b><span>{what}</span><em><Icon name={paid ? "tick" : "clock"} size="1.200em" />{state}</em></li>)}</ul>
      </div>
    </div>
  );
}

/** The dashboard on a laptop. */
export function DashWide() {
  return (
    <div className="dash-wide">
      <div className="crm-top"><b>{dash.title}</b><span>{dash.time}</span></div>
      <ul className="pv-sums pv-sums-first">{dash.sums.map(([k, n]) => <li key={k}><b>{n}</b>{k}</li>)}</ul>
      <Week w={english} />
      <div className="pv-low"><p>{dash.low}</p><ul>{dash.stock.map(([what, left]) => <li key={what}><span>{what}</span><b>{left}</b></li>)}</ul></div>
    </div>
  );
}

const More = ({ n }: { n: number }) => (n > 0 ? <p className="crm-more">{n} more</p> : null);

/** The online store on a tablet: shelf on the left, the order on the right. */
export function StoreWide() {
  const s = sites.shop;
  return (
    <div className="store-wide">
      <div className="store-shelf">
        <div className="store-photo"><Photo name="shop-shelf" sizes="420px" alt="Wooden shelves with brass lamps, clay cups and steel boxes" /></div>
        <p><b>{s.title}</b></p>
        <ul>{s.goods.map(([img, n, p]) => <li key={n}><Photo size="small" sizes="130px" name={img} alt="" /><span>{n}</span><b>{p}</b></li>)}</ul>
      </div>
      <div className="store-order">
        <p><b>Your order</b></p>
        <ul><li><span>Brass lamp</span><b>₹1,250</b></li><li><span>Clay cups, 2</span><b>₹280</b></li><li><span>Delivery, 3 km</span><b>₹40</b></li><li><span>Total</span><b>₹1,570</b></li></ul>
        <p className="pv-line"><Icon name="clock" size="1.300em" /> Today, by 6 pm</p>
        <p className="pv-btn">Place order</p>
      </div>
    </div>
  );
}

/** An example website on a wide screen, for the laptop frame and the work cards. */
export function SiteWide({ trade, sizes = "420px", first, w: words = english }: { trade: Trade; sizes?: string; first?: boolean; w?: PreviewWords }) {
  const w = words.wides[trade];
  return (
    <div className="site-wide" style={accentOf(trade)}>
      <div className="site-photo"><Photo name={w.photo} alt={w.alt} sizes={sizes} first={first} /></div>
      <div className="site-words"><p><b>{w.title}</b></p><p>{w.text}</p><p className="pv-btn">{words.sites[trade].action}</p></div>
      <ul>{w.facts.map((f) => <li key={f}>{f}</li>)}</ul>
    </div>
  );
}
