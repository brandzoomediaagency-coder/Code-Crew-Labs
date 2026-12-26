import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/Closing";
import { PageHero } from "@/components/PageHero";
import { work } from "@/content/pages";
import { products } from "@/content/products";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ path: "/work", title: work.title, description: work.description, share: "work" });

export default function Work() {
  return (
    <main>
      <PageHero wall="peacock" crumbs={[["/", "Home"], ["/work", "Our work"]]} h1={work.h1} answer={work.answer} />
      {products.map((p) => (
        <article key={p.slug} className={`work-item work-${p.slug}`}>
          {p.slug === "clipgenius-ai" ? (
            <picture>
              <source media="(min-width: 900px)" srcSet="/clipgenius/desk-wide.webp" />
              <img src="/clipgenius/desk-tall.webp" alt="ClipGenius AI open on a laptop, with a finished clip on a phone" loading="lazy" decoding="async" />
            </picture>
          ) : (
            <Image src="/hero/temple.webp" alt="A temple at sunrise, one of the wallpapers in BhaktiNagari" fill sizes="100vw" />
          )}
          <div className="wrap">
            <div className="work-card">
              <h2>{p.name}</h2>
              <p className="font-[650]">{p.kind}. {p.status}</p>
              <p className="mt-3">{p.answer}</p>
              <Link href={`/products/${p.slug}`} className="btn btn-ink mt-5">See {p.name}</Link>
            </div>
          </div>
        </article>
      ))}
      {projects.map((p) => (
        <article key={p.slug} className="band band-white">
          <div className="wrap">
            <h2>{p.name}</h2>
            <p className="font-[650]">{p.kind}</p>
            <Link href={`/work/${p.slug}`} className="btn btn-ink mt-5">See {p.name}</Link>
          </div>
        </article>
      ))}
      <Closing />
    </main>
  );
}
