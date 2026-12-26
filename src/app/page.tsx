import { Closing } from "@/components/Closing";
import { Enquiry } from "@/components/Enquiry";
import { Faq } from "@/components/Faq";
import { Growth } from "@/components/Growth";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { BhaktiNagari, BhaktiNagariIntro, ClipGenius } from "@/components/OurApps";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { faqData, pageMeta, studioData, websiteData } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/",
  title: "Code Crew Labs: websites and apps, built in New Delhi",
  description: "Business websites, online stores, Android apps and CRMs, designed and built in New Delhi. You own the code. Get a quote on WhatsApp.",
  share: "home",
});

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
      <JsonLd data={studioData} />
      <JsonLd data={websiteData} />
      <JsonLd data={faqData} />
    </main>
  );
}
