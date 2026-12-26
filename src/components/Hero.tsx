import type { ReactNode } from "react";
import { home, quoteLabel } from "@/content/home";
import { Header } from "./Header";
import { HeroStage } from "./HeroStage";
import { WhatsAppLink } from "./WhatsAppLink";

/** The sign on the wall. `children` is the section that appears once the view has passed through it. */
export function Hero({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="hero" data-3d="off">
      <HeroStage />
      <section className="hero-copy" data-cta>
        <Header />
        <div className="wrap hero-lead">
          <h1>{home.hero.h1}</h1>
          <p>{home.hero.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppLink className="grow sm:grow-0">{quoteLabel}</WhatsAppLink>
            <a href="#our-apps" className="btn btn-line grow sm:grow-0">{home.hero.second}</a>
          </div>
        </div>
        <SignStill />
      </section>
      <div className="hero-pass" aria-hidden="true" />
      {children}
    </div>
  );
}

/** Captured from the 3D scene itself, so the swap to live 3D is not visible. */
function SignStill() {
  return (
    <div className="sign-box">
      <picture>
        <source media="(min-width: 900px)" srcSet="/hero/sign-wide.webp" />
        <img src="/hero/sign-tall.webp" alt="The Code Crew Labs hexagon as a sign on a sunlit peacock wall. Through its opening, a temple at sunrise from our app BhaktiNagari." decoding="async" fetchPriority="high" />
      </picture>
    </div>
  );
}
