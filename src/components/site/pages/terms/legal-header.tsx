import { CalendarDays } from "lucide-react";

type Props = {
  badge: string;
  title: string;
  accent: string;
  description: string;
  lastUpdated: string;
};

export function LegalHeader({
  badge,
  title,
  accent,
  description,
  lastUpdated,
}: Props) {
  return (
    <header className="flex flex-col gap-5 sm:gap-6">
      <span className="w-fit rounded-full border border-primary/40 px-3 py-1 text-xs font-medium tracking-wide text-primary uppercase">
        {badge}
      </span>

      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {title}{" "}
        <span className="bg-linear-to-r from-primary to-primary/50 bg-clip-text text-transparent">
          {accent}
        </span>
      </h1>

      <p className="max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
        {description}
      </p>

      <div className="flex items-center gap-2 border-t border-border pt-5 text-sm text-muted-foreground">
        <CalendarDays className="size-4 shrink-0" aria-hidden />
        <span>
          Last updated: <time>{lastUpdated}</time>
        </span>
      </div>
    </header>
  );
}
