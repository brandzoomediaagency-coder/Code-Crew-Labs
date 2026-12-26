import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";

const links = [
  ["#our-apps", "Our apps"],
  ["#services", "What we build"],
  ["#process", "How it works"],
  ["#questions", "Questions"],
] as const;

export function Header() {
  return (
    <header className="wrap flex items-center gap-7 py-1 md:py-3">
      <a href="#top" className="mr-auto block py-2">
        <Image src="/brand/ccl-logo-on-dark.svg" alt="Code Crew Labs" width={1017} height={160} className="h-7 w-auto md:h-9" unoptimized priority />
      </a>
      <nav aria-label="Main" className="hidden gap-7 lg:flex">
        {links.map(([href, label]) => (
          <a key={href} href={href} className="py-2.5 font-[550] text-white underline-offset-6 hover:underline">{label}</a>
        ))}
      </nav>
      <WhatsAppLink className="hidden! min-h-11! text-[16px]! md:inline-flex!">Get a quote</WhatsAppLink>
    </header>
  );
}
