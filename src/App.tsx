/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ActionLinesSection} from './components/ActionLinesSection';
import {CollaborationSection} from './components/CollaborationSection';
import {ContactSection} from './components/ContactSection';
import {CtaBannerSection} from './components/CtaBannerSection';
import {EventsSection} from './components/EventsSection';
import {FaqSection} from './components/FaqSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {ImpactCounterSection} from './components/ImpactCounterSection';
import {Navbar} from './components/Navbar';
import {PortfolioSection} from './components/PortfolioSection';
import type {InstitutionType, ProjectCategory} from './data/ecoceanData';

export default function App() {
  const [activeProjectFilter, setActiveProjectFilter] = useState<ProjectCategory>('Todos');
  const [selectedInstitution, setSelectedInstitution] =
    useState<InstitutionType>('Colegio / Jardín');
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleRequestWorkshop = () => {
    setSelectedInstitution('Colegio / Jardín');
    setPrefilledSubject('Solicitud de taller o alianza territorial');
    scrollToSection('contacto');
  };

  const handleSelectProjectFilter = (category: Exclude<ProjectCategory, 'Todos'>) => {
    setActiveProjectFilter(category);
    scrollToSection('proyectos');
  };

  const handleRequestWithContext = (
    subject: string,
    institution: InstitutionType = 'Colegio / Jardín'
  ) => {
    setSelectedInstitution(institution);
    setPrefilledSubject(subject);
    scrollToSection('contacto');
  };

  const handleSelectInstitutionFromCollaboration = (institution: InstitutionType) => {
    setSelectedInstitution(institution);
    setPrefilledSubject('');
    scrollToSection('contacto');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#00140c]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#00140c] focus:text-white focus:text-sm focus:font-semibold focus:rounded-full focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      <Navbar onRequestWorkshop={handleRequestWorkshop} />

      <main id="contenido-principal" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection onRequestWorkshop={handleRequestWorkshop} />

        <AboutSection onRequestWorkshop={handleRequestWorkshop} />

        <ActionLinesSection
          onSelectProjectFilter={handleSelectProjectFilter}
          onRequestProgram={(programTitle) => handleRequestWithContext(programTitle)}
        />

        <PortfolioSection
          activeFilter={activeProjectFilter}
          onFilterChange={setActiveProjectFilter}
          onRequestSimilar={(projectTitle) =>
            handleRequestWithContext(`Iniciativa similar a: ${projectTitle}`)
          }
        />

        <CtaBannerSection onRequestWorkshop={handleRequestWorkshop} />

        <ImpactCounterSection />

        <CollaborationSection
          onSelectInstitution={handleSelectInstitutionFromCollaboration}
        />

        <FaqSection onRequestWorkshop={handleRequestWorkshop} />

        <EventsSection
          onInquireEvent={(eventTitle, institutionContext) =>
            handleRequestWithContext(eventTitle, institutionContext)
          }
        />

        <ContactSection
          selectedInstitution={selectedInstitution}
          onInstitutionChange={setSelectedInstitution}
          prefilledSubject={prefilledSubject}
        />
      </main>

      <Footer />
    </div>
  );
}
