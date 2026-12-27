import type { Trade, View } from "@/content/market";
import { apps, crms } from "@/content/previews";
import { Icon } from "./Icon";

function Photo({ name, alt, wide = true, eager = false }: { name: string; alt: string; wide?: boolean; eager?: boolean }) {
  const [a, b] = wide ? [640, 960] : [160, 320];
  const set = (ext: string) => `/market/${name}-${a}.${ext} ${a}w, /market/${name}-${b}.${ext} ${b}w`;
  const sizes = wide ? "300px" : "90px";
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src={`/market/${name}-${b}.webp`} srcSet={set("webp")} sizes={sizes} alt={alt} width={b} height={wide ? 719 : b} loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}

/** Green square with a dot: veg. Brown square with a triangle: non-veg. The marks Indian law asks for. */
function Diet({ veg }: { veg: boolean }) {
  return (
    <svg viewBox="0 0 14 14" className="diet" role="img" aria-label={veg ? "Veg" : "Non-veg"}>
      <path fill="#fff" stroke={veg ? "#0a7a34" : "#8a3b12"} strokeWidth="1.6" d="M1 1h12v12H1z" />
      {veg ? <circle cx="7" cy="7" r="3" fill="#0a7a34" /> : <path fill="#8a3b12" d="M7 3.600l3.600 6.400H3.400z" />}
    </svg>
  );
}

function Foot() {
  return <ul className="pv-bar" data-settle=""><li><Icon name="call" size="1.500em" />Call</li><li><Icon name="pin" size="1.500em" />Directions</li><li><Icon name="chat" size="1.500em" />WhatsApp</li></ul>;
}

function RestaurantSite() {
  return (
    <>
      <div className="pv-photo" data-settle><Photo eager name="restaurant-thali" alt="Thali with dal makhani, paneer, rice and rotis on a steel plate" /><p className="pv-flag">Open now, until 11 pm</p></div>
      <div className="pv-row pv-tabs" data-settle><b>Full menu</b><span>Veg only</span></div>
      <ul className="pv-dishes" data-settle>
        {([["restaurant-dish-1", "Dal makhani", "₹240", true], ["restaurant-dish-2", "Butter chicken", "₹380", false], ["restaurant-dish-3", "Mutton seekh", "₹340", false]] as const).map(([img, n, p, veg]) => (
          <li key={n}><Photo wide={false} name={img} alt="" /><span><Diet veg={veg} /> {n}</span><b>{p}</b></li>
        ))}
      </ul>
      <div className="pv-pad" data-settle>
        <p className="pv-pick"><span>Table for</span><i>2</i><i data-on="">4</i><i>6</i></p>
        <p className="pv-btn">Book a table</p>
        <p className="pv-fine">Parking behind the shop. FSSAI number here.</p>
      </div>
      <Foot />
    </>
  );
}

function ClinicSite() {
  return (
    <>
      <div className="pv-photo pv-short" data-settle><Photo name="clinic-reception" alt="Waiting area with steel chairs, a plant and a wooden desk" /></div>
      <div className="pv-pad" data-settle><p className="pv-title">Dr. Your Name</p><p className="pv-sub">MBBS, MD (Medicine)</p></div>
      <div className="pv-hours" data-settle><p><span>Morning</span><b>10 to 1</b></p><p><span>Evening</span><b>5 to 8</b></p></div>
      <div className="pv-pad" data-settle>
        <ul className="pv-ticks"><li>General check-up</li><li>Blood pressure and sugar</li><li>Child vaccination</li></ul>
        <p className="pv-note">Bring old reports and a list of your medicines.</p>
        <p className="pv-btn">Ask for a visit</p>
        <p className="pv-fine">Registration number here. Closed on Sunday.</p>
      </div>
      <Foot />
    </>
  );
}

function CoachingSite() {
  return (
    <>
      <div className="pv-pad pv-chalk" data-settle><p className="pv-title">New batches start on the 1st</p><p className="pv-sub">Class 10, 11 and 12. Small groups.</p></div>
      <div className="pv-photo pv-short" data-settle><Photo name="coaching-room" alt="Classroom with a green board, wooden benches and a ceiling fan" /></div>
      <table className="pv-table" data-settle>
        <thead><tr><th>Class</th><th>Subject</th><th>Time</th><th>Seats</th></tr></thead>
        <tbody>
          <tr><td>10</td><td>Maths</td><td>4 pm</td><td>6</td></tr>
          <tr><td>11</td><td>Physics</td><td>5 pm</td><td>4</td></tr>
          <tr><td>11</td><td>Chemistry</td><td>6.30 pm</td><td>9</td></tr>
          <tr><td>12</td><td>Maths</td><td>6.30 pm</td><td>3</td></tr>
        </tbody>
      </table>
      <div className="pv-pad" data-settle><p className="pv-note">Teachers, with their degrees, shown here.</p><p className="pv-btn">Book a demo class</p><p className="pv-fine">First class is free to sit in.</p></div>
      <Foot />
    </>
  );
}

function PropertySite() {
  return (
    <>
      <div className="pv-photo" data-settle><Photo name="flat-living-room" alt="Living room with a grey sofa, tiled floor and an open balcony door" /><p className="pv-flag">1 of 8 photos</p></div>
      <div className="pv-pad" data-settle><p className="pv-title">3 BHK, second floor</p><p className="pv-sub">970 sq ft carpet area. Lift, parking, balcony.</p><p className="pv-price">₹32,000 a month</p></div>
      <div className="pv-plan" data-settle>
        <svg viewBox="0 0 260 104" role="img" aria-label="Floor plan with three bedrooms, a hall and a kitchen">
          <path fill="#fff" d="M2 2h256v100H2z" /><path fill="#ffe3a8" d="M4 4h88v60H4z" /><path fill="#dcebe7" d="M92 4h62v44H92zM154 4h52v44h-52z" /><path fill="#f3d3c4" d="M206 4h50v44h-50z" /><path fill="#eef3f1" d="M4 64h60v36H4zM190 60h66v40h-66z" />
          <path fill="none" stroke="#0b1b2a" strokeWidth="4" d="M3 3h254v98H3zM92 3v24M92 48h20M126 48h42M154 3v45M206 3v45M182 48h75M3 64h46M64 64v37M190 60v41M190 60h24" />
          <g className="pv-plan-t"><text x="48" y="38">Hall</text><text x="123" y="30">Bed</text><text x="180" y="30">Bed</text><text x="231" y="30">Bed</text><text x="34" y="86">Kitchen</text><text x="224" y="86">Balcony</text></g>
        </svg>
      </div>
      <div className="pv-pad" data-settle><p className="pv-btn">Book a visit</p><p className="pv-fine">RERA number here.</p></div>
      <Foot />
    </>
  );
}

function ShopSite() {
  return (
    <>
      <div className="pv-photo pv-short" data-settle><Photo name="shop-shelf" alt="Wooden shelves with brass lamps, clay cups and steel boxes" /><p className="pv-flag">Open until 9 pm</p></div>
      <p className="pv-pad pv-title" data-settle>New on the shelf</p>
      <ul className="pv-goods" data-settle>
        {([["product-1", "Brass lamp", "₹1,250"], ["product-2", "Clay cups, 2", "₹280"], ["product-3", "Cotton bag", "₹160"]] as const).map(([img, n, p]) => (
          <li key={n}><Photo wide={false} name={img} alt="" /><span>{n}</span><b>{p}</b></li>
        ))}
      </ul>
      <div className="pv-pad" data-settle>
        <p className="pv-line"><Icon name="pin" size="1.300em" /> Delivery within 3 km</p>
        <p className="pv-line"><Icon name="clock" size="1.300em" /> Order by 4 pm, get it today</p>
        <p className="pv-basket"><span>2 items<b>₹1,530</b></span><i>Order on WhatsApp</i></p>
      </div>
      <Foot />
    </>
  );
}

const sites: Record<Trade, () => React.JSX.Element> = { restaurant: RestaurantSite, clinic: ClinicSite, coaching: CoachingSite, property: PropertySite, shop: ShopSite };

function AppScreen({ trade }: { trade: Trade }) {
  const a = apps[trade];
  return (
    <div className="pv-app">
      <p className="pv-hello" data-settle>{a.hello}</p>
      <div className="pv-card" data-settle><span>{a.card.title}</span><b>{a.card.big}</b><span>{a.card.text}</span><i>{a.card.action}</i></div>
      <ul className="pv-list" data-settle>{a.rows.map(([icon, t, s]) => <li key={t}><Icon name={icon} size="1.500em" /><span><b>{t}</b>{s}</span></li>)}</ul>
      <ul className="pv-bar" data-settle>{a.tabs.map(([icon, t], i) => <li key={t} data-on={i === 0 ? "" : undefined}><Icon name={icon} size="1.500em" />{t}</li>)}</ul>
    </div>
  );
}

function CrmScreen({ trade }: { trade: Trade }) {
  const c = crms[trade];
  return (
    <div className="pv-crm">
      <p className="pv-title" data-settle>{c.title}</p>
      <ul className="pv-stages" data-settle>{c.stages.map(([s, n], i) => <li key={s} data-stage={i}><b>{n}</b>{s}</li>)}</ul>
      <ul className="pv-leads" data-settle>{c.rows.map(([n, need, when, stage]) => <li key={n} data-stage={stage}><b>{n}</b><span>{need}</span><i>{when}</i><em>{c.stages[stage][0]}</em></li>)}</ul>
      <p className="pv-btn" data-settle>Call the next person</p>
    </div>
  );
}

/** What the phone shows under the painted header. */
export function Preview({ trade, view }: { trade: Trade; view: View }) {
  if (view === "app") return <AppScreen trade={trade} />;
  if (view === "crm") return <CrmScreen trade={trade} />;
  const Site = sites[trade];
  return <Site />;
}
