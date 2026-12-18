import { IMG } from "@/data/data";
import Image from "next/image";

export function ExpertiseHero() {
  return (
    <section aria-labelledby="expertise-title" className="grid w-full items-center gap-10 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-brand">What I do · My expertise</p>
        <h1 id="expertise-title" className="mt-4 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
          Engineering Ideas Into <span className="text-brand">Powerful Digital Experiences.</span>
        </h1>
        <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
          I design, develop and integrate modern <strong className="text-foreground">digital products</strong>, combining
          full-stack engineering, mobile development, AI and cloud technologies to turn complex ideas into practical solutions.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <span aria-hidden="true" className="h-5 w-0.5 bg-brand" />
          <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-foreground">
            From concept &amp; architecture to development &amp; deployment.
          </p>
        </div>
      </div>
      <Image src={`${IMG}/hero.webp`} alt="Layered digital architecture illustration" width={1200} height={900}
        priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
    </section>
  );
}
