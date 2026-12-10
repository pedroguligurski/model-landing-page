import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ManifestoSection } from './components/ManifestoSection';
import { PropertyShowcase } from './components/PropertyShowcase';
import { ServicesSection } from './components/ServicesSection';
import { DifferentiatorsSection } from './components/DifferentiatorsSection';
import { ProcessSection } from './components/ProcessSection';
import { LocalPresenceSection } from './components/LocalPresenceSection';
import { FaqSection } from './components/FaqSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import {
  PROPERTY_PROFILE_OPTIONS,
  type ConsultationGoal,
} from './data/content';

export function App() {
  const [selectedGoal, setSelectedGoal] =
    useState<ConsultationGoal>('Comprar imóvel');
  const [selectedProfile, setSelectedProfile] = useState<string>(
    PROPERTY_PROFILE_OPTIONS[0],
  );

  const scrollToConsultation = () => {
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProfile = (profileLabel: string) => {
    setSelectedGoal('Comprar imóvel');
    setSelectedProfile(profileLabel);
    scrollToConsultation();
  };

  const handleSelectService = (goal: ConsultationGoal) => {
    setSelectedGoal(goal);
    scrollToConsultation();
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1B1F1D]">
      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-[#B68A52] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0C1814]"
      >
        Ir para o conteúdo principal
      </a>

      <Header onRequestConsultation={scrollToConsultation} />

      <main id="conteudo-principal">
        <Hero onPrimaryCta={scrollToConsultation} />
        <ManifestoSection />
        <PropertyShowcase onSelectProfile={handleSelectProfile} />
        <ServicesSection onSelectService={handleSelectService} />
        <DifferentiatorsSection />
        <ProcessSection />
        <LocalPresenceSection onScheduleLocalVisit={scrollToConsultation} />
        <FaqSection />
        <ConsultationSection
          selectedGoal={selectedGoal}
          selectedProfile={selectedProfile}
          onGoalChange={setSelectedGoal}
          onProfileChange={setSelectedProfile}
        />
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default App;
