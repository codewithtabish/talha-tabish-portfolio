import { CalendarDays } from "lucide-react";

export function PrivacyHeader({ lastUpdated }: { lastUpdated: string }) {
  return (
    <header className="flex flex-col gap-5 sm:gap-6">
      <span className="w-fit rounded-full border border-primary/40 px-3 py-1 text-xs font-medium tracking-wide text-primary uppercase">
        Legal / Privacy
      </span>

      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        Privacy{" "}
        <span className="bg-linear-to-r from-primary to-primary/50 bg-clip-text text-transparent">
          Policy
        </span>
      </h1>

      <p className="max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
        We value your privacy. This policy explains how we collect, use, and
        protect your personal information.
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
