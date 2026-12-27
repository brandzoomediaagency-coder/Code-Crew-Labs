import { Home } from "@/components/home/Home";
import { JsonLd } from "@/components/JsonLd";
import { hindi, hindiMeta } from "@/content/hindi";
import { faqDataFrom, pageMeta, studioData } from "@/lib/seo";

export const metadata = pageMeta({ path: "/hi", ...hindiMeta, share: "/brand/share-hindi.png", lang: "hi_IN" });

export default function Page() {
  return (
    <Home t={hindi}>
      <JsonLd data={studioData} />
      <JsonLd data={faqDataFrom(hindi.faqs, "hi")} />
    </Home>
  );
}
