import type { ReactNode } from "react";
import { Header } from "./Header";
import { HeroStage } from "./HeroStage";
import { WhatsAppLink } from "./WhatsAppLink";

/** The sign on the wall. `children` is the section that appears once the view has passed through it. */
export function Hero({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="hero" data-3d="off">
      <HeroStage />
      <section className="hero-copy">
        <Header />
        <div className="wrap hero-lead">
          <h1>Websites and apps that grow with your business.</h1>
          <p>Business websites, online stores, Android apps and CRMs. Built in New Delhi, and you own the code.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppLink className="grow sm:grow-0">Get a quote on WhatsApp</WhatsAppLink>
            <a href="#our-apps" className="btn btn-line grow sm:grow-0">See our apps</a>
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
        <img src="/hero/sign-tall.webp" alt="The Code Crew Labs hexagon as a sign on a sunlit peacock wall. Through its opening, a temple at sunrise from our app BhaktiNagari." decoding="async" />
      </picture>
    </div>
  );
}
