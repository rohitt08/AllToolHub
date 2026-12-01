const DEFAULT_SITE_ORIGIN = 'https://alltoolhub.utilss.workers.dev';

/**
 * Returns the active site origin so canonical, Open Graph, and JSON-LD URLs
 * always match the deployed domain (e.g. workers.dev or custom domain).
 */
export function getSiteOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return DEFAULT_SITE_ORIGIN;
}

interface SeoParams {
  title: string;
  description: string;
  url: string;
}

/**
 * Updates document title, meta description, canonical link, and social URL tags.
 */
export function updatePageSeo({ title, description, url }: SeoParams): void {
  document.title = title;

  const updates: Array<[string, string, string]> = [
    ['meta[name="description"]', 'content', description],
    ['link[rel="canonical"]', 'href', url],
    ['meta[property="og:url"]', 'content', url],
    ['meta[name="twitter:url"]', 'content', url],
  ];

  for (const [selector, attr, value] of updates) {
    document.querySelector(selector)?.setAttribute(attr, value);
  }
}
