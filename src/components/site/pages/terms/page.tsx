import type { Metadata } from "next";
import { TermsAndConditions } from "./terms-and-conditions";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of use for Talha Tabish's website and software engineering services.",
};

export default function TermsAndConditionsPage() {
  return <TermsAndConditions />;
}
