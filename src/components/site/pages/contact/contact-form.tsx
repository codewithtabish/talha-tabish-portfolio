
"use client";

import type { ReactNode } from "react";
import { PROJECT_TYPES } from "@/lib/contact/contact-form";

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand/30";

function ArrowUpRightIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function LockIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export function ContactForm() {
  return (
    <div
      id="contact-form"
      className="scroll-mt-24 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      {/* Heading */}
      <div>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Start a conversation
        </h2>

        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Share a little about what you have in mind.
        </p>
      </div>

      {/* Form UI */}
      <div className="mt-8 flex flex-col gap-5">
        {/* Full Name */}
        <Field id="contact-name" label="Full Name">
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
          />
        </Field>

        {/* Email */}
        <Field id="contact-email" label="Email Address">
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </Field>

        {/* Subject */}
        <Field id="contact-subject" label="Subject">
          <input
            id="contact-subject"
            type="text"
            placeholder="What would you like to discuss?"
            className={inputClass}
          />
        </Field>

        {/* Project Type */}
        <fieldset>
          <legend className="text-sm font-semibold text-foreground">
            Project Type
          </legend>

          <div className="mt-3 flex flex-wrap gap-2">
            {PROJECT_TYPES.map((type) => (
              <label key={type} className="cursor-pointer">
                <input
                  type="radio"
                  name="projectType"
                  value={type}
                  className="peer sr-only"
                />

                <span className="block rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground/80 transition-all hover:border-brand/40 peer-checked:border-brand peer-checked:bg-brand peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                  {type}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Message */}
        <Field id="contact-message" label="Your Message">
          <textarea
            id="contact-message"
            rows={5}
            placeholder="Tell me about your idea, goals, or the challenge you're trying to solve..."
            className={`${inputClass} resize-y`}
          />
        </Field>

        {/* Submit Button - UI Only */}
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Send Message
          <ArrowUpRightIcon />
        </button>

        {/* Privacy Note */}
        <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <LockIcon />
          Your information will only be used to respond to your inquiry.
        </p>
      </div>
    </div>
  );
}
