/**
 * Centralized brand constants and launch feature flags.
 * Update this single file if the provisional brand name or domain changes.
 */
export const BRAND = {
  name: 'PlanPanther',
  nameUpper: 'PLANPANTHER',
  domain: 'planpanther.pro',
  url: 'https://planpanther.pro',
  phoneDisplay: '(916) 249-7668',
  phoneHref: 'tel:+19162497668',
  ogImagePath: '/og-image.png?v=2',
  ogImageUrl: 'https://planpanther.pro/og-image.png?v=2',
  logos: {
    inline: {
      src: '/assets/aistudio/planpanther-logo-inline.webp',
      width: 941,
      height: 146,
    },
    stacked: {
      src: '/assets/aistudio/planpanther-logo-transparent.png',
      width: 493,
      height: 248,
    },
  },
} as const;

export type LaunchTradeCode =
  | 'epoxy'
  | 'urethane_cement'
  | 'polished_concrete'
  | 'sealed_concrete';

export const LAUNCH_FLAGS = {
  /** Phase 0 locked v1 launch scope: floor coatings only in CA (extensible to full Div 09 later). */
  tradeScope: 'ca_floor_coatings' as const,
  launchTrades: [
    'epoxy',
    'urethane_cement',
    'polished_concrete',
    'sealed_concrete',
  ] as readonly LaunchTradeCode[],
  geography: {
    state: 'CA',
    label: 'California',
    minSavedSearchRadiusMiles: 75,
  },
  bilingual: {
    publicStorefrontEnEs: true,
    portalAdminEnFirst: true,
  },
  /** TMC invites are an internal sourcing channel only (never branded publicly). */
  showTmcBrandingPublicly: false,
  /** Show explicitly labeled placeholder masonry layout until verified pilot contractor quotes are supplied. */
  showTestimonials: true,
} as const;
