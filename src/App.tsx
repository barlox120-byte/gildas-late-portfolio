import { lazy, Suspense, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { MethodSection } from './components/MethodSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TransformationSection } from './components/TransformationSection';
import type { ContactService, ProjectItem } from './data/portfolioData';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((mod) => ({
    default: mod.ProjectModal,
  }))
);

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [selectedService, setSelectedService] = useState<ContactService>(
    'Social Media Management'
  );

  const handleSelectService = (service: ContactService) => {
    setSelectedService(service);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0A0B0A] text-[#F4F5F3]">
      <Navbar />

      <main>
        <HeroSection />
        <MarqueeRibbon />
        <TransformationSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ProjectsSection onOpenProject={setActiveProject} />
        <MethodSection />
        <SkillsSection />
        <TestimonialsSection />
        <AboutSection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer />

      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
