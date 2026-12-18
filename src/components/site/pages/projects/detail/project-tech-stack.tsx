export function ProjectTechStack({ techStack }: { techStack: string[] }) {
  if (techStack.length === 0) return null;

  return (
    <section aria-labelledby="tech-stack-title" className="border-t border-burgundy-100 pt-8">
      <h2 id="tech-stack-title" className="font-serif text-xl font-bold text-burgundy-800">
        Built with
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {techStack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-burgundy-100 bg-burgundy-50 px-4 py-1.5 text-sm font-medium text-burgundy-800"
          >
            {tech}
          </li>
        ))}
      </ul>
    </section>
  );
}
