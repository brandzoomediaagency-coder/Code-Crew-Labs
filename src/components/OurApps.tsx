import Image from "next/image";
import { bhaktiTools, wallpapers } from "@/content/products";
import { DeskVideo } from "./DeskVideo";

/** Sits inside the hero: the sunrise behind it is the picture the visitor has just passed into. */
export function BhaktiNagariIntro() {
  return (
    <section id="our-apps" className="sunrise">
      <div className="wrap sunrise-copy">
        <h2>We build our own apps too. You are looking into one.</h2>
        <div className="sunrise-card">
          <p className="text-[22px] leading-tight font-[650]">
            BhaktiNagari <span lang="hi" className="hindi">भक्तिनगरी</span>
          </p>
          <p className="mt-2">Our Android app for daily prayer, in Hindi and English. The sunrise behind these words is one of its wallpapers.</p>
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
        <h3>One app for the whole day of prayer.</h3>
        <div>
          <p className="lead text-mist">Panchang and rashifal are worked out on the phone itself, so they need no internet. Diary pages are encrypted before they are saved.</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-[550]">
            {bhaktiTools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="strip" tabIndex={0} role="group" aria-label="Wallpapers from the app">
        {wallpapers.map((w) => (
          <div key={w.src} className="phone">
            <Image src={w.src} alt={w.alt} width={360} height={760} sizes="(min-width: 900px) 250px, 56vw" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function ClipGenius() {
  return (
    <section className="desk" aria-labelledby="clipgenius">
      <div className="desk-picture">
        <picture>
          <source media="(min-width: 900px)" srcSet="/clipgenius/desk-wide.webp" />
          <img src="/clipgenius/desk-tall.webp" alt="ClipGenius AI open on a laptop, with a finished vertical clip playing on a phone beside it" width={1000} height={1000} loading="lazy" decoding="async" />
        </picture>
        <DeskVideo />
      </div>
      <div className="wrap desk-copy">
        <h3 id="clipgenius">ClipGenius AI cuts long videos into short ones.</h3>
        <p className="lead mt-4">Cross out words in the transcript and the video is cut to match. It adds the captions, and it runs on your own computer.</p>
        <p className="mt-3 font-[650]">In development. The clip on the phone was made with it.</p>
      </div>
    </section>
  );
}
