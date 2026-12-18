export type PolicySection = {
  id: string;
  title: string;
  content: string;
  link?: { label: string; href: string };
};

export const PRIVACY_LAST_UPDATED = "December 18, 2026";

export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content:
      "We may collect personal information that you voluntarily provide, such as your name, email address, and any details you share with us through contact forms, project inquiries, or newsletter subscriptions. We also collect non-personal information like browser type, device information, and usage data via cookies and analytics tools.",
  },
  {
    id: "how-we-use-your-information",
    title: "How We Use Your Information",
    content:
      "We use your information to: respond to your inquiries, improve our website and services, send you relevant updates, and analyze usage patterns to enhance your experience.",
  },
  {
    id: "cookies-and-analytics",
    title: "Cookies and Analytics",
    content:
      "We use cookies and similar technologies to understand how you use our site, personalize content, and improve our services. You can manage cookie preferences in your browser settings at any time.",
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    content:
      "Our website may include links to or integrate with third-party services such as GitHub, Google Analytics, or other tools. These services may collect information according to their own privacy policies, which we do not control.",
  },
  {
    id: "data-security",
    title: "Data Security",
    content:
      "We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, loss, misuse, or alteration.",
  },
  {
    id: "data-retention",
    title: "Data Retention",
    content:
      "We retain your information only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.",
  },
  {
    id: "your-privacy-rights",
    title: "Your Privacy Rights",
    content:
      "You have the right to access, correct, or delete your personal information, and to object to or restrict certain types of processing. To exercise these rights, please contact us.",
  },
  {
    id: "external-links",
    title: "External Links",
    content:
      "Our website may contain links to external websites. We are not responsible for the privacy practices or content of these third-party sites.",
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    content:
      "Our services are not intended for children under 13. We do not knowingly collect personal information from children under 13 years of age.",
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to This Policy",
    content:
      "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date.",
  },
  {
    id: "contact-information",
    title: "Contact Information",
    content:
      "If you have any questions, concerns, or requests regarding this Privacy Policy, please feel free to contact us at:",
    link: { label: "contact@talhatabish.com", href: "mailto:contact@talhatabish.com" },
  },
];
