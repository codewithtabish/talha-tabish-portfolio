
import { LegalContactCard } from "./legal-contact-card";
import { LegalPage } from "./legal-page";
import { TERMS_CONTACT_EMAIL, TERMS_LAST_UPDATED, TERMS_SECTIONS } from "./terms";

export function TermsAndConditions() {
  return (
    <LegalPage
      badge="Legal / Terms of Use"
      title="Terms &"
      accent="Conditions"
      description="Please review these terms carefully before using this website or engaging with any of my services."
      lastUpdated={TERMS_LAST_UPDATED}
      sections={TERMS_SECTIONS}
      footer={
        <LegalContactCard
          title="Questions About These Terms?"
          description="If you have any questions or concerns about these Terms & Conditions, feel free to reach out."
          email={TERMS_CONTACT_EMAIL}
        />
      }
    />
  );
}
