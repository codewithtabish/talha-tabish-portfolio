import Image from "next/image";

export function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-title"
      className="relative isolate overflow-hidden"
    >
      <div className="relative z-10 py-12 sm:py-16 lg:max-w-[62%] lg:py-24">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          Get in Touch
        </span>

        <h1
          id="contact-hero-title"
          className="mt-6 text-balance font-serif text-5xl font-medium leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          Let&apos;s build something{" "}
          <em className="font-medium italic text-brand">meaningful</em>{" "}
          together.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80 sm:text-lg">
          Have an idea, a project, or a challenge worth solving? I&apos;d love
          to hear about it. Let&apos;s start a conversation and explore what we
          can create together.
        </p>

        <p className="mt-8 border-l-2 border-brand pl-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          Good ideas start with a conversation.
        </p>
      </div>

      {/* Decorative visual, sits behind the text and fades in from the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full opacity-60 lg:w-[56%] lg:opacity-100 lg:mask-[linear-gradient(to_right,transparent_0%,#000_35%)]"
      >
        <Image
          src="/images/contact/hero.png"
          alt=""
          fill
          priority
          quality={85}
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-cover object-top-right"
        />
      </div>
    </section>
  );
}