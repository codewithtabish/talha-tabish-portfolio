"use client";

import { CheckIcon, LinkIcon } from "@/components/site/general/icons/icons-file";
import { useEffect, useRef, useState } from "react";

export function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; fail silently.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy project link"
        className="inline-flex size-10 items-center justify-center rounded-full border border-burgundy-200 text-burgundy-700 transition-colors hover:bg-burgundy-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700"
      >
        {copied ? <CheckIcon className="size-4" /> : <LinkIcon className="size-4" />}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </>
  );
}