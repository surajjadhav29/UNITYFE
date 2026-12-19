import { useEffect } from 'react';
import { keywordsForRoute } from './keywords';
import { SITE_DEFAULT_DESCRIPTION, SITE_DEFAULT_TITLE, SITE_NAME, absoluteUrl } from './site';

export type PageMetaInput = {
  enabled?: boolean;
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  if (typeof document === 'undefined' || !href) return;
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: Record<string, unknown> | Record<string, unknown>[] | null) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(id);
  if (existing) existing.remove();
  if (!data) return;
  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

export function usePageMeta({
  enabled = true,
  title,
  description,
  path,
  noIndex,
  ogImage,
  jsonLd,
}: PageMetaInput) {
  useEffect(() => {
    if (!enabled) return;
    const pageTitle = title?.trim() ? `${title} | ${SITE_NAME}` : SITE_DEFAULT_TITLE;
    const pageDescription = description?.trim() || SITE_DEFAULT_DESCRIPTION;
    const pathname =
      path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    const canonical = absoluteUrl(path ?? pathname);

    document.title = pageTitle;

    upsertMeta('name', 'description', pageDescription);
    upsertMeta('name', 'keywords', keywordsForRoute(pathname));
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('name', 'geo.region', 'IN-MH');
    upsertMeta('name', 'geo.placename', 'Pune, Kondhwa');
    upsertMeta('name', 'ICBM', '18.472848, 73.8749108');

    const googleVerify = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION;
    if (typeof googleVerify === 'string' && googleVerify.length > 0) {
      upsertMeta('name', 'google-site-verification', googleVerify);
    }

    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', pageTitle);
    upsertMeta('property', 'og:description', pageDescription);
    if (canonical.startsWith('http')) {
      upsertMeta('property', 'og:url', canonical);
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', pageTitle);
    upsertMeta('name', 'twitter:description', pageDescription);

    if (ogImage) {
      const imageUrl = ogImage.startsWith('http') ? ogImage : absoluteUrl(ogImage);
      upsertMeta('property', 'og:image', imageUrl);
      upsertMeta('name', 'twitter:image', imageUrl);
    }

    upsertCanonical(canonical.startsWith('http') ? canonical : '');

    upsertJsonLd('page-json-ld', jsonLd ?? null);

    return () => {
      upsertJsonLd('page-json-ld', null);
    };
  }, [enabled, title, description, path, noIndex, ogImage, jsonLd]);
}