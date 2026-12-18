import { TermsAndConditions } from "@/components/site/pages/terms/terms-and-conditions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of use for Talha Tabish's website and software engineering services.",
};

export default function TermsAndConditionsPage() {
  return <TermsAndConditions />;
}
