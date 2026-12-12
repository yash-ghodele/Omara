import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";

interface PageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  phaseNote: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  children?: React.ReactNode;
}

export function PageShell({
  eyebrow,
  title,
  description,
  phaseNote,
  primaryCta = { label: "Book a home visit", href: "/book" },
  secondaryCta = { label: "Explore collections", href: "/collections" },
  children,
}: PageShellProps) {
  return (
    <section className="mx-auto max-w-[1320px] px-5 pt-32 pb-24 md:px-10 md:pt-40 lg:px-16 lg:pb-32">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
          {eyebrow}
        </p>
        <h1 className="font-display text-charcoal mt-4 max-w-3xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px] lg:text-[88px]">
          {title}
        </h1>
        <p className="text-stone mt-6 max-w-2xl text-base leading-[1.65] md:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={primaryCta.href}
            className="text-ivory inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-900 px-7 py-3 text-sm font-medium tracking-wide transition-colors hover:bg-teal-700"
          >
            {primaryCta.label}
            <ArrowRight size={16} weight="light" aria-hidden="true" />
          </Link>
          <Link
            href={secondaryCta.href}
            className="inline-flex min-h-11 items-center rounded-full border border-teal-900 px-7 py-3 text-sm font-medium tracking-wide text-teal-900 transition-colors hover:bg-teal-100"
          >
            {secondaryCta.label}
          </Link>
        </div>

        <div className="border-gold-500/40 mt-12 border-t pt-6">
          <p className="text-stone text-xs font-medium tracking-[0.02em]">
            {phaseNote}
          </p>
        </div>
      </Reveal>

      {children ? <div className="mt-12">{children}</div> : null}
    </section>
  );
}
