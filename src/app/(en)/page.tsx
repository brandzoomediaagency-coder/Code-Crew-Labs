import { Home } from "@/components/home/Home";
import { JsonLd } from "@/components/JsonLd";
import { en } from "@/content/words";
import { faqDataFrom, pageMeta, studioData, websiteData } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/",
  title: "Code Crew Labs: websites and apps, built in New Delhi",
  description: "Business websites, online stores, Android apps and CRMs, designed and built in New Delhi. You own the code. Get a quote on WhatsApp.",
  share: "home",
});

export default function Page() {
  return (
    <Home t={en}>
      <JsonLd data={studioData} />
      <JsonLd data={websiteData} />
      <JsonLd data={faqDataFrom(en.faqs)} />
    </Home>
  );
}
