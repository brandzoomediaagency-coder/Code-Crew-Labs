import Image from "next/image";
import Link from "next/link";
import { en, type Words } from "@/content/words";
import { showGaps } from "@/lib/gaps";
import { EditorShot } from "../company/EditorShot";
import { Icon } from "../market/Icon";
import { Clip } from "./Clip";

/** Scene 5. Our own products, both in development. Real screens only: until the owner sends one of BhaktiNagari, its phone shows a wallpaper from the app. */
export function OwnApps({ t = en }: { t?: Words }) {
  const { apps } = t.home;
  return (
    <section id="our-apps" className="own">
      <div className="wrap own-in">
        <div className="own-head"><h2>{apps.h2}</h2><p>{apps.text}</p></div>
        <article className="own-bhakti">
          <div className="own-phone" data-missing={showGaps ? "" : undefined}>{showGaps ? <p>{apps.bhakti.missing}</p> : <Image src="/bhaktinagari/night-diya.webp" alt={apps.bhakti.wallpaper} fill sizes="132px" />}</div>
          <div className="own-words">
            <h3>BhaktiNagari</h3>
            <p>{apps.bhakti.line}</p>
            <Link href="/products/bhaktinagari" className="go">{apps.bhakti.link}<Icon name="arrow" size={20} /></Link>
          </div>
        </article>
        <article className="own-clip">
          <div className="own-pictures">
            <EditorShot alt={apps.clip.editor} sizes="(min-width: 900px) 50vw, (min-width: 600px) 92vw, 132vw" />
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
