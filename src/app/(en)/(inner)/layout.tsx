import { ActionBar } from "@/components/market/ActionBar";
import { EveningFooter } from "@/components/market/EveningFooter";
import "@/styles/inner.css";

/** Every page except the homepage. The header belongs to the page, because it stands on the page's own ground. */
export default function InnerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <EveningFooter lane={false} />
      <ActionBar />
    </>
  );
}
