import { Prose } from "@/components/Prose";
import { refunds } from "@/content/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ path: "/refund-policy", title: refunds.title, description: refunds.description, share: "refund-policy" });

export default function RefundPolicy() {
  return <Prose path="/refund-policy" name={refunds.title} {...refunds} />;
}
