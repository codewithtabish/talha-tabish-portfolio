import Image from "next/image";
import Link from "next/link";
import { ArrowDownIcon } from "./about-icons";

export function AboutHero() {
  return (
    <section
      aria-labelledby="about-title"
      className="grid items-center gap-10 pt-4 sm:pt-8 lg:grid-cols-2 lg:gap-6 lg:pt-0"
    >
      <div className="max-w-xl lg:py-14">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">About me</p>

        <h1
          id="about-title"
          className="mt-4 text-[clamp(2.25rem,1.6rem+2.8vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-foreground"
        >
          <span className="block">An Engineer by Profession.</span>
          <span className="block">
            A Builder by <span className="text-brand">Passion.</span>
          </span>
        </h1>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/80 sm:text-lg sm:leading-8">
          <p>
            I’m Talha Tabish — a software engineer, technology enthusiast, and digital product
            creator passionate about turning ideas into meaningful digital experiences.
          </p>
          <p>
            My interests extend beyond code into entrepreneurship, business, communication,
            journalism, and the technologies shaping our future.
          </p>
        </div>

        <Link
          href="#my-story"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Explore My Journey
          <ArrowDownIcon className="size-4" />
        </Link>
      </div>

      <div className="flex flex-col items-center gap-5 lg:flex-row lg:items-end lg:justify-end lg:gap-8">
        <Image
          src="/images/about/hero-portrait-1200x1500.webp"
          alt="Portrait of Talha Tabish"
          width={1200}
          height={1500}
          priority
          sizes="(min-width: 1280px) 448px, (min-width: 1024px) 384px, (min-width: 640px) 320px, 80vw"
          className="h-auto w-full max-w-72 sm:max-w-80 lg:max-w-sm xl:max-w-md"
        />

        <div className="w-full max-w-72 border-l-2 border-brand pl-4 sm:max-w-80 lg:w-44 lg:max-w-none lg:shrink-0 lg:self-center">
          <p className="text-lg font-bold uppercase tracking-wide text-brand">Talha Tabish</p>
          <p className="mt-1 text-sm leading-snug text-muted-foreground">
            Creating across technology and ideas.
          </p>
        </div>
      </div>
    </section>
  );
}