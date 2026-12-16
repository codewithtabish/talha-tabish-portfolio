export function BlogPostSkeleton() {
  return (
    <div className="w-full" aria-busy="true" aria-label="Loading article">
      <div className="mx-auto w-full max-w-3xl">
        <div className="h-3 w-56 animate-pulse rounded bg-muted" />

        <div className="mt-6 space-y-3 sm:mt-8">
          <div className="h-9 w-11/12 animate-pulse rounded bg-muted sm:h-12" />
          <div className="h-9 w-2/3 animate-pulse rounded bg-muted sm:h-12" />
          <div className="mt-5! h-5 w-full animate-pulse rounded bg-muted" />
          <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
        </div>

        <div className="mt-6 flex flex-col gap-4 border-y border-border py-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 animate-pulse rounded-full bg-muted" />
            <div className="space-y-2">
              <div className="h-3.5 w-28 animate-pulse rounded bg-muted" />
              <div className="h-3 w-40 animate-pulse rounded bg-muted" />
            </div>
          </div>
          <div className="h-10 w-full max-w-64 animate-pulse rounded-full bg-muted" />
        </div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-5xl sm:mt-10">
        <div className="aspect-video w-full animate-pulse rounded-2xl bg-muted sm:rounded-3xl" />
      </div>

      <div className="mx-auto mt-8 w-full max-w-3xl space-y-4 sm:mt-12">
        <div className="h-4 w-full animate-pulse rounded bg-muted" />
        <div className="h-4 w-11/12 animate-pulse rounded bg-muted" />
        <div className="h-4 w-full animate-pulse rounded bg-muted" />
        <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
