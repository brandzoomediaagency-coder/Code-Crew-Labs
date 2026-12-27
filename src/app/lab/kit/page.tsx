import { CornerShop, Lane } from "@/components/market/scenes";
import { trades } from "@/content/market";

export default function Kit() {
  return (
    <main style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, padding: 24 }}>
      {trades.map((t) => <CornerShop key={t} trade={t} />)}
      <div style={{ gridColumn: "1 / -1" }}><Lane trade="shop" /></div>
    </main>
  );
}
