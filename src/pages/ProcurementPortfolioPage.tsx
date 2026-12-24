import { useState } from 'react';
import { Header } from '@/components/Header';
import { OverviewSection, ContactSection } from '@/components/OverviewContactSections';
import { ExperienceSection } from '@/components/ExperienceSection';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { EducationSection } from '@/components/EducationSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { InnovationSection } from '@/components/InnovationSection';
import { CaseStudyModal } from '@/components/CaseStudyModal';
import { projects } from '@/data/portfolio';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';

function ProcurementContent() {
  const [activeCase, setActiveCase] = useState<string | null>(null);
  const activeProject = projects.find((project) => project.id === activeCase) ?? null;
  const { t } = useLanguage();

  return (
    <div className="bg-white font-sans text-navy-900 antialiased">
      <Header />
      <main>
        <OverviewSection />
        <ExperienceSection />
        <ProjectsSection onOpenCase={setActiveCase} />
        <InnovationSection />
        <CapabilitiesSection />
        <EducationSection />
        <ContactSection />
      </main>
      {activeProject && <CaseStudyModal project={activeProject} onClose={() => setActiveCase(null)} />}
      <footer className="bg-navy-950 py-8 text-center">
        <p className="text-xs text-navy-300">&copy; {new Date().getFullYear()} Aldiko Banjar Nahor. {t('All rights reserved.')}</p>
      </footer>
    </div>
  );
}

export function ProcurementPortfolioPage() {
  return (
    <LanguageProvider>
      <ProcurementContent />
    </LanguageProvider>
  );
}
