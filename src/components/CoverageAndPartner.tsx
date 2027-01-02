import { useState } from 'react';
import { PlusIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import { SectionTitle } from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';

interface CoverageAndPartnerProps {
  onBrowseAllFaqs?: () => void;
}

export function CoverageAndPartner({ onBrowseAllFaqs }: CoverageAndPartnerProps) {
  const { lang, data } = useLanguage();
  const isEs = lang === 'es';
  const { faqSection } = data;
  const faqItems = faqSection.items.slice(0, 3);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-background py-20 lg:py-28 border-b border-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[740px] px-5 sm:px-8">
        <AnimatedContent
          distance={32}
          duration={0.7}
          threshold={0.12}
        >
          <div className="text-center mb-10">
            <SectionTitle
              index="07"
              sectionId="faq"
              headingId="faq-heading"
              align="center"
              label={isEs ? 'Preguntas frecuentes' : 'Common questions'}
            />
          </div>

          <div className="divide-y divide-border border-b border-border">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="min-h-[68px] w-full py-5 text-left flex items-center justify-between gap-6 text-[16px] sm:text-[17px] font-normal text-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <PlusIcon
                      className={`size-[18px] shrink-0 text-foreground/75 transition-transform duration-150 ${
                        isOpen ? 'rotate-45 text-primary' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-[15px] leading-relaxed text-muted-foreground">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {onBrowseAllFaqs && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={onBrowseAllFaqs}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-foreground/45 bg-transparent px-5 text-[14px] font-medium text-foreground hover:border-foreground hover:bg-foreground/[0.04] transition-colors cursor-pointer"
              >
                {isEs ? 'Ver todas las preguntas' : 'Browse all FAQs'}
              </button>
            </div>
          )}
        </AnimatedContent>
      </div>
    </section>
  );
}
