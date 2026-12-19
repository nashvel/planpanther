import { useState } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'nav' | 'footer';
}

export function BrandLogo({ variant = 'light', size = 'nav' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);
  const isNav = size === 'nav';
  const heightClass = isNav ? 'h-7 sm:h-8 w-auto' : 'h-12 w-auto';
  const logoSrc = isNav
    ? '/assets/aistudio/planpanther-logo-inline.webp'
    : '/assets/aistudio/planpanther-logo-transparent.png';
  const logoWidth = isNav ? 941 : 493;
  const logoHeight = isNav ? 146 : 248;

  if (imgError) {
    const isLight = variant === 'light';
    return (
      <span
        className={`display inline-flex items-center text-2xl leading-none whitespace-nowrap shrink-0 ${
          isLight ? 'text-foreground' : 'text-ink-foreground'
        }`}
      >
        PLAN<span className={isLight ? 'text-primary' : 'text-primary-bright'}>PANTHER</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center shrink-0 select-none">
      <img
        src={logoSrc}
        alt="PlanPanther"
        width={logoWidth}
        height={logoHeight}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${heightClass} object-contain block ${
          variant === 'dark' ? 'brightness-0 invert' : ''
        }`}
      />
    </span>
  );
}
