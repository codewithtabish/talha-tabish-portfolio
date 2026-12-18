import { ArrowRight, Mail } from "lucide-react";

type Props = {
  title: string;
  description: string;
  email: string;
  cta?: string;
};

export function LegalContactCard({
  title,
  description,
  email,
  cta = "Get in Touch",
}: Props) {
  return (
    <aside
      aria-label={title}
      className="flex flex-col gap-5 rounded-2xl border border-primary/40 bg-card/50 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
    >
      <div className="flex items-start gap-4 sm:items-center">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-border text-primary sm:size-14">
          <Mail className="size-5 sm:size-6" aria-hidden />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-foreground sm:text-xl">
            {title}
          </h2>
          <p className="text-sm text-pretty text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:justify-end lg:border-l lg:border-border lg:pl-8">
        <a
          href={`mailto:${email}`}
          className="flex min-w-0 items-center gap-2 text-sm text-foreground underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <span className="break-all">{email}</span>
        </a>

        <a
          href={`mailto:${email}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
        >
          {cta}
          <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>
    </aside>
  );
}
