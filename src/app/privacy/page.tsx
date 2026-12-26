import { Prose } from "@/components/Prose";
import { privacy } from "@/content/pages";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ path: "/privacy", title: privacy.title, description: privacy.description, share: "privacy" });

export default function Privacy() {
  return <Prose path="/privacy" name={privacy.title} {...privacy} />;
}
