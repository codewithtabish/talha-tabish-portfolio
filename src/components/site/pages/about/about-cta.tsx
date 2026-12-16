import Link from "next/link";
import { ArrowRightIcon } from "./about-icons";

export function AboutCta() {
  return (
    <section aria-labelledby="cta-title" className="text-center">
      <h2
        id="cta-title"
        className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
      >
        Let’s Connect, Collaborate, and Create.
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        Whether you’re a founder, business owner, developer, or someone with an interesting idea,
        I’d love to connect.
      </p>

      <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <Link
          href="/projects"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Explore My Projects
          <ArrowRightIcon className="size-4" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Get in Touch
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </section>
  );
}