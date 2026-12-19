import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface BlurHighlightProps {
  text: string;
  highlights: string[];
  tone?: 'light' | 'dark';
  trigger?: 'scroll' | 'mount';
  delay?: number;
  className?: string;
}

interface TextSegment {
  text: string;
  highlighted: boolean;
}

function splitByHighlights(text: string, highlights: string[]): TextSegment[] {
  const valid = highlights.filter((h) => h.trim().length > 0);
  if (!valid.length) return [{ text, highlighted: false }];

  const escaped = valid
    .slice()
    .sort((a, b) => b.length - a.length)
    .map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex).filter(Boolean);

  return parts.map((part) => ({
    text: part,
    highlighted: valid.some((h) => h.toLowerCase() === part.toLowerCase()),
  }));
}

export function BlurHighlight({
  text,
  highlights,
  tone = 'light',
  trigger = 'scroll',
  delay = 0,
  className = '',
}: BlurHighlightProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const segments = useMemo(() => splitByHighlights(text, highlights), [text, highlights]);

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const reduce =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const tokens = el.querySelectorAll<HTMLElement>('[data-bh-token]');
    const marks = el.querySelectorAll<HTMLElement>('[data-bh-mark]');

    if (reduce) {
      gsap.set(tokens, { opacity: 1, filter: 'blur(0px)', y: 0 });
      gsap.set(marks, { scaleX: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });

      tl.fromTo(
        tokens,
        {
          opacity: 0.15,
          filter: 'blur(8px)',
          y: 8,
        },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.025,
          clearProps: 'filter,transform',
        },
        delay
      );

      if (marks.length) {
        tl.fromTo(
          marks,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.45,
            ease: 'power2.out',
            stagger: 0.12,
          },
          delay + 0.35
        );
      }

      if (trigger === 'mount') {
        tl.play();
        return;
      }

      ScrollTrigger.create({
        trigger: el,
        start: 'top 86%',
        once: true,
        onEnter: () => tl.play(),
      });
    }, el);

    return () => ctx.revert();
  }, [text, highlights, trigger, delay]);

  const highlightBgClass =
    tone === 'dark'
      ? 'bg-highlight-ink border-b border-highlight-ink-foreground/45'
      : 'bg-highlight';
  const highlightTextClass =
    tone === 'dark'
      ? 'text-highlight-ink-foreground font-medium'
      : 'text-highlight-foreground font-semibold';

  return (
    <p ref={containerRef} className={className}>
      {segments.map((segment, segIdx) => {
        if (segment.highlighted) {
          return (
            <span
              key={`seg-${segIdx}`}
              data-bh-token=""
              className={`relative inline-block px-1 -mx-0.5 rounded-sm ${highlightTextClass}`}
            >
              <span
                data-bh-mark=""
                aria-hidden="true"
                style={{ transformOrigin: 'left center' }}
                className={`pointer-events-none absolute inset-0 rounded-sm ${highlightBgClass}`}
              />
              <span className="relative z-10">{segment.text}</span>
            </span>
          );
        }

        const words = segment.text.split(/(\s+)/);
        return words.map((word, wordIdx) => {
          if (!word) return null;
          if (/^\s+$/.test(word)) {
            return <span key={`ws-${segIdx}-${wordIdx}`}>{word}</span>;
          }
          return (
            <span
              key={`w-${segIdx}-${wordIdx}`}
              data-bh-token=""
              className="inline-block"
            >
              {word}
            </span>
          );
        });
      })}
    </p>
  );
}

export default BlurHighlight;
