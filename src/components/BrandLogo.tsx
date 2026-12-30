import { useState } from 'react';
import { BRAND } from '../config/brand';
import { useTheme } from '../context/ThemeContext';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'nav' | 'footer';
}

export function BrandLogo({ variant = 'light', size = 'nav' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);
  const { resolved } = useTheme();
  const isNav = size === 'nav';
  const resolvedVariant = variant === 'light' && resolved === 'dark' ? 'dark' : variant;
  const heightClass = isNav ? 'h-7 sm:h-8 w-auto' : 'h-14 sm:h-16 w-auto';
  const logo = isNav ? BRAND.logos.inline : BRAND.logos.stacked;

  if (imgError) {
    const isLight = resolvedVariant === 'light';
    return (
      <span
        className={`display inline-flex items-center text-2xl leading-none whitespace-nowrap shrink-0 ${
          isLight ? 'text-foreground' : 'text-ink-foreground'
        }`}
      >
        {BRAND.nameUpper}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center shrink-0 select-none">
      <img
        src={logo.src}
        alt={BRAND.name}
        width={logo.width}
        height={logo.height}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${heightClass} object-contain block ${
          resolvedVariant === 'dark' ? 'brightness-0 invert' : ''
        }`}
      />
    </span>
  );
}
