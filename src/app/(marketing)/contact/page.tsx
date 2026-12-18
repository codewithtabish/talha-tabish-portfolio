import { ContactCta } from "@/components/site/pages/contact/contact-cta";
import { ContactExplore } from "@/components/site/pages/contact/contact-explore";
import { ContactForm } from "@/components/site/pages/contact/contact-form";
import { ContactHero } from "@/components/site/pages/contact/contact-hero";
import { ContactInfo } from "@/components/site/pages/contact/contact-info";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have an idea, a project, or a challenge worth solving? Get in touch with Talha Tabish and start a conversation.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Talha Tabish",
    description:
      "Let's build something meaningful together. Share your idea and start a conversation.",
    images: [{ url: "/images/contact/hero.png" }],
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col gap-16 lg:gap-24">
      <ContactHero />

      <section
        aria-label="Contact details and form"
        className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16"
      >
        <ContactInfo />
        <ContactForm />
      </section>

      <ContactExplore />
    </div>
  );
}