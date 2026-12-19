import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProcessAndFinishes } from './components/ProcessAndFinishes';
import { DeliverablePreview } from './components/DeliverablePreview';
import { CoverageAndPartner } from './components/CoverageAndPartner';
import { FinalCtaFooter } from './components/FinalCtaFooter';

export default function App() {
  const [requestMode, setRequestMode] = useState<'sourcing' | 'project'>('sourcing');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      {/* 1. Sticky Header */}
      <Navbar onSelectProjectMode={setRequestMode} />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* 2. Hero + Embedded TakeoffPlan & 3. Problem Statement ("The bottleneck") */}
        <Hero onSelectProjectMode={setRequestMode} />

        {/* 4. Services (card background): 6-tile grid + finishes chips */}
        <ServicesSection />

        {/* 5. How it works: spokesperson Pose 2 + 4 numbered steps */}
        <ProcessAndFinishes onSelectProjectMode={setRequestMode} />

        {/* 6. Deliverables (ink): 3 cards + blue overflow-partner band */}
        <DeliverablePreview onSelectProjectMode={setRequestMode} />

        {/* 7. Service area: hub chips + radius diagram & 8. FAQ (card background) */}
        <CoverageAndPartner />
      </main>

      {/* 9. Start a project (ink): phone block + quote form sheet & 10. Footer (ink) */}
      <FinalCtaFooter requestMode={requestMode} />
    </div>
  );
}
