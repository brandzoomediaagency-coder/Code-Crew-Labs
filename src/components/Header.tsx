import Image from "next/image";
import Link from "next/link";
import { mainNav } from "@/content/nav";
import { Menu } from "./Menu";
import { WhatsAppLink } from "./WhatsAppLink";

/** `light` is for white and marigold walls, where the header text is Ink. */
export function Header({ light = false, button = "marigold" }: { light?: boolean; button?: "marigold" | "ink" }) {
  return (
    <header className="wrap flex items-center gap-7 py-2 md:py-3">
      <Link href="/" className="mr-auto block py-2">
        <Image src={light ? "/brand/ccl-logo.svg" : "/brand/ccl-logo-on-dark.svg"} alt="Code Crew Labs, home" width={1017} height={160} className="h-7 w-auto md:h-9" unoptimized priority />
      </Link>
      <nav aria-label="Main" className="hidden gap-7 lg:flex">
        {mainNav.map(([href, label]) => (
          <Link key={href} href={href} className="py-2.5 font-[550] underline-offset-6 hover:underline">{label}</Link>
        ))}
      </nav>
      <WhatsAppLink tone={button} className="hidden! min-h-11! text-[16px]! md:inline-flex!">Get a quote</WhatsAppLink>
      <Menu />
    </header>
  );
}
