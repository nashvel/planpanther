import { useEffect, useState } from 'react';
import { ArrowUpIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';

export function ScrollToTopButton() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const next = window.scrollY >= maxScroll * 0.42;
      setVisible((prev) => (prev === next ? prev : next));
    };

    const onScrollOrResize = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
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
