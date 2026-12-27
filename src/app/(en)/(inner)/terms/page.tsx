import { Prose } from "@/components/Prose";
import { terms } from "@/content/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ path: "/terms", title: terms.title, description: terms.description, share: "terms" });

export default function Terms() {
  return <Prose path="/terms" name={terms.title} {...terms} />;
}
