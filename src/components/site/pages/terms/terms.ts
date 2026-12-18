import type { LegalSection } from "./legal";

export const TERMS_LAST_UPDATED = "December 18, 2026";
export const TERMS_CONTACT_EMAIL = "contact@eneena.com";

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance-of-terms",
    title: "Acceptance of Terms",
    content:
      "By accessing and using this website, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use this website.",
  },
  {
    id: "about-this-website",
    title: "About This Website",
    content:
      "This website is the personal portfolio and professional platform of Talha Tabish, a software engineer, full-stack developer, and AI solutions developer, showcasing my work, projects, and expertise.",
  },
  {
    id: "use-of-website",
    title: "Use of Website",
    content:
      "You may use this website for lawful purposes only. You agree not to misuse, attempt to hack, or engage in any activity that may harm the website or its users.",
  },
  {
    id: "intellectual-property-rights",
    title: "Intellectual Property Rights",
    content:
      "All content on this website, including text, graphics, logos, and code, is the property of Talha Tabish unless otherwise stated. You may not copy, reproduce, or distribute content without prior written permission.",
  },
  {
    id: "services-and-project-engagements",
    title: "Services and Project Engagements",
    content:
      "Any services, projects, or freelance work offered through this website are subject to separate agreements or contracts. These Terms do not override such agreements.",
  },
  {
    id: "project-estimates-and-payments",
    title: "Project Estimates and Payments",
    content:
      "Project estimates, timelines, and payment terms will be shared before engagement. Payments for services are non-refundable once work has started, unless otherwise agreed.",
  },
  {
    id: "client-responsibilities",
    title: "Client Responsibilities",
    content:
      "You agree to provide accurate information, communicate clearly, and meet your obligations for any project or service you engage in.",
  },
  {
    id: "third-party-services-and-links",
    title: "Third-Party Services and Links",
    content:
      "This website may contain links to third-party websites or use third-party services (e.g. GitHub, Vercel, Stripe). I am not responsible for their content, policies, or practices.",
  },
  {
    id: "ai-powered-solutions-and-limitations",
    title: "AI-Powered Solutions and Limitations",
    content:
      "AI tools and solutions may have limitations, and results may not always be accurate or perfect. You agree to use them responsibly and understand their limitations.",
  },
  {
    id: "website-availability",
    title: "Website Availability",
    content:
      "I strive to keep this website available at all times, but I cannot guarantee uninterrupted access due to maintenance, updates, or unforeseen issues.",
  },
  {
    id: "disclaimer-of-warranties",
    title: "Disclaimer of Warranties",
    content:
      "This website and its content are provided “as is” without any warranties, express or implied.",
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    content:
      "I will not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website or my services.",
  },
  {
    id: "privacy-and-data-protection",
    title: "Privacy and Data Protection",
    content:
      "Your privacy is important. Please review my Privacy Policy to understand how your data is collected, used, and protected.",
  },
  {
    id: "changes-to-these-terms",
    title: "Changes to These Terms",
    content:
      "I may update these Terms & Conditions from time to time. Any changes will be posted on this page with a new effective date.",
  },
  {
    id: "governing-law",
    title: "Governing Law",
    content:
      "These terms shall be governed by and construed in accordance with the laws of Pakistan.",
  },
  {
    id: "contact-information",
    title: "Contact Information",
    content:
      "If you have any questions about these Terms & Conditions, please contact me at",
    link: { label: TERMS_CONTACT_EMAIL, href: `mailto:${TERMS_CONTACT_EMAIL}` },
  },
];
