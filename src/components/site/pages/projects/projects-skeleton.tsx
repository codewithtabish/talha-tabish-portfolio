import { SelectedWorkHeading } from "./selected-work-heading";

const pulse = "animate-pulse motion-reduce:animate-none bg-burgundy-100";

function CardSkeleton({ flipped }: { flipped: boolean }) {
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5">
      <div
        className={`rounded-2xl border border-burgundy-100 bg-white/70 p-6 sm:p-8 ${
          flipped ? "lg:order-2" : ""
        }`}
      >
        <div className={`h-3 w-40 rounded ${pulse}`} />
        <div className={`mt-4 h-9 w-56 rounded ${pulse}`} />
        <div className={`mt-4 h-3 w-full rounded ${pulse}`} />
        <div className={`mt-2 h-3 w-4/5 rounded ${pulse}`} />
        <div className="mt-5 flex gap-2">
          <div className={`h-7 w-16 rounded-full ${pulse}`} />
          <div className={`h-7 w-20 rounded-full ${pulse}`} />
          <div className={`h-7 w-24 rounded-full ${pulse}`} />
        </div>
        <div className={`mt-6 h-10 w-40 rounded-full ${pulse}`} />
      </div>
      <div
        className={`aspect-16/10 rounded-2xl lg:aspect-auto lg:min-h-72 ${pulse} ${
          flipped ? "lg:order-1" : ""
        }`}
      />
    </div>
  );
}

export function ProjectsSectionSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading projects">
      <SelectedWorkHeading>
        <div className="flex flex-wrap gap-2" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`h-9 w-28 rounded-full ${pulse}`} />
          ))}
        </div>
      </SelectedWorkHeading>
      <div className="mt-8 flex flex-col gap-4 lg:gap-5">
        <CardSkeleton flipped={false} />
        <CardSkeleton flipped />
      </div>
    </section>
  );
}