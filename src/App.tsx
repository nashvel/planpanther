import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TakeoffWorkspace } from './components/TakeoffWorkspace';
import { ServicesSection } from './components/ServicesSection';
import { DeliverablePreview } from './components/DeliverablePreview';
import { ProcessAndFinishes } from './components/ProcessAndFinishes';
import { CoverageAndPartner } from './components/CoverageAndPartner';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { BidRequestModal } from './components/BidRequestModal';

export default function App() {
  const [bidModalOpen, setBidModalOpen] = useState(false);
  const [bidModalMode, setBidModalMode] = useState<'project' | 'sourcing'>('project');

  const handleOpenBidModal = (defaultMode: 'project' | 'sourcing' = 'project') => {
    setBidModalMode(defaultMode);
    setBidModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-[var(--shadow-elevated)] focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Skip to main content
      </a>
      <Navbar onOpenBidModal={handleOpenBidModal} />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero onOpenBidModal={handleOpenBidModal} />
        <TakeoffWorkspace onOpenBidModal={handleOpenBidModal} />
        <ServicesSection />
        <DeliverablePreview />
        <ProcessAndFinishes />
        <CoverageAndPartner onOpenBidModal={handleOpenBidModal} />
      </main>
      <FinalCtaFooter onOpenBidModal={handleOpenBidModal} />
      <BidRequestModal
        isOpen={bidModalOpen}
        initialMode={bidModalMode}
        onClose={() => setBidModalOpen(false)}
      />
    </div>
  );
}
