import { ownProducts } from "@/content/inner";
import type { ProductPage } from "@/content/products";
import { Icon } from "../market/Icon";

/** What can be tried today and what cannot, side by side. */
export function Status({ page: p }: { page: ProductPage }) {
  return (
    <section className="state">
      <div className="wrap state-in">
        <div><h2>{ownProducts.works}</h2><ul>{p.works.map((x) => <li key={x}><Icon name="tick" size={24} />{x}</li>)}</ul></div>
        <div className="state-open"><h2>{ownProducts.open}</h2><ul>{p.open.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
    </section>
  );
}
