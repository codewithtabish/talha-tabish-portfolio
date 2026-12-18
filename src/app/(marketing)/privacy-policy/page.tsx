import { CheckedPrivacy } from "@/components/site/pages/privacy-policy/full-privacy-comp";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Talha Tabish collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return <CheckedPrivacy/>;
}
