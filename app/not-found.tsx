import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-[1320px] flex-col justify-center px-5 pt-32 pb-24 md:px-10 lg:px-16">
      <p className="text-xs font-semibold tracking-[0.14em] text-teal-900 uppercase">
        404
      </p>
      <h1 className="font-display text-charcoal mt-4 max-w-2xl text-[44px] leading-none font-medium tracking-[-0.01em] md:text-[72px]">
        This corner of the house isn&apos;t styled yet.
      </h1>
      <p className="text-stone mt-6 max-w-xl text-base leading-relaxed">
        The page you&apos;re looking for may have moved or hasn&apos;t been
        published yet. Explore our collections or return to the showroom home
        page.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="text-ivory inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-900 px-7 py-3 text-sm font-medium transition-colors hover:bg-teal-700"
        >
          Back to home
          <ArrowRight size={16} weight="light" aria-hidden="true" />
        </Link>
        <Link
          href="/collections"
          className="inline-flex min-h-11 items-center rounded-full border border-teal-900 px-7 py-3 text-sm font-medium text-teal-900 transition-colors hover:bg-teal-100"
        >
          Explore collections
        </Link>
      </div>
    </section>
  );
}
