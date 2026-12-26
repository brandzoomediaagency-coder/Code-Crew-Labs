import Link from "next/link";
import { bhaktiTools } from "@/content/products";
import { home } from "@/content/home";
import { DeskPicture } from "./DeskPicture";
import { WallpaperStrip } from "./WallpaperStrip";

/** Sits inside the hero: the sunrise behind it is the picture the visitor has just passed into. */
export function BhaktiNagariIntro() {
  return (
    <section id="our-apps" className="sunrise">
      <div className="wrap sunrise-copy">
        <h2>{home.bhaktiIntro.h2}</h2>
        <div className="sunrise-card">
          <p className="text-[22px] leading-tight font-[650]">
            BhaktiNagari <span lang="hi" className="hindi">भक्तिनगरी</span>
          </p>
          <p className="mt-2">{home.bhaktiIntro.text}</p>
          <p className="mt-2 font-[650]">In development</p>
        </div>
      </div>
    </section>
  );
}

export function BhaktiNagari() {
  return (
    <section className="strip-section bg-ink pt-16 pb-20 text-white md:pt-24 md:pb-28" aria-label="Inside BhaktiNagari">
      <div className="wrap grid gap-6 md:grid-cols-2 md:gap-16">
        <h3>{home.bhakti.h3}</h3>
        <div>
          <p className="lead text-mist">{home.bhakti.text}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-[550]">
            {bhaktiTools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Link href="/products/bhaktinagari" className="text-link">More about BhaktiNagari</Link>
        </div>
      </div>
      <WallpaperStrip />
    </section>
  );
}

export function ClipGenius() {
  return (
    <section className="desk" aria-labelledby="clipgenius">
      <DeskPicture />
      <div className="wrap desk-copy">
        <h3 id="clipgenius">{home.clip.h3}</h3>
        <p className="lead mt-4">{home.clip.text}</p>
        <p className="mt-3 font-[650]">{home.clip.status}</p>
        <Link href="/products/clipgenius-ai" className="text-link">More about ClipGenius AI</Link>
      </div>
    </section>
  );
}
