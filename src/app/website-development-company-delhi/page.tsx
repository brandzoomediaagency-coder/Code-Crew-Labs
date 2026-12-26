import { delhiMeta, delhiPage, DelhiPageView } from "@/components/DelhiPageView";

const page = delhiPage("website-development-company-delhi");

export const metadata = delhiMeta(page);

export default function Page() {
  return <DelhiPageView page={page} />;
}
