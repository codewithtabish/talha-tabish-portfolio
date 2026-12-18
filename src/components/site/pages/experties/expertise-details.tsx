import Link from "next/link";
import { Heading } from "./heading";
import { STACK, STEPS } from "@/data/data";

const PRINCIPLES = [
  { title: "Product-First Thinking", text: "Every technical decision starts with the problem and the people using the product.",
    path: "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2Z" },
  { title: "Complete Ownership", text: "From architecture and interfaces to backend integration and deployment.",
    path: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3.5 9 2.5 2.5 4.5-5" },
  { title: "Scalable Foundations", text: "Structured systems that can evolve as requirements and product needs grow.",
    path: "M4 20V10m6 10V4m6 16v-7m4 7H2" },
  { title: "Attention to Detail", text: "Thoughtful interfaces, maintainable code and reliable integrations.",
    path: "M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" },
];

export function ExpertiseProcess() {
  return (
    <section aria-labelledby="process-title" className="w-full">
      <Heading id="process-title" title="From the First Idea to the Final Experience."
        text="Successful digital products need more than implementation. Every stage matters." />
      <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(([title, text], i) => (
          <li key={title} className="text-center">
            <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-primary-foreground">
              0{i + 1}
            </span>
            <h3 className="mt-3 text-sm font-bold uppercase tracking-wider text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ExpertiseStack() {
  return (
    <section aria-labelledby="stack-title" className="w-full">
      <Heading id="stack-title" title="The Technologies Behind My Work."
        text="A diverse engineering toolkit for designing and building complete digital products." />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {STACK.map(([group, items]) => (
          <li key={group} className="rounded-xl border border-border bg-card p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand">{group}</h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ExpertisePrinciples() {
  return (
    <section aria-labelledby="principles-title" className="w-full">
      <Heading id="principles-title" title="Thinking Beyond Implementation." text="The principles that guide how I build." />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map((p) => (
          <li key={p.title} className="rounded-xl border border-border bg-card p-5 text-center">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" className="mx-auto size-7 text-brand">
              <path d={p.path} />
            </svg>
            <h3 className="mt-3 text-sm font-bold uppercase tracking-wide text-foreground">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ExpertiseCta() {
  return (
    <section aria-labelledby="cta-title" className="w-full">
      <Heading id="cta-title" title="Turning Technical Expertise Into Real Products."
        text="See how these skills come together in the things I have built." />
      <div className="mt-6 flex justify-center">
        <Link href="/projects" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          Explore My Work
        </Link>
      </div>
    </section>
  );
}
