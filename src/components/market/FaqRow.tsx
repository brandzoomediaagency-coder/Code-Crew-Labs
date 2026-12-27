import type { Faq } from "@/content/faqs";

/** E13. Opens in place: the question never moves, only what is below it. */
export function FaqRow({ q, a, open = false }: Faq & { open?: boolean }) {
  return <details className="faq-row" open={open}><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>;
}
