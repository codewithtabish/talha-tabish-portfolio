import { ArrowUpRightIcon, GlobeIcon, LinkedinIcon, MailIcon, StackIcon, XSocialIcon } from "@/components/site/general/icons/icons-file";
import Link from "next/link";
import { CopyLinkButton } from "./copy-link-button";


type Props = {
  title: string;
  techStack: string[];
  liveUrl: string | null;
  projectUrl: string;
};

const cardClass =
  "rounded-2xl border border-burgundy-100 bg-white/70 p-6 shadow-sm";
const cardTitleClass =
  "border-b border-burgundy-100 pb-3 font-serif text-xl font-bold text-burgundy-800";
const linkRowClass =
  "flex items-center gap-2.5 text-sm font-medium text-burgundy-700 underline-offset-4 hover:underline";
const shareBtnClass =
  "inline-flex size-10 items-center justify-center rounded-full border border-burgundy-200 text-burgundy-700 transition-colors hover:bg-burgundy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700";

export function ProjectSidebar({ title, techStack, liveUrl, projectUrl }: Props) {
  const encodedUrl = encodeURIComponent(projectUrl);
  const encodedTitle = encodeURIComponent(`${title} by Talha Tabish`);

  return (
    <div className="flex flex-col gap-5">
      {techStack.length > 0 ? (
        <section className={cardClass} aria-labelledby="tech-stack-title">
          <h2 id="tech-stack-title" className={cardTitleClass}>
            Tech Stack
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {techStack.map((tech) => (
              <li
                key={tech}
                className="flex items-center gap-3 text-sm font-medium text-neutral-800"
              >
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-burgundy-700"
                />
                {tech}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className={cardClass} aria-labelledby="quick-links-title">
        <h2 id="quick-links-title" className={cardTitleClass}>
          Quick Links
        </h2>
        <ul className="mt-4 flex flex-col gap-3">
          {liveUrl ? (
            <li>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkRowClass}
              >
                <GlobeIcon className="size-4" />
                Live Website
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            </li>
          ) : null}
          <li>
            <Link href="/projects" className={linkRowClass}>
              <StackIcon className="size-4" />
              All Projects
              <ArrowUpRightIcon className="size-3.5" />
            </Link>
          </li>
          <li>
            <Link href="/contact" className={linkRowClass}>
              <MailIcon className="size-4" />
              Contact Me
              <ArrowUpRightIcon className="size-3.5" />
            </Link>
          </li>
        </ul>
      </section>

      <section className={cardClass} aria-labelledby="share-title">
        <h2 id="share-title" className={cardTitleClass}>
          Share
        </h2>
        <div className="mt-4 flex items-center gap-3">
          <a
            href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on X"
            className={shareBtnClass}
          >
            <XSocialIcon className="size-4" />
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
            className={shareBtnClass}
          >
            <LinkedinIcon className="size-4" />
          </a>
          <CopyLinkButton url={projectUrl} />
        </div>
      </section>
    </div>
  );
}