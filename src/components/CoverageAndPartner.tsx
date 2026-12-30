import { useState } from 'react';
import { PlusIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';

export function CoverageAndPartner() {
  const { data } = useLanguage();
  const { faqSection } = data;
  const faqItems = faqSection.items;
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-card py-16 lg:py-24 border-b border-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-10 lg:gap-12 items-start">
          <AnimatedContent
            distance={48}
            duration={0.75}
            stagger={0.07}
            threshold={0.12}
            className="col-span-12 lg:col-span-5"
          >
            <span className="eyebrow text-primary block mb-2">{faqSection.eyebrow}</span>
            <h2
              id="faq-heading"
              className="display text-4xl sm:text-5xl md:text-[52px] text-foreground mb-4"
            >
              <RisingInk text={faqSection.headline} maxLift={10} radius={130} />
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {faqSection.description}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-4">
              {faqSection.coverageNote}
            </p>
          </AnimatedContent>

          <AnimatedContent
            distance={55}
            duration={0.8}
            delay={0.08}
            threshold={0.12}
            className="col-span-12 lg:col-span-7 min-h-[360px] sm:min-h-[340px] lg:min-h-[320px]"
          >
            <div className="border-t border-b border-border divide-y divide-border">
              {faqItems.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="py-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left flex items-center justify-between gap-4 text-xl font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <PlusIcon
                        className={`size-5 text-primary shrink-0 transition-transform duration-150 motion-reduce:transition-none ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pt-4 pr-8 text-base text-muted-foreground leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
