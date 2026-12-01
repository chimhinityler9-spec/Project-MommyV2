import { AD_LINKS_URL, POLICY_LABELS, SHOPS, type PolicySlug } from './constants';

export interface AdLinkEntry {
  enabled: boolean;
  url: string;
}

export type AdLinksConfig = Record<string, AdLinkEntry>;

let adLinksCache: AdLinksConfig | null = null;
let adLinksRequest: Promise<AdLinksConfig | null> | null = null;

export function getCachedAdLinks(): AdLinksConfig | null {
  return adLinksCache;
}

export function fetchAdLinks(): Promise<AdLinksConfig | null> {
  if (adLinksCache) return Promise.resolve(adLinksCache);
  if (adLinksRequest) return adLinksRequest;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 6000);

  adLinksRequest = fetch(AD_LINKS_URL, { signal: controller.signal })
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
    .then((config) => {
      adLinksCache = config && typeof config === 'object' ? (config as AdLinksConfig) : {};
      return adLinksCache;
    })
    .catch(() => null)
    .finally(() => {
      window.clearTimeout(timer);
      adLinksRequest = null;
    });

  return adLinksRequest;
}

export function preloadShopLogos(): void {
  SHOPS.forEach((shop) => {
    const img = new Image();
    img.src = `/logos/${shop.file}`;
  });
}

export function isPolicySlug(route: string): route is PolicySlug {
  return POLICY_LABELS.some(([slug]) => slug === route);
}

export type AppRoute = 'home' | 'downloads' | 'shop' | 'docs' | PolicySlug;

export function resolveRouteFromLocation(): AppRoute {
  const params = new URLSearchParams(window.location.search);
  const named = params.get('page');
  if (named && window.location.pathname.startsWith('/docs')) {
    return 'docs';
  }
  const path = window.location.pathname.replace(/^\//, '').replace(/\/$/, '');
  const segment = path.split('/')[0] || 'home';
  if (segment === 'downloads') return 'downloads';
  if (segment === 'shop') return 'shop';
  if (segment === 'docs') return 'docs';
  if (isPolicySlug(segment)) return segment;
  if (named === 'downloads' || named === 'shop' || named === 'docs') return named;
  if (named && isPolicySlug(named)) return named;
  return 'home';
}
