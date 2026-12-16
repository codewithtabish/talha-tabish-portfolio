const TECH = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "React Native",
  "AI Integration",
  "Software Architecture",
] as const;

export function TechStrip() {
  return (
    <section aria-labelledby="tech-strip-title" className="text-center">
      <h2
        id="tech-strip-title"
        className="font-serif text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl"
      >
        Built With Curiosity.{" "}
        <span className="text-burgundy-700">Powered By Craft.</span>
      </h2>
      <p className="mx-auto mt-2 max-w-2xl text-sm text-neutral-600">
        Every project represents an opportunity to explore new technologies,
        solve practical problems, and turn ideas into thoughtful digital
        experiences.
      </p>
      <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
        {TECH.map((name) => (
          <li
            key={name}
            className="flex items-center gap-2 rounded-full border border-burgundy-100 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 shadow-sm"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-burgundy-700" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}