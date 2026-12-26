import { Prose } from "@/components/Prose";
import { delivery } from "@/content/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ path: "/delivery-policy", title: delivery.title, description: delivery.description, share: "delivery-policy" });

export default function DeliveryPolicy() {
  return <Prose path="/delivery-policy" name={delivery.title} {...delivery} />;
}
