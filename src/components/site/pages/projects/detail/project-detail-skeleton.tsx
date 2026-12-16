const pulse = "animate-pulse motion-reduce:animate-none bg-burgundy-100";

export function ProjectDetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading project" className="flex flex-col gap-12 lg:gap-16">
      {/* Header */}
      <div className="flex flex-col gap-8">
        <div className={`h-4 w-64 rounded ${pulse}`} />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <div>
            <div className={`h-3 w-48 rounded ${pulse}`} />
            <div className={`mt-5 h-16 w-3/4 rounded ${pulse}`} />
            <div className={`mt-5 h-6 w-2/3 rounded ${pulse}`} />
            <div className={`mt-5 h-4 w-full max-w-xl rounded ${pulse}`} />
            <div className={`mt-2 h-4 w-4/5 max-w-xl rounded ${pulse}`} />
            <div className="mt-6 flex gap-2">
              <div className={`h-6 w-16 rounded-full ${pulse}`} />
              <div className={`h-6 w-20 rounded-full ${pulse}`} />
              <div className={`h-6 w-24 rounded-full ${pulse}`} />
            </div>
            <div className={`mt-8 h-10 w-44 rounded-full ${pulse}`} />
          </div>
          <div className="rounded-2xl border border-burgundy-100 bg-white/70 p-6">
            <div className={`h-7 w-36 rounded ${pulse}`} />
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`mt-5 h-4 w-full rounded ${pulse}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Cover */}
      <div className={`aspect-video w-full rounded-2xl ${pulse}`} />

      {/* Content + sidebar */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-4">
          <div className={`h-8 w-64 rounded ${pulse}`} />
          <div className={`h-4 w-full rounded ${pulse}`} />
          <div className={`h-4 w-full rounded ${pulse}`} />
          <div className={`h-4 w-3/4 rounded ${pulse}`} />
        </div>
        <div className="flex flex-col gap-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-40 rounded-2xl border border-burgundy-100 bg-white/70 p-6"
            >
              <div className={`h-6 w-28 rounded ${pulse}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}