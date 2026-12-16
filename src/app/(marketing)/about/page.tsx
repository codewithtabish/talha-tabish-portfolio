import type { Metadata } from "next";
import { AboutBeliefs } from "@/components/site/pages/about/about-beliefs";
import { AboutHero } from "@/components/site/pages/about/about-hero";
import { AboutPerspective } from "@/components/site/pages/about/about-perspective";
import { AboutProjects } from "@/components/site/pages/about/about-projects";
import { AboutStory } from "@/components/site/pages/about/about-story";
import { AboutToolkit } from "@/components/site/pages/about/about-toolkit";
import { AboutCta } from "@/components/site/pages/about/about-cta";
import { EngineeringSections } from "@/components/site/pages/home/engineering-sections";

export const metadata: Metadata = {
  title: "About",
  description:
    "Talha Tabish is a software engineer, technology enthusiast, and digital product creator building web, mobile, and AI-powered products.",
  openGraph: {
    type: "profile",
    title: "About Talha Tabish",
    description:
      "Software engineer, technology enthusiast, and digital product creator turning ideas into meaningful digital experiences.",
  },
};

export default function AboutPage() {
  return (
    <main className="flex w-full min-w-0 flex-col gap-16 overflow-x-clip pb-12 sm:gap-20 sm:pb-16 lg:gap-24 lg:pb-24">
      <AboutHero />
      <AboutStory />
      <AboutPerspective />
      <AboutProjects />
      <EngineeringSections/>
      {/* <AboutToolkit /> */}
      <AboutBeliefs />
    </main>
  );
}