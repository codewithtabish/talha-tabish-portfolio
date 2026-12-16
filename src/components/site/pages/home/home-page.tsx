import { BlogSection } from "./blog-section";
import { EngineeringSections } from "./engineering-sections";
import { HeroSection } from "./hero-section";
import { ProjectSection } from "./project-section";
import { ServicesSection } from "./services-section";

export function HomePage() {
  return (
    <main className="flex w-full flex-col gap-24 pb-12 sm:gap-32 sm:pb-16 lg:gap-40 lg:pb-20">
      <HeroSection className="pb-0 sm:pb-0" />
      <ServicesSection />
      <ProjectSection />
      <EngineeringSections />
      <BlogSection />
    </main>
  );
}

export default HomePage;