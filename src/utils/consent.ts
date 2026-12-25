export type ConsentCategory = 'necessary' | 'analytics' | 'marketing';

export interface CookieConsentState {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
  version: string;
}

export const CONSENT_STORAGE_KEY = 'abyapi_cookie_consent_v1';
export const CONSENT_VERSION = '2026-12-v1';
export const ADSENSE_CLIENT_ID = 'ca-pub-9208302347131957';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __abYapiAdSenseLoaded?: boolean;
  }
}

export function readSavedConsent(): CookieConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (
      parsed &&
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.marketing === 'boolean' &&
      parsed.version === CONSENT_VERSION
    ) {
      return {
        necessary: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
        version: CONSENT_VERSION,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export function saveConsentState(analytics: boolean, marketing: boolean): CookieConsentState {
  const state: CookieConsentState = {
    necessary: true,
    analytics,
    marketing,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }
  return state;
}

export function hasAnalyticsConsent(): boolean {
  const consent = readSavedConsent();
  return Boolean(consent?.analytics);
}

export function hasMarketingConsent(): boolean {
  const consent = readSavedConsent();
  return Boolean(consent?.marketing);
}

export function applyGoogleConsent(analytics: boolean, marketing: boolean): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: marketing ? 'granted' : 'denied',
      ad_user_data: marketing ? 'granted' : 'denied',
      ad_personalization: marketing ? 'granted' : 'denied',
    });
  }
}

export function loadAdSenseIfConsented(marketing: boolean): void {
  if (typeof window === 'undefined' || !marketing) return;
  if (window.__abYapiAdSenseLoaded) return;
  if (document.querySelector('script[data-abyapi-adsense="true"]')) {
    window.__abYapiAdSenseLoaded = true;
    return;
  }
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
  script.crossOrigin = 'anonymous';
  script.setAttribute('data-abyapi-adsense', 'true');
  document.head.appendChild(script);
  window.__abYapiAdSenseLoaded = true;
}

export function clearOptionalCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const knownPrefixes = ['_ga', '_gid', '_gat', '__gads', '__gpi', '__eoi', '_gcl_'];
  const hostname = window.location.hostname;
  const domainParts = hostname.split('.');
  const candidateDomains = ['', hostname, `.${hostname}`];
  if (domainParts.length >= 2) {
    const rootDomain = domainParts.slice(-2).join('.');
    candidateDomains.push(rootDomain, `.${rootDomain}`);
  }

  document.cookie.split(';').forEach((rawCookie) => {
    const eqIdx = rawCookie.indexOf('=');
    const name = (eqIdx >= 0 ? rawCookie.slice(0, eqIdx) : rawCookie).trim();
    if (!name) return;
    if (!knownPrefixes.some((prefix) => name === prefix || name.startsWith(prefix))) return;
    candidateDomains.forEach((domain) => {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
    });
  });
}
