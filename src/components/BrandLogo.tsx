import { useState } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'nav' | 'footer';
}

export function BrandLogo({ variant = 'light', size = 'nav' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);
  const heightClass = size === 'nav' ? 'h-9 sm:h-12 w-auto' : 'h-9 sm:h-11 w-auto';

  if (imgError) {
    const isLight = variant === 'light';
    return (
      <span
        className={`inline-flex items-center font-display text-[19px] font-bold tracking-[-0.02em] leading-none whitespace-nowrap shrink-0 ${
          isLight ? 'text-[#18181B]' : 'text-white'
        }`}
      >
        PLAN<span className="text-[#0074C8]">PANTHER</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center shrink-0 select-none">
      <img
        src="/assets/aistudio/planpanther-logo-transparent.png"
        alt="PlanPanther"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${heightClass} object-contain block`}
      />
    </span>
  );
}
