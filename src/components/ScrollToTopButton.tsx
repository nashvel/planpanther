import { useEffect, useState } from 'react';
import { ArrowUpIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';

export function ScrollToTopButton() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const distanceFromBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setVisible(window.scrollY > 400 && distanceFromBottom < 900);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleScrollTop = () => {
    const reduce =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  const label = lang === 'es' ? 'Volver arriba' : 'Back to top';

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={label}
      title={label}
      style={{
        position: 'fixed',
        right: '24px',
        bottom: '96px',
        zIndex: 50,
      }}
      className={`size-12 rounded-full bg-primary text-primary-foreground shadow-[0_12px_28px_-6px_rgba(0,113,182,0.45)] ring-1 ring-white/25 flex items-center justify-center hover:bg-primary/90 hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUpIcon className="relative z-10 size-5" aria-hidden="true" />
    </button>
  );
}
