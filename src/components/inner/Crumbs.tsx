import Link from "next/link";
import { crumbData, type Crumb } from "@/lib/seo";
import { JsonLd } from "../JsonLd";

/** Where this page stands. The same path goes to search engines. */
export function Crumbs({ items }: { items: readonly Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="crumbs">
        <ol>{items.map(([path, name], i) => <li key={path}>{i < items.length - 1 ? <Link href={path}>{name}</Link> : <span aria-current="page">{name}</span>}</li>)}</ol>
      </nav>
      <JsonLd data={crumbData(items)} />
    </>
  );
}
