import { home } from "@/content/home";

const tiles = Array.from({ length: 24 }, (_, i) => i);

export function Growth() {
  return (
    <section className="growth">
      <div className="wrap growth-in">
        <div>
          <h2>{home.growth.h2}</h2>
          <dl>
            {home.growth.points.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="tiles" aria-hidden="true">
          {tiles.map((i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
      </div>
    </section>
  );
}
