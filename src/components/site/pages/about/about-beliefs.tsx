import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckSquareIcon } from "./about-icons";

const BELIEFS = [
  "Build With Purpose",
  "Stay Curious",
  "Think Independently",
  "Execute Consistently",
  "Create Real Value",
];

export function AboutBeliefs() {
  return (
    <section className="grid gap-10 lg:grid-cols-[1.15fr_0.75fr_1.1fr] lg:gap-0">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:pr-10">
        <div className="flex w-full shrink-0 items-center justify-center rounded-2xl bg-muted/60 p-3 sm:w-44">
          <Image
            src="/images/about/laptop-workspace.webp"
            alt="Laptop on a wooden desk with plants and a notebook"
            width={900}
            height={600}
            sizes="(min-width: 640px) 176px, 90vw"
            className="h-auto w-full max-w-xs"
          />
        </div>

        <div className="min-w-0">
          <h2 className="text-xl font-bold leading-snug tracking-tight text-foreground">
            Curiosity Doesn’t Stop at Technology.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Beyond coding, I’m interested in entrepreneurship, global affairs, artificial
            intelligence, public speaking, and creating meaningful content.
          </p>
          <Link
            href="/blog"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            Learn More
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>

      <div className="lg:border-x lg:border-brand/30 lg:px-10">
        <h2 className="text-xl font-bold leading-snug tracking-tight text-foreground">
          What I Believe In
        </h2>
        <ul className="mt-4 space-y-3">
          {BELIEFS.map((belief) => (
            <li key={belief} className="flex items-center gap-3 text-sm text-foreground/90">
              <CheckSquareIcon className="size-5 shrink-0 text-brand" />
              {belief}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:pl-10">
        <h2 className="text-2xl font-bold leading-tight tracking-tight text-brand sm:text-3xl">
          Think Beyond Boundaries. Build for the Future.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          My ambition is to keep building useful products, exploring emerging technologies, and
          sharing ideas that contribute something valuable to the world.
        </p>
      </div>
    </section>
  );
}