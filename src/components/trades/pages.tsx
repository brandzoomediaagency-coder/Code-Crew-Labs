import { clinic, coaching, property, restaurant } from "@/content/trade-demos";
import type { TradePage } from "@/content/trade-pages";
import { Faqs, Pairs, Skip } from "../inner/parts";
import { Icon } from "../market/Icon";
import { Diet, Photo } from "../market/Preview";
import { Blackboard } from "./Blackboard";
import { FloorPlan } from "./FloorPlan";
import { MenuCard } from "./MenuCard";
import { Opening, Show, Sources } from "./parts";
import { Week } from "./Week";

/* Four pages with the same kind of content and four different shapes. What matters most in that trade comes first. */
type Props = { page: TradePage };

export function Restaurants({ page: t }: Props) {
  const plan = t.plan.kind === "table" ? t.plan : undefined;
  return (
    <>
      <Opening page={t} trade="restaurant" dark />
      <Show page={t} trade="restaurant" h2={restaurant.h2} text={restaurant.text}><MenuCard ours={t.message} /></Show>
      <section className="hungry">
        <div className="hungry-photo"><Photo name="restaurant-thali" alt="Thali with dal makhani, paneer, rice and rotis on a steel plate" sizes="(min-width: 900px) 46vw, 100vw" /><span className="tag">Example</span></div>
        <div className="hungry-words"><h2>{t.checks.title}</h2><Pairs items={t.checks.items} /></div>
      </section>
      <section className="law law-food">
        <div className="wrap">
          <div className="two-heads"><h2>{t.rules.title}</h2><p>{t.rules.intro}</p></div>
          <ul>{t.rules.items?.map(([name, text], i) => <li key={name}><FoodMark n={i} /><div><h3>{name}</h3><p>{text}</p></div></li>)}</ul>
          <Sources rules={t.rules} />
        </div>
      </section>
      {plan && (
        <section className="versus">
          <div className="wrap">
            <h2>{plan.title}</h2><p className="lead">{plan.intro}</p>
            <table>
              <caption className="sr-only">{plan.title}</caption>
              <thead><tr>{plan.head.map((h, i) => (i ? <th key={h} scope="col">{h}</th> : <td key="corner" />))}</tr></thead>
              <tbody>{plan.rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td data-of={plan.head[1]}>{b}</td><td data-of={plan.head[2]}>{c}</td></tr>)}</tbody>
            </table>
          </div>
        </section>
      )}
      <Faqs items={t.questions} className="faqs-below"><Skip {...t.skip} /></Faqs>
    </>
  );
}

/** The four things a menu must carry, drawn as they look on one. */
function FoodMark({ n }: { n: number }) {
  if (n === 0) return <div className="food-mark food-diet"><Diet veg /><Diet veg={false} /></div>;
  if (n === 1) return <div className="food-mark" aria-hidden="true"><svg viewBox="0 0 120 100"><path fill="#fff" d="M18 24h30l-4 62H22z" /><path fill="#dbe6e2" d="M38 24h10l-4 62h-8z" /><path fill="#f7f3e6" d="M20 40h26l-3 46H23z" /><path fill="#c56f45" d="M64 86q-6-34 16-52 18 20 12 52z" /><path fill="#9c4f2b" d="M80 34q18 20 12 52h-9q5-30-3-52z" /><path fill="none" stroke="#5b3519" strokeWidth="3" d="M80 38v48M66 66l14-10M92 62L80 52" /></svg></div>;
  if (n === 2) return <div className="food-mark food-number" aria-hidden="true"><b>kcal</b></div>;
  return <div className="food-mark food-board" aria-hidden="true"><b>FSSAI</b><i /><i /></div>;
}

export function Clinics({ page: t }: Props) {
  return (
    <>
      <Opening page={t} trade="clinic" />
      <Show page={t} trade="clinic" h2={clinic.h2} text={clinic.text}><Week ours={t.message} /></Show>
      <section className="law law-clinic">
        <div className="wrap">
          <h2>{t.rules.title}</h2><p className="lead">{t.rules.intro}</p>
          <div className="law-lists">{t.rules.lists?.map((l, i) => <div key={l.name} data-out={i ? "" : undefined}><h3>{l.name}</h3><ul>{l.items.map((x) => <li key={x}><Icon name={i ? "close" : "tick"} size={22} />{x}</li>)}</ul></div>)}</div>
          <Sources rules={t.rules} />
        </div>
      </section>
      <section className="patient">
        <div className="wrap patient-in">
          <h2>{t.checks.title}</h2>
          <Pairs items={t.checks.items} />
          <div className="patient-photo"><Photo name="clinic-reception" alt="Waiting area with steel chairs, a plant and a wooden desk" sizes="(min-width: 900px) 420px, 100vw" /><span className="tag">Example</span></div>
        </div>
      </section>
      {t.plan.kind === "steps" && (
        <section className="path">
          <div className="wrap"><div className="two-heads"><h2>{t.plan.title}</h2><p>{t.plan.intro}</p></div><ol>{t.plan.steps.map((s) => <li key={s}>{s}</li>)}</ol></div>
        </section>
      )}
      <Faqs items={t.questions} />
      <section className="skip-plain"><div className="wrap"><Skip {...t.skip} /></div></section>
    </>
  );
}

export function CoachingCentres({ page: t }: Props) {
  return (
    <>
      <Opening page={t} trade="coaching" />
      <Show page={t} trade="coaching" h2={coaching.h2} text={coaching.text}><Blackboard ours={t.message} /></Show>
      <section className="asked"><div className="wrap"><h2>{t.checks.title}</h2><dl>{t.checks.items.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl></div></section>
      <section className="law law-class">
        <div className="wrap law-class-in">
          <div><h2>{t.rules.title}</h2><p className="lead">{t.rules.intro}</p></div>
          {t.rules.lists?.map((l, i) => <div key={l.name} className="notice" data-out={i ? "" : undefined}><h3>{l.name}</h3><ul>{l.items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
          <Sources rules={t.rules} />
        </div>
      </section>
      {t.plan.kind === "lists" && (
        <section className="terms">
          <div className="wrap">
            <div className="two-heads"><h2>{t.plan.title}</h2><p>{t.plan.intro}</p></div>
            <div className="terms-in">{t.plan.lists.map((l) => <div key={l.name}><h3>{l.name}</h3><ul>{l.items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
          </div>
        </section>
      )}
      <section className="skip-band"><div className="wrap"><Skip {...t.skip} /></div></section>
      <Faqs items={t.questions} />
    </>
  );
}

export function PropertyDealers({ page: t }: Props) {
  return (
    <>
      <Opening page={t} trade="property" />
      <Show page={t} trade="property" h2={property.h2} text={property.text}><FloorPlan ours={t.message} /></Show>
      {t.plan.kind === "steps" && (
        <section className="visit">
          <div className="wrap visit-in"><div><h2>{t.plan.title}</h2><p className="lead">{t.plan.intro}</p></div><ol>{t.plan.steps.map((s) => <li key={s}><p>{s}</p></li>)}</ol></div>
        </section>
      )}
      <section className="buyer">
        <div className="wrap buyer-in">
          <div className="buyer-photo"><Photo name="flat-living-room" alt="Living room with a grey sofa, tiled floor and an open balcony door" sizes="(min-width: 900px) 60vw, 100vw" /><span className="tag">Example</span></div>
          <h2>{t.checks.title}</h2>
          <Pairs items={t.checks.items} />
        </div>
      </section>
      <section className="law law-home">
        <div className="wrap">
          <h2>{t.rules.title}</h2><p className="lead">{t.rules.intro}</p>
          <Pairs items={t.rules.items ?? []} />
          <Sources rules={t.rules} />
        </div>
      </section>
      <Faqs items={t.questions} className="faqs-below"><Skip {...t.skip} /></Faqs>
    </>
  );
}
