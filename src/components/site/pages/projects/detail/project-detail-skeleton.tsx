const pulse = "animate-pulse motion-reduce:animate-none bg-burgundy-100";

export function ProjectDetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading project" className="flex flex-col gap-12 lg:gap-16">
      <div className="mx-auto flex w-full max-w-3xl flex-col">
        <div className={`h-4 w-32 rounded ${pulse}`} />
        <div className={`mt-8 h-4 w-28 rounded ${pulse}`} />
        <div className={`mt-4 h-14 w-3/4 rounded ${pulse}`} />
        <div className={`mt-5 h-6 w-2/3 rounded ${pulse}`} />
        <div className={`mt-5 h-4 w-full rounded ${pulse}`} />
        <div className={`mt-2 h-4 w-4/5 rounded ${pulse}`} />
        <div className={`mt-8 h-20 w-full rounded ${pulse}`} />
      </div>

      <div className={`mx-auto aspect-video w-full max-w-5xl rounded-2xl ${pulse}`} />

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <div className={`h-8 w-64 rounded ${pulse}`} />
        <div className={`h-4 w-full rounded ${pulse}`} />
        <div className={`h-4 w-full rounded ${pulse}`} />
        <div className={`h-4 w-3/4 rounded ${pulse}`} />
      </div>
    </div>
  );
}
