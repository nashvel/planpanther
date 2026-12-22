import { getStoredConsent, type ConsentPreferences } from './consent';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    _linkedin_data_partner_ids?: string[];
  }
}

const loadedScripts = new Set<string>();
const firedScrollMilestones = new Set<string>();
let lastTrackedPath = '';
let outboundBound = false;
let errorMonitoringBound = false;

function env(key: string): string {
  const val = (import.meta.env as Record<string, string | undefined>)[key];
  return typeof val === 'string' ? val.trim() : '';
}

function injectScriptOnce(id: string, src: string, async = true): void {
  if (typeof document === 'undefined' || loadedScripts.has(id) || document.getElementById(id)) {
    return;
  }
  loadedScripts.add(id);
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = async;
  script.defer = true;
  document.head.appendChild(script);
}

export function applyConsentToTrackers(prefs: ConsentPreferences | null): void {
  if (typeof window === 'undefined') return;

  const analyticsAllowed = Boolean(prefs?.analytics);
  const marketingAllowed = Boolean(prefs?.marketing);

  if (analyticsAllowed) {
    const ga4Id = env('VITE_GA4_ID');
    const gtmId = env('VITE_GTM_ID');
    const clarityId = env('VITE_CLARITY_ID');

    if (ga4Id && !loadedScripts.has('pp-ga4')) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag('js', new Date());
      window.gtag('config', ga4Id, {
        anonymize_ip: true,
        send_page_view: false,
      });
      injectScriptOnce('pp-ga4', `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`);
    }

    if (gtmId && !loadedScripts.has('pp-gtm')) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      injectScriptOnce('pp-gtm', `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`);
    }

    if (clarityId && !loadedScripts.has('pp-clarity')) {
      window.clarity =
        window.clarity ||
        function clarityStub(...args: unknown[]) {
          const fn = window.clarity as unknown as { q?: unknown[] };
          fn.q = fn.q || [];
          fn.q.push(args);
        };
      injectScriptOnce('pp-clarity', `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`);
    }
  }

  if (marketingAllowed) {
    const metaPixelId = env('VITE_META_PIXEL_ID');
    const linkedinId = env('VITE_LINKEDIN_PARTNER_ID');

    if (metaPixelId && !loadedScripts.has('pp-meta-pixel')) {
      injectScriptOnce('pp-meta-pixel', 'https://connect.facebook.net/en_US/fbevents.js');
      if (typeof window.fbq === 'function') {
        window.fbq('init', metaPixelId);
      }
    }

    if (linkedinId && !loadedScripts.has('pp-linkedin')) {
      window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
      if (!window._linkedin_data_partner_ids.includes(linkedinId)) {
        window._linkedin_data_partner_ids.push(linkedinId);
      }
      injectScriptOnce('pp-linkedin', 'https://snap.licdn.com/li.lms-analytics/insight.min.js');
    }
  }
}

export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}): void {
  const prefs = getStoredConsent();
  if (!prefs?.analytics) return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
  if (Array.isArray(window.dataLayer) && env('VITE_GTM_ID')) {
    window.dataLayer.push({ event: name, ...params });
  }
}

export function trackPageView(pathname: string, title: string): void {
  const key = `${pathname}|${title}`;
  if (key === lastTrackedPath) return;
  lastTrackedPath = key;
  firedScrollMilestones.clear();

  const prefs = getStoredConsent();
  if (!prefs?.analytics) return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_title: title,
    });
  }
}

export function trackCtaClick(label: string, destination: string): void {
  trackEvent('cta_click', { cta_label: label, destination });
}

export function trackFormSubmission(mode: 'sourcing' | 'project', scopeCount: number, hasFile: boolean): void {
  trackEvent('intake_submit', {
    intake_mode: mode,
    scope_count: scopeCount,
    has_attachment: hasFile,
  });
}

export function initScrollDepthTracking(pathname: string): () => void {
  if (typeof window === 'undefined') return () => {};
  const milestones = [25, 50, 75, 90];
  let raf = 0;

  const check = () => {
    raf = 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return;
    const pct = Math.round((window.scrollY / maxScroll) * 100);
    for (const m of milestones) {
      const id = `${pathname}:${m}`;
      if (pct >= m && !firedScrollMilestones.has(id)) {
        firedScrollMilestones.add(id);
        trackEvent('scroll_depth', { percent: m, page_path: pathname });
      }
    }
  };

  const onScroll = () => {
    if (!raf) raf = window.requestAnimationFrame(check);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  return () => {
    if (raf) window.cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
  };
}

export function initOutboundLinkTracking(): void {
  if (typeof document === 'undefined' || outboundBound) return;
  outboundBound = true;
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';
    if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) {
      try {
        const isExternal =
          href.startsWith('tel:') ||
          href.startsWith('mailto:') ||
          new URL(href, window.location.origin).origin !== window.location.origin;
        if (isExternal) {
          trackEvent('outbound_click', { link_url: href });
        }
      } catch {
        // Ignore malformed URLs
      }
    }
  });
}

export function reportClientError(error: unknown, context: string): void {
  const endpoint = env('VITE_ERROR_ENDPOINT');
  const message = error instanceof Error ? error.message : String(error);

  if (endpoint && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    const payload = JSON.stringify({
      context,
      message: message.slice(0, 500),
      url: typeof window !== 'undefined' ? window.location.pathname : '',
      timestamp: new Date().toISOString(),
    });
    try {
      navigator.sendBeacon(endpoint, new Blob([payload], { type: 'application/json' }));
    } catch {
      // Never throw inside error reporter
    }
  }
}

export function initErrorMonitoring(): void {
  if (typeof window === 'undefined' || errorMonitoringBound) return;
  errorMonitoringBound = true;

  window.addEventListener('error', (event) => {
    reportClientError(event.error ?? event.message, 'window.error');
  });
  window.addEventListener('unhandledrejection', (event) => {
    reportClientError(event.reason, 'window.unhandledrejection');
  });
}

export function injectVerificationMetaTags(): void {
  if (typeof document === 'undefined') return;
  const gsc = env('VITE_GSC_VERIFICATION');
  const bing = env('VITE_BING_VERIFICATION');

  const upsertMeta = (name: string, content: string) => {
    if (!content) return;
    let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.name = name;
      document.head.appendChild(el);
    }
    el.content = content;
  };

  upsertMeta('google-site-verification', gsc);
  upsertMeta('msvalidate.01', bing);
}
