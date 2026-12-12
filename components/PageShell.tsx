import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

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
        <SectionTitle as="h1" eyebrow={eyebrow} title={title} />
        <p className="text-ink mt-6 max-w-2xl text-base leading-[1.65] md:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={primaryCta.href}
            className="bg-teal inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold tracking-[0.04em] text-white transition-colors hover:bg-teal-700"
          >
            {primaryCta.label}
            <ArrowRight size={16} weight="light" aria-hidden="true" />
          </Link>
          <Link
            href={secondaryCta.href}
            className="border-teal text-teal inline-flex min-h-12 items-center rounded-full border-[1.5px] px-7 py-3 text-sm font-extrabold tracking-[0.04em] transition-colors hover:bg-teal-50"
          >
            {secondaryCta.label}
          </Link>
        </div>

        <div className="border-line mt-12 border-t pt-6">
          <p className="text-stone text-xs font-medium">{phaseNote}</p>
        </div>
      </Reveal>

      {children ? <div className="mt-12">{children}</div> : null}
    </section>
  );
}
