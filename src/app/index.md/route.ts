import { homeMarkdown } from "@/content/for-ai";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** Also served at "/" to tools that ask for Markdown (see next.config.ts). Search engines are pointed at the real homepage. */
export const GET = () =>
  new Response(homeMarkdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", Link: `<${site.url}>; rel="canonical"`, Vary: "Accept" },
  });
