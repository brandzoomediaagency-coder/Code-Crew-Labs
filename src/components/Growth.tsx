const points = [
  ["It is yours", "You own the code and the domain. Nothing is locked to us."],
  ["Any developer can take it over", "We use widely known tools, not a private system."],
  ["It grows without a restart", "Add pages, products and users later. The base stays the same."],
] as const;

const tiles = Array.from({ length: 24 }, (_, i) => i);

export function Growth() {
  return (
    <section className="growth">
      <div className="wrap growth-in">
        <div>
          <h2>Start with one page. Add the rest when you need it.</h2>
          <dl>
            {points.map(([t, d]) => (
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
