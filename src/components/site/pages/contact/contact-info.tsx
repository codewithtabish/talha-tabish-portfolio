import type { ComponentType, ReactNode } from "react";

import {
  CONTACT_EMAIL,
  SOCIAL_LINKS,
  type SocialKey,
} from "@/lib/contact/contact-config";
import { ChatBubbleIcon, GithubIcon, HelpCircleIcon, InstagramIcon, LinkedinIcon, MailIcon } from "./contact-icons";

type IconType = ComponentType<{ className?: string }>;

const SOCIAL_ICONS: Record<SocialKey, IconType> = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  instagram: InstagramIcon,
};

function InfoRow({
  Icon,
  label,
  children,
  isLast = false,
}: {
  Icon: IconType;
  label: string;
  children: ReactNode;
  isLast?: boolean;
}) {
  return (
    <li
      className={`flex items-start gap-4 py-5 ${
        isLast ? "" : "border-b border-border"
      }`}
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
          {label}
        </p>
        <div className="mt-1 text-sm leading-relaxed text-foreground/80 sm:text-base">
          {children}
        </div>
      </div>
    </li>
  );
}

export function ContactInfo() {
  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
        Let&apos;s Connect
      </span>

      <h2 className="mt-5 text-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl">
        Tell me what you&apos;re <span className="text-brand">thinking.</span>
      </h2>

      <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/80">
        Whether you&apos;re planning a new digital product, need a development
        partner, or simply want to exchange ideas, feel free to reach out.
      </p>

      <ul className="mt-8 max-w-md">
        <InfoRow Icon={MailIcon} label="Email">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-foreground underline-offset-4 hover:text-brand hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </InfoRow>

        <InfoRow Icon={ChatBubbleIcon} label="Project Discussions">
          Web applications, mobile products, AI-powered experiences, and
          digital platforms.
        </InfoRow>

        <InfoRow Icon={HelpCircleIcon} label="General Inquiries" isLast>
          Questions, ideas, and professional conversations are always welcome.
        </InfoRow>
      </ul>

      <div className="mt-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
          Find me online
        </p>
        <ul className="mt-4 flex items-center gap-3">
          {SOCIAL_LINKS.map(({ key, label, href }) => {
            const Icon = SOCIAL_ICONS[key];
            return (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors hover:bg-brand hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}