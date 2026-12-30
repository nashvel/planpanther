import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './parallax-scrolling.css';

gsap.registerPlugin(ScrollTrigger);

export interface ParallaxScrollingProps {
  title: string;
  backgroundSrc: string;
  midSrc: string;
  foregroundSrc: string;
  backgroundAlt: string;
  midAlt: string;
  foregroundAlt: string;
}

const LAYERS = [
  { layer: '1', yPercent: 70 },
  { layer: '2', yPercent: 55 },
  { layer: '3', yPercent: 40 },
  { layer: '4', yPercent: 10 },
] as const;

export function ParallaxScrolling({
  title,
  backgroundSrc,
  midSrc,
  foregroundSrc,
  backgroundAlt,
  midAlt,
  foregroundAlt,
}: ParallaxScrollingProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = parallaxRef.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const triggerElement = root.querySelector('[data-parallax-layers]');
    if (!triggerElement) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: '0% 0%',
          end: '100% 0%',
          scrub: 0,
        },
      });

      LAYERS.forEach((layerObj, idx) => {
        tl.to(
          triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`),
          {
            yPercent: layerObj.yPercent,
            ease: 'none',
          },
          idx === 0 ? undefined : '<',
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="parallax" ref={parallaxRef}>
      <div className="parallax__header">
        <div className="parallax__visuals">
          <div data-parallax-layers className="parallax__layers">
            <img
              src={backgroundSrc}
              loading="eager"
              width={1600}
              height={900}
              data-parallax-layer="1"
              alt={backgroundAlt}
              className="parallax__layer-img is-background"
            />
            <img
              src={midSrc}
              loading="eager"
              width={1280}
              height={720}
              data-parallax-layer="2"
              alt={midAlt}
              className="parallax__layer-img is-cutout"
            />
            <div data-parallax-layer="3" className="parallax__layer-title">
              <p className="parallax__title">{title}</p>
            </div>
            <img
              src={foregroundSrc}
              loading="eager"
              width={1280}
              height={720}
              data-parallax-layer="4"
              alt={foregroundAlt}
              className="parallax__layer-img is-cutout"
            />
          </div>
          <div className="parallax__fade" />
        </div>
      </div>
    </div>
  );
}
