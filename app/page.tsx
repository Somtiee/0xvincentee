import { AboutSection } from "@/components/about-section";
import { FeaturedBuilds } from "@/components/featured-builds";
import { ProjectsGrid } from "@/components/projects-grid";
import { SkillsSection } from "@/components/skills-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 pb-20">
      <Hero />
      <AboutSection />
      <FeaturedBuilds />
      <ProjectsGrid />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
