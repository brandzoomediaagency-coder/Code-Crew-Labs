import { Home } from "@/components/home/Home";
import { JsonLd } from "@/components/JsonLd";
import { en } from "@/content/words";
import { faqDataFrom, pageMeta, studioData, websiteData } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/",
  title: "Code Crew Labs: apps, websites and software, built in New Delhi",
  description: "Android apps, websites, web apps, dashboards, CRM and workflow automation, built in New Delhi. You own the code. Get a quote on WhatsApp.",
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
