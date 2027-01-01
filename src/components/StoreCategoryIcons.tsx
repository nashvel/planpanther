import type { SVGProps } from 'react';
import type { CoatingScopeCode, WageType } from '../data/planpantherData';

type IconProps = SVGProps<SVGSVGElement>;

const BASE: IconProps = {
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.35,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

/** Double left chevron («) matching 21st.dev Categories collapse button */
export function SidebarCollapseIcon(props: IconProps) {
  return (
    <svg {...BASE} {...props}>
      <path d="M8.5 4.25 4.75 8l3.75 3.75" />
      <path d="M12.25 4.25 8.5 8l3.75 3.75" />
    </svg>
  );
}

/** Double right chevron (») for reopening collapsed Categories sidebar */
export function SidebarExpandIcon(props: IconProps) {
  return (
    <svg {...BASE} {...props}>
      <path d="M3.75 4.25 7.5 8l-3.75 3.75" />
      <path d="M7.5 4.25 11.25 8 7.5 11.75" />
    </svg>
  );
}

/** Availability icons */
export function AvailabilityCategoryIcon({
  id,
  className = 'size-4 shrink-0',
}: {
  id: 'all' | 'free' | 'ready' | 'unprocessed';
  className?: string;
}) {
  if (id === 'all') {
    // Stacked document / full-pages deck
    return (
      <svg {...BASE} className={className}>
        <rect x="2.5" y="2.25" width="11" height="11.5" rx="2" />
        <path d="M5 5.75h6" />
        <path d="M5 8.25h6" />
        <path d="M5 10.75h3.5" />
      </svg>
    );
  }
  if (id === 'free') {
    // Sparkle / free open star burst (matches Features icon in reference)
    return (
      <svg {...BASE} className={className}>
        <path d="M9.6 2.5l1.05 2.45 2.6.25-1.95 1.75.55 2.55-2.25-1.3-2.25 1.3.55-2.55L5.95 5.2l2.6-.25L9.6 2.5z" />
        <path d="M2.5 11.75l2.2-2.2" />
        <path d="M4.25 13.5l1.85-1.85" />
      </svg>
    );
  }
  if (id === 'ready') {
    // Rounded framed check-ready badge
    return (
      <svg {...BASE} className={className}>
        <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2.5" />
        <path d="M5.5 8.15 7.25 9.9 10.75 6.2" />
      </svg>
    );
  }
  // 48-hr turnaround timer clock
  return (
    <svg {...BASE} className={className}>
      <circle cx="8" cy="8" r="5.75" />
      <path d="M8 5.25V8l2 1.25" />
    </svg>
  );
}

/** Coating Scope icons (distinct tactile micro-icons for EPX, UC, PC, SC) */
export function ScopeCategoryIcon({
  code,
  className = 'size-4 shrink-0',
}: {
  code: CoatingScopeCode;
  className?: string;
}) {
  if (code === 'EPX') {
    // Diagonal hatched sheen tile (matches Backgrounds icon in reference)
    return (
      <svg {...BASE} className={className}>
        <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2.25" />
        <path d="M2.75 7.25 7.25 2.75" />
        <path d="M2.75 11.75 11.75 2.75" />
        <path d="M6.5 13.25 13.25 6.5" />
      </svg>
    );
  }
  if (code === 'UC') {
    // Stacked heavy-duty thermal-shock slab layers (matches Sections icon in reference)
    return (
      <svg {...BASE} className={className}>
        <rect x="2.25" y="3" width="11.5" height="4" rx="1.25" />
        <rect x="2.25" y="9" width="11.5" height="4" rx="1.25" />
      </svg>
    );
  }
  if (code === 'PC') {
    // Faceted polished diamond gleam
    return (
      <svg {...BASE} className={className}>
        <path d="M8 2.25 10 6l3.75 2L10 10l-2 3.75L6 10 2.25 8 6 6 8 2.25z" />
      </svg>
    );
  }
  // SC: Protective penetrating sealer shield
  return (
    <svg {...BASE} className={className}>
      <path d="M8 2.25 13 4.2v3.65c0 2.85-2.05 5-5 5.9-2.95-.9-5-3.05-5-5.9V4.2L8 2.25z" />
      <path d="M6.25 7.9 7.5 9.15 10 6.5" />
    </svg>
  );
}

/** California Region icons */
export function RegionCategoryIcon({
  region,
  className = 'size-4 shrink-0',
}: {
  region: 'all' | 'NorCal' | 'Central Valley' | 'SoCal';
  className?: string;
}) {
  if (region === 'all') {
    // Compass circle (matches Navigation icon in reference)
    return (
      <svg {...BASE} className={className}>
        <circle cx="8" cy="8" r="5.75" />
        <path d="M6.3 9.7l1.05-2.75 2.35-.65-1.05 2.75-2.35.65z" />
      </svg>
    );
  }
  if (region === 'NorCal') {
    // Northern peaks / Bay bridge silhouette
    return (
      <svg {...BASE} className={className}>
        <path d="M2.25 12.25 6.25 5.5l2.6 4.2 1.65-2.2 3.25 4.75H2.25z" />
      </svg>
    );
  }
  if (region === 'Central Valley') {
    // 4-tile valley map grid (matches Logos 2x2 grid in reference)
    return (
      <svg {...BASE} className={className}>
        <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1.1" />
        <rect x="9" y="2.5" width="4.5" height="4.5" rx="1.1" />
        <rect x="2.5" y="9" width="4.5" height="4.5" rx="1.1" />
        <rect x="9" y="9" width="4.5" height="4.5" rx="1.1" />
      </svg>
    );
  }
  // SoCal: Coastal sun over horizon
  return (
    <svg {...BASE} className={className}>
      <path d="M2.25 11.25h11.5" />
      <path d="M4.5 11.25a3.5 3.5 0 0 1 7 0" />
      <path d="M8 3.5v1.5" />
      <path d="M4.1 5.4l1.05 1.05" />
      <path d="M11.9 5.4l-1.05 1.05" />
    </svg>
  );
}

/** Wage Type icons */
export function WageCategoryIcon({
  wage,
  className = 'size-4 shrink-0',
}: {
  wage: WageType;
  className?: string;
}) {
  if (wage === 'Private') {
    // Rounded ticket / note icon (matches Pricing icon in reference)
    return (
      <svg {...BASE} className={className}>
        <rect x="2" y="4" width="12" height="8" rx="1.75" />
        <circle cx="8" cy="8" r="1.5" />
      </svg>
    );
  }
  if (wage === 'Prevailing wage') {
    // Balanced scale / wage compliance frame
    return (
      <svg {...BASE} className={className}>
        <path d="M8 2.75v10.5" />
        <path d="M4.5 13.25h7" />
        <path d="M3 5.5h10" />
        <path d="M3 5.5 2 8.75a1.5 1.5 0 0 0 3 0L4 5.5" />
        <path d="M12 5.5 11 8.75a1.5 1.5 0 0 0 3 0L13 5.5" />
      </svg>
    );
  }
  if (wage === 'Davis-Bacon') {
    // Civic portico / federal building columns
    return (
      <svg {...BASE} className={className}>
        <path d="M2.5 6 8 2.75 13.5 6H2.5z" />
        <path d="M4.25 6v5.5" />
        <path d="M8 6v5.5" />
        <path d="M11.75 6v5.5" />
        <path d="M2.5 13h11" />
      </svg>
    );
  }
  // Union: interlocking links
  return (
    <svg {...BASE} className={className}>
      <circle cx="6.25" cy="8" r="3.25" />
      <circle cx="9.75" cy="8" r="3.25" />
    </svg>
  );
}

/** Project Type icons (handles EN and ES labels cleanly) */
export function ProjectTypeCategoryIcon({
  type,
  className = 'size-4 shrink-0',
}: {
  type: string;
  className?: string;
}) {
  const lower = type.toLowerCase();
  if (lower.includes('new') || lower.includes('nueva')) {
    // New construction architectural frame (matches Hero icon in reference)
    return (
      <svg {...BASE} className={className}>
        <rect x="2.25" y="2.5" width="11.5" height="11" rx="2" />
        <path d="M2.25 6.25h11.5" />
        <path d="M6.25 6.25v7.25" />
      </svg>
    );
  }
  if (lower.includes('tenant') || lower.includes('adecuación') || lower.includes('ti')) {
    // Interior partition layout (matches Docks / Footer icon in reference)
    return (
      <svg {...BASE} className={className}>
        <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="2" />
        <path d="M2.25 9.75h11.5" />
        <path d="M8 2.75v7" />
      </svg>
    );
  }
  // Renovation: curved refresh loop (matches Call to action icon in reference)
  return (
    <svg {...BASE} className={className}>
      <path d="M12.75 7.5A4.75 4.75 0 1 0 11 11.65" />
      <path d="M13 4.25v3.25H9.75" />
    </svg>
  );
}

export type MarketSectorKey =
  | 'cold-storage'
  | 'food-beverage'
  | 'healthcare-biotech'
  | 'auto-aviation'
  | 'education-civic';

/** Market Sector micro-outline icons */
export function SectorCategoryIcon({
  sector,
  className = 'size-4 shrink-0',
}: {
  sector: MarketSectorKey;
  className?: string;
}) {
  if (sector === 'cold-storage') {
    // Crisp snowflake / refrigerated industrial icon
    return (
      <svg {...BASE} className={className}>
        <path d="M8 2.25v11.5" />
        <path d="M2.25 8h11.5" />
        <path d="M4.2 4.2l7.6 7.6" />
        <path d="M11.8 4.2l-7.6 7.6" />
      </svg>
    );
  }
  if (sector === 'food-beverage') {
    // Sanitary tank / vessel outline
    return (
      <svg {...BASE} className={className}>
        <rect x="4" y="3.25" width="8" height="9" rx="2.5" />
        <path d="M4 6.5h8" />
        <path d="M5.75 12.25v1.5" />
        <path d="M10.25 12.25v1.5" />
      </svg>
    );
  }
  if (sector === 'healthcare-biotech') {
    // Clean medical/cleanroom cross inside rounded frame
    return (
      <svg {...BASE} className={className}>
        <rect x="2.5" y="2.5" width="11" height="11" rx="2.5" />
        <path d="M8 5.25v5.5" />
        <path d="M5.25 8h5.5" />
      </svg>
    );
  }
  if (sector === 'auto-aviation') {
    // Hangar arch / wide-span bay outline
    return (
      <svg {...BASE} className={className}>
        <path d="M2.25 13V7.5a5.75 5.75 0 0 1 11.5 0V13" />
        <path d="M5 13V9.5h6V13" />
      </svg>
    );
  }
  // Education & Civic: open book / campus roof
  return (
    <svg {...BASE} className={className}>
      <path d="M2.25 6.25 8 3.25l5.75 3L8 9.25 2.25 6.25z" />
      <path d="M4.5 7.5v3.5c0 .9 1.6 1.75 3.5 1.75s3.5-.85 3.5-1.75V7.5" />
    </svg>
  );
}

/** Package Size Tier icons (Free $0, Small $150, Medium $200, Large $275) */
export function SizeTierCategoryIcon({
  tier,
  className = 'size-4 shrink-0',
}: {
  tier: 'free' | 'Small' | 'Medium' | 'Large';
  className?: string;
}) {
  if (tier === 'free') {
    return (
      <svg {...BASE} className={className}>
        <path d="M9.6 2.5l1.05 2.45 2.6.25-1.95 1.75.55 2.55-2.25-1.3-2.25 1.3.55-2.55L5.95 5.2l2.6-.25L9.6 2.5z" />
        <path d="M2.5 11.75l2.2-2.2" />
      </svg>
    );
  }
  if (tier === 'Small') {
    return (
      <svg {...BASE} className={className}>
        <rect x="4.5" y="4.5" width="7" height="7" rx="1.6" />
      </svg>
    );
  }
  if (tier === 'Medium') {
    return (
      <svg {...BASE} className={className}>
        <rect x="3" y="3" width="10" height="10" rx="2" />
        <path d="M8 3v10" />
      </svg>
    );
  }
  // Large (> 100k SF multi-scope)
  return (
    <svg {...BASE} className={className}>
      <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2" />
      <path d="M8 2.25v11.5" />
      <path d="M2.25 8h11.5" />
    </svg>
  );
}

/** Bid Due Window icon */
export function DueWindowCategoryIcon({
  windowKey,
  className = 'size-4 shrink-0',
}: {
  windowKey: 'any' | '7' | '14' | '30';
  className?: string;
}) {
  if (windowKey === 'any') {
    return (
      <svg {...BASE} className={className}>
        <rect x="2.5" y="3.25" width="11" height="10.25" rx="2" />
        <path d="M5.5 2v2.25" />
        <path d="M10.5 2v2.25" />
        <path d="M2.5 6.75h11" />
      </svg>
    );
  }
  return (
    <svg {...BASE} className={className}>
      <circle cx="8" cy="8" r="5.5" />
      <path d="M8 5v3l2 1.25" />
    </svg>
  );
}
