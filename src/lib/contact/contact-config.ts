export const CONTACT_EMAIL = "contact@eneena.com";

// Confirm these handles. Edit the hrefs here and every page updates.
export const SOCIAL_LINKS = [
  {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/talhatabish",
  },
  {
    key: "github",
    label: "GitHub",
    href: "https://github.com/talhatabish",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/talhatabish",
  },
] as const;

export type SocialKey = (typeof SOCIAL_LINKS)[number]["key"];