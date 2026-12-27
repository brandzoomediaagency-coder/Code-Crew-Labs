import { delhiPages } from "./delhi-pages";
import { exampleWork, founderText } from "./elements";
import { faqs } from "./faqs";
import { home } from "./home";
import { hero, tradeInfo } from "./market";
import { about, contact, policyNav, work } from "./pages";
import { steps } from "./process";
import { products } from "./products";
import { projects } from "./projects";
import { rateBoard } from "./rate-board";
import { servicePages } from "./service-pages";
import { mainServices, service } from "./services";
import { phoneText, site } from "./site";
import { stages } from "./stages";
import { tradePages, tradePath } from "./trade-pages";

/**
 * The same facts as the pages, as plain Markdown for AI tools.
 * Built from the page text, so it cannot say something that the website does not.
 */
export const summary = `${about.answer} The customer owns the code and the domain.`;

const link = (path: string, name: string, text?: string) => `- [${name}](${site.url}${path})${text ? `: ${text}` : ""}`;
const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");

const contactLines = [
  `- WhatsApp and phone: ${phoneText}`,
  `- Email: ${site.email}`,
  `- Contact form: ${site.url}/contact`,
  `- Based in: ${site.location}`,
].join("\n");

/** /llms.txt: a short summary and a map of the pages (https://llmstxt.org). */
export const llmsTxt = `# ${site.name}

> ${summary}

- Cost: ${faqs[0].a} The website lists no prices.
- Our own apps, ${products.map((p) => p.name).join(" and ")}, are in development and not released yet.
- Established on 1 August 2025. Udyam registration number: ${site.udyam}.

## Contact

${contactLines}

## What we build

${servicePages.map((s) => link(`/services/${s.slug}`, s.name, s.description)).join("\n")}

## Websites by trade

${tradePages.map((t) => link(tradePath(t.slug), t.name, t.description)).join("\n")}

## Our work

${[link("/work", work.title, work.description), ...products.map((p) => link(`/products/${p.slug}`, p.name, p.description)), ...projects.map((p) => link(`/work/${p.slug}`, p.name, p.problem))].join("\n")}

## About the studio

${[link("/index.md", "Homepage as Markdown"), link("/about", about.title, about.description), link("/contact", contact.title, contact.description), ...delhiPages.map((d) => link(`/${d.slug}`, d.name, d.description))].join("\n")}

## Policies

${policyNav.map(([path, name]) => link(path, name)).join("\n")}
`;

/** The homepage as Markdown, for tools that ask for it. Same order and same words as the page. */
export const homeMarkdown = `# ${hero.h1.join(" ")}

${hero.lead}

${summary}

## ${home.build.h2}

${mainServices.map((id) => {
  const s = service(id);
  const st = stages.find((x) => x.id === id)!;
  return `### [${s.name}](${site.url}${s.href})\n\n${s.line}\n\n${home.build.today}: ${st.today}. ${home.build.then}: ${st.then}.\n\n${list(s.get)}`;
}).join("\n\n")}

## ${projects.length ? home.work.clients : home.work.h2}

${projects.length ? projects.map((p) => `- [${p.name}](${p.url}): ${p.problem}`).join("\n") : exampleWork.map((w) => `- [${tradeInfo[w.trade].name}](${site.url}${w.href}): ${w.need}.`).join("\n")}

## ${home.cost.h2}

${home.cost.text} ${home.cost.time}

${rateBoard.title}:

${rateBoard.rows.map((r) => `- **${r.item}.** ${r.note}.`).join("\n")}

## ${home.apps.h2}

${home.apps.text}

${products.map((p) => `### [${p.name}](${site.url}/products/${p.slug})\n\n${p.description}`).join("\n\n")}

## ${home.process}

${steps.map((s, i) => `${i + 1}. **${s.title}.** ${s.we} From you: ${s.you}`).join("\n")}

## ${founderText.own}

${site.location}. Registered micro enterprise (Udyam): ${site.udyam}.

## ${home.questions}

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Contact

${contactLines}

A list of every page is at ${site.url}/llms.txt
`;
