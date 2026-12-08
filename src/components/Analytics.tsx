import { useEffect } from 'react';

const SITE_CODE = (import.meta.env.VITE_GOATCOUNTER_CODE as string | undefined)?.trim();

/**
 * Privacy-friendly, cookieless analytics via GoatCounter.
 * Set VITE_GOATCOUNTER_CODE in your env (e.g. "p1fitness") to enable.
 * Sign up free at https://www.goatcounter.com — no personal data collected.
 * When unset, this renders nothing and tracks nothing.
 */
export function Analytics() {
  useEffect(() => {
    if (!SITE_CODE) return;

    const existing = document.querySelector('script[data-goatcounter]');
    if (existing) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://gc.zgo.at/count.js';
    script.dataset.goatcounter = `https://${SITE_CODE}.goatcounter.com/count`;
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return null;
}

/** Fire a custom event (no-op when analytics is disabled). */
export function trackEvent(name: string, path?: string) {
  const gc = (window as unknown as {
    goatcounter?: { count: (opts?: { event?: boolean; path?: string }) => void };
  }).goatcounter;
  if (gc && typeof gc.count === 'function') {
    gc.count({ event: true, path: path ?? name });
  }
}