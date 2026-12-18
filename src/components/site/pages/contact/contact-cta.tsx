import { ArrowUpRightIcon } from "./contact-icons";

export function ContactCta() {
  return (
    <section
      aria-labelledby="contact-cta-title"
      className="relative isolate overflow-hidden rounded-2xl bg-brand text-primary-foreground"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_right,rgba(255,255,255,0.16),transparent_60%)]"
      />

      <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-8">
        <div className="lg:flex-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-white" />
            The next step
          </span>
          <h2
            id="contact-cta-title"
            className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl"
          >
            Have something in mind?{" "}
            <em className="italic">Let&apos;s talk.</em>
          </h2>
        </div>

        <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/85 lg:border-l lg:border-white/25 lg:pl-8">
          Every meaningful digital experience starts somewhere. Let&apos;s make
          your next idea happen.
        </p>

        <a
          href="#contact-form"
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:self-center"
        >
          Start a Conversation
          <ArrowUpRightIcon className="size-4" />
        </a>
      </div>
    </section>
  );
}