function Bar({ className }: { className: string }) {
  return <div className={`animate-pulse rounded bg-muted ${className}`} />;
}

export function BlogPostSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading article" className="w-full pt-2 sm:pt-4">
      <Bar className="h-4 w-56" />

      <div className="mx-auto mt-8 max-w-4xl sm:mt-10 lg:mt-12">
        <Bar className="h-6 w-16" />
        <Bar className="mt-5 h-10 w-full sm:h-12" />
        <Bar className="mt-3 h-10 w-3/4 sm:h-12" />
        <Bar className="mt-6 h-5 w-2/3" />
        <div className="mt-8 flex items-center gap-4">
          <div className="size-11 animate-pulse rounded-full bg-muted" />
          <Bar className="h-4 w-48" />
        </div>
      </div>

      <hr className="mt-8 border-border" />

      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_18.5rem] xl:gap-14">
        <div className="min-w-0">
          <div className="aspect-video w-full animate-pulse rounded-2xl bg-muted" />
          <div className="mt-10 space-y-4">
            <Bar className="h-4 w-full" />
            <Bar className="h-4 w-11/12" />
            <Bar className="h-4 w-full" />
            <Bar className="h-4 w-4/5" />
            <Bar className="mt-8 h-7 w-1/2" />
            <Bar className="h-4 w-full" />
            <Bar className="h-4 w-10/12" />
          </div>
        </div>

        <div className="hidden space-y-6 lg:block">
          <div className="h-64 animate-pulse rounded-2xl bg-muted" />
          <div className="h-80 animate-pulse rounded-2xl bg-muted" />
        </div>
      </div>
    </div>
  );
}