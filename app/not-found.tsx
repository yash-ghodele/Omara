import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SectionTitle } from "@/components/SectionTitle";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-[1320px] flex-col justify-center px-5 pt-32 pb-24 md:px-10 lg:px-16">
      <SectionTitle
        as="h1"
        eyebrow="404"
        title="This corner of the house isn't styled yet."
        className="max-w-2xl"
      />
      <p className="text-stone mt-6 max-w-xl text-base leading-relaxed">
        The page you&apos;re looking for may have moved or hasn&apos;t been
        published yet. Explore our collections or return to the showroom home
        page.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="bg-teal inline-flex min-h-11 items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold text-white transition-colors hover:bg-teal-700"
        >
          Back to home
          <ArrowRight size={16} weight="regular" aria-hidden="true" />
        </Link>
        <Link
          href="/collections"
          className="border-teal text-teal inline-flex min-h-11 items-center rounded-full border px-7 py-3 text-sm font-extrabold transition-colors hover:bg-teal-50"
        >
          Explore collections
        </Link>
      </div>
    </section>
  );
}
