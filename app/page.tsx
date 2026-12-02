import { HeroSection } from '@/components/HeroSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ContactSection } from '@/components/ContactSection';

export default function Home() {
  return (
      <main>
        <HeroSection />
        <PortfolioSection />
        <ProjectsSection />
        <ContactSection />
      </main>
  );
}