import AboutSection from "@/components/about-section"
import ProjectsSection from "@/components/projects-section"
import ServicesSection from "@/components/services-section"
import SkillsSection from "@/components/skills-section"

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <AboutSection />
      <ProjectsSection />
      <ServicesSection />
      <SkillsSection />
    </main>
  )
}
