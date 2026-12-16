import type { ReactNode } from "react";

/** Shared by the real grid and the Suspense skeleton so the heading never shifts. */
export function SelectedWorkHeading({ children }: { children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h2 className="font-serif text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Selected <span className="text-burgundy-700">Work</span>
        </h2>
        <p className="mt-2 text-sm text-neutral-600 sm:text-base">
          Explore the products, platforms, and experiments I&apos;ve been
          building.
        </p>
      </div>
      {children}
    </div>
  );
}