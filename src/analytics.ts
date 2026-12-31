/**
 * Privacy-safe Umami Cloud event tracking (no cookies, no personal data).
 * Active in production when VITE_UMAMI_WEBSITE_ID is set in Vercel env vars.
 */
declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: Record<string, string>) => void;
    };
  }
}

export type PortfolioEvent = 'resume_download' | 'demo_click' | 'contact_click' | 'share_link_copy';

export function trackEvent(name: PortfolioEvent, data?: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  try {
    window.umami?.track(name, data);
  } catch {
    /* Analytics script unavailable or blocked. */
  }
}
