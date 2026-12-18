import Image from "next/image";
import { Heading } from "./heading";
import { AREAS, IMG } from "@/data/data";

export function ExpertiseAreas() {
  return (
    <section aria-labelledby="areas-title" className="w-full">
      <Heading id="areas-title" title="Beyond Code. Into Complete Solutions."
        text="My expertise spans the whole product journey, from understanding a problem and designing the architecture to building, integrating and delivering." />
      <ul className="mt-10 grid gap-5 lg:grid-cols-2">
        {AREAS.map((area) => (
          <li key={area.title} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm sm:flex-row">
            <div className="relative min-h-48 shrink-0 sm:w-[42%]">
              <Image src={`${IMG}/${area.file}.webp`} alt="" fill
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1 p-5">
              <h3 className="text-lg font-bold leading-snug text-foreground">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {area.tags.map((tag) => (
                  <li key={tag} className="rounded-md border border-border px-2 py-1 text-[0.7rem] font-medium text-foreground">{tag}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
