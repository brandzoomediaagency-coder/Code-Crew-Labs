import { Closing } from "@/components/Closing";
import { Enquiry } from "@/components/Enquiry";
import { Faq } from "@/components/Faq";
import { Growth } from "@/components/Growth";
import { Hero } from "@/components/Hero";
import { MobileBar } from "@/components/MobileBar";
import { BhaktiNagari, BhaktiNagariIntro, ClipGenius } from "@/components/OurApps";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <main>
      <Hero>
        <BhaktiNagariIntro />
      </Hero>
      <BhaktiNagari />
      <ClipGenius />
      <Services />
      <Process />
      <Growth />
      <Enquiry />
      <Faq />
      <Closing />
      <MobileBar />
    </main>
  );
}
