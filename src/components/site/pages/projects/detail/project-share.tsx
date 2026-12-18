import Link from "next/link";

import { LinkedinIcon, XSocialIcon } from "@/components/site/general/icons/icons-file";
import { CopyLinkButton } from "./copy-link-button";

const shareBtnClass =
  "inline-flex size-10 items-center justify-center rounded-full border border-burgundy-200 text-burgundy-700 transition-colors hover:bg-burgundy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700";

export function ProjectShare({ title, projectUrl }: { title: string; projectUrl: string }) {
  const url = encodeURIComponent(projectUrl);
  const text = encodeURIComponent(`${title} by Talha Tabish`);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-y border-burgundy-100 py-5">
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-neutral-900">Share</span>
        <a
          href={`https://twitter.com/intent/tweet?url=${url}&text=${text}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          className={shareBtnClass}
        >
          <XSocialIcon className="size-4" />
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className={shareBtnClass}
        >
          <LinkedinIcon className="size-4" />
        </a>
        <CopyLinkButton url={projectUrl} />
      </div>

      <Link href="/contact" className="text-sm font-semibold text-burgundy-700 underline-offset-4 hover:underline">
        Contact me about a project
      </Link>
    </div>
  );
}
