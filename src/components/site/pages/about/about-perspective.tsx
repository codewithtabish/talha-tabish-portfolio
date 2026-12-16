import Image from "next/image";
import { CodeIcon, FeatherIcon, GrowthIcon, LightbulbIcon } from "./about-icons";

const INTERESTS = [
  {
    title: "Software Engineering",
    text: "Designing and developing modern software applications, digital platforms, and practical technical solutions.",
    Icon: CodeIcon,
  },
  {
    title: "Entrepreneurship",
    text: "Exploring business opportunities, building digital products, and understanding how ideas grow.",
    Icon: GrowthIcon,
  },
  {
    title: "Technology & Innovation",
    text: "Learning about emerging technologies, artificial intelligence, and the future.",
    Icon: LightbulbIcon,
  },
  {
    title: "Media & Communication",
    text: "Developing an interest in journalism, public communication, and content.",
    Icon: FeatherIcon,
  },
];

const EDUCATION = [
  { degree: "BS Information Technology", school: "University of Technology Nowshera." },
  { degree: "BS Commerce", school: "Abdul Wali Khan University Mardan." },
];

export function AboutPerspective() {
  return (
    <section className="grid gap-12 lg:grid-cols-2 lg:gap-0">
      <div className="lg:border-r lg:border-brand/30 lg:pr-12">
        <h2 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
          Different Interests. One Creative Mindset.
        </h2>

        <ul className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {INTERESTS.map(({ title, text, Icon }) => (
            <li key={title} className="flex items-start gap-4">
              <Icon className="mt-0.5 size-8 shrink-0 text-brand" />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:pl-12">
        <h2 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
          Learning That Shapes My Perspective
        </h2>

        <div className="mt-6 flex flex-col-reverse items-center gap-6 rounded-2xl bg-muted/60 p-5 sm:flex-row sm:justify-between sm:p-6">
          <ul className="w-full space-y-6">
            {EDUCATION.map(({ degree, school }) => (
              <li key={degree} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-brand ring-4 ring-brand-soft" />
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-foreground">{degree}</h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">{school}</p>
                </div>
              </li>
            ))}
          </ul>

          <Image
            src="/images/about/graduation-cap-books.webp"
            alt="Graduation cap resting on a stack of books"
            width={900}
            height={868}
            sizes="(min-width: 640px) 176px, 144px"
            className="h-auto w-36 shrink-0 sm:w-44"
          />
        </div>
      </div>
    </section>
  );
}