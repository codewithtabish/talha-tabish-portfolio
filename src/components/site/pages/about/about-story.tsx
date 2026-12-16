import Image from "next/image";

export function AboutStory() {
  return (
    <section
      id="my-story"
      aria-labelledby="story-title"
      className="grid scroll-mt-24 items-center gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-10 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-14"
    >
      <div className="relative mx-auto aspect-4/3 w-full max-w-md overflow-hidden rounded-2xl shadow-lg ring-1 ring-border md:mx-0">
        <Image
          src="/images/about/portrait_laptopwith.webp"
          alt="Talha Tabish working on his laptop"
          fill
          sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, 90vw"
          className="object-cover object-top"
        />
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">My story</p>
          <span aria-hidden="true" className="h-px w-16 bg-brand/40" />
        </div>

        <h2
          id="story-title"
          className="mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl"
        >
          Driven by Curiosity. Built Through Creation.
        </h2>

        <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-foreground/80 sm:text-lg sm:leading-8">
          <p>
            I’ve always been fascinated by the way ideas can become something real. Technology gave
            me a way to explore that curiosity — to understand problems, create solutions, and
            build experiences that people can actually use.
          </p>
          <p>
            Over time, my interest in software engineering expanded into digital products,
            entrepreneurship, business, and communication.
          </p>
          <p>
            Today, I work across web development, mobile applications, software architecture,
            digital platforms, and AI integrations while continuing to explore new ideas and
            opportunities.
          </p>
          <p>
            For me, building is not simply about writing code. It’s about understanding a problem,
            thinking creatively, and delivering something meaningful.
          </p>
        </div>
      </div>
    </section>
  );
}