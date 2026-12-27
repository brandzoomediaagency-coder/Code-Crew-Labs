import Link from "next/link";
import { home } from "@/content/home";
import { Icon } from "../market/Icon";
import { Clip } from "./Clip";

const { apps } = home;

/** Scene 5. Our own products, both in development. Real screens only: BhaktiNagari keeps a marked space until the owner sends them. */
export function OwnApps() {
  return (
    <section id="our-apps" className="own">
      <div className="wrap own-in">
        <div className="own-head"><h2>{apps.h2}</h2><p>{apps.text}</p></div>
        <article className="own-bhakti">
          <div className="own-phone" data-missing=""><p>{apps.bhakti.missing}</p></div>
          <div className="own-words">
            <h3>BhaktiNagari</h3>
            <p>{apps.bhakti.line}</p>
            <Link href="/products/bhaktinagari" className="go">{apps.bhakti.link}<Icon name="arrow" size={20} /></Link>
          </div>
        </article>
        <article className="own-clip">
          <div className="own-pictures">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/clipgenius/editor-1440.webp" alt={apps.clip.editor} width={1440} height={900} loading="lazy" decoding="async" />
            <Clip label={apps.clip.video} />
          </div>
          <div className="own-words">
            <h3>ClipGenius AI</h3>
            <p>{apps.clip.line}</p>
            <Link href="/products/clipgenius-ai" className="go">{apps.clip.link}<Icon name="arrow" size={20} /></Link>
          </div>
        </article>
      </div>
    </section>
  );
}
