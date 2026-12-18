import { ExpertiseAreas } from "@/components/site/pages/experties/expertise-areas";
import { ExpertiseCta, ExpertisePrinciples, ExpertiseProcess, ExpertiseStack } from "@/components/site/pages/experties/expertise-details";
import { ExpertiseHero } from "@/components/site/pages/experties/expertise-hero";
import { EngineeringSections } from "@/components/site/pages/home/engineering-sections";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expertise",
  description: "Full-stack, mobile, AI, backend, cloud and integration work by Talha Tabish.",
};

export default function ExpertisePage() {
  return (
    <main className="flex w-full flex-col gap-20 pb-16 sm:gap-24 lg:gap-28">
      <ExpertiseHero />
      <ExpertiseAreas />
      <ExpertiseProcess />
      {/* <ExpertiseStack /> */}
      {/* <ExpertisePrinciples /> */}
       <EngineeringSections />  
      <ExpertiseCta />
      
    </main>
  );
}
