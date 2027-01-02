import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface SectionEntry {
  id: string;
  index: string;
  en: string;
  es: string;
}

const LANDING_SECTIONS: SectionEntry[] = [
  { id: 'what-is-planpanther', index: '01', en: 'What is Plan Panther?', es: '¿Qué es Plan Panther?' },
  { id: 'why-california-coatings', index: '02', en: 'Why Plan Panther?', es: '¿Por qué Plan Panther?' },
  { id: 'marketplace-difference', index: '03', en: 'Marketplace difference', es: 'Diferencia' },
  { id: 'deliverables', index: '04', en: 'What you unlock', es: 'Lo que desbloqueas' },
  { id: 'how-it-works', index: '05', en: 'How it works', es: 'Cómo funciona' },
  { id: 'services', index: '06', en: 'Services & scope', es: 'Servicios' },
  { id: 'service-area', index: '07', en: 'CA coverage', es: 'Cobertura CA' },
  { id: 'faq', index: '08', en: 'FAQ', es: 'Dudas' },
  { id: 'testimonials', index: '09', en: 'Feedback', es: 'Opiniones' },
  { id: 'start', index: '10', en: 'Saved search', es: 'Alertas' },
];

export function LandingSectionRail() {
  const { lang } = useLanguage();
  const isEs = lang === 'es';
  const [activeId, setActiveId] = useState<string>('what-is-planpanther');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      setVisible(scrollY > 420);

      const triggerY = window.innerHeight * 0.36;
      let current = LANDING_SECTIONS[0].id;
      for (const sec of LANDING_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label={isEs ? 'Navegación de secciones' : 'Page sections'}
      className={`group/rail hidden min-[1440px]:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end transition-opacity duration-200 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex flex-col items-end gap-1 rounded-2xl border border-transparent p-1.5 transition-all duration-200 group-hover/rail:border-border group-hover/rail:bg-card/92 group-hover/rail:shadow-lg group-hover/rail:backdrop-blur-md group-focus-within/rail:border-border group-focus-within/rail:bg-card/92 group-focus-within/rail:shadow-lg group-focus-within/rail:backdrop-blur-md">
        {LANDING_SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => handleJump(sec.id)}
              aria-current={isActive ? 'true' : undefined}
              className={`flex h-7 items-center justify-end gap-2 rounded-lg px-2 text-right transition-colors cursor-pointer ${
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="max-w-0 overflow-hidden whitespace-nowrap text-[11.5px] opacity-0 transition-all duration-200 group-hover/rail:max-w-[156px] group-hover/rail:opacity-100 group-focus-within/rail:max-w-[156px] group-focus-within/rail:opacity-100">
                {isEs ? sec.es : sec.en}
              </span>
              <span
                aria-hidden="true"
                className={`block h-[2px] rounded-xs transition-all duration-200 ${
                  isActive
                    ? 'w-5 bg-primary'
                    : 'w-2.5 bg-foreground/25 group-hover/rail:w-3 group-hover/rail:bg-foreground/45'
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
