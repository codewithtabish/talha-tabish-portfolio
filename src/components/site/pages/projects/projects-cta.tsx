import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "../../general/icons/icons-file";

export function ProjectsCta() {
  return (
    <section
      aria-labelledby="projects-cta-title"
      className="flex flex-col gap-5 rounded-2xl border-l-4 border-burgundy-700 bg-burgundy-50 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
    >
      <div>
        <h2
          id="projects-cta-title"
          className="font-serif text-2xl font-bold tracking-tight text-burgundy-800 sm:text-3xl"
        >
          Have an Idea Worth Building?
        </h2>
        <p className="mt-2 max-w-xl text-sm text-neutral-700">
          I&apos;m always interested in meaningful ideas, challenging problems,
          and opportunities to build useful digital products.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-burgundy-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700"
        >
          Let&apos;s Work Together
          <ArrowUpRightIcon className="size-4" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy-800 underline-offset-4 hover:underline"
        >
          Get in Touch
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </section>
  );
}