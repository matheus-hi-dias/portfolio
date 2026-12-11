export interface SeoUrls {
  readonly canonicalUrl: string;
  readonly ogImageUrl: string;
}

/**
 * Resolves absolute canonical and Open Graph image URLs using the configured
 * production `site` URL when available, falling back to `requestUrl.origin`.
 */
export function resolveSeoUrls(
  pathname: string,
  site: URL | undefined,
  requestUrl: URL,
  ogImagePath: string = '/og-image.png',
): SeoUrls {
  const baseUrl = site ?? new URL(requestUrl.origin);

  return {
    canonicalUrl: new URL(pathname, baseUrl).href,
    ogImageUrl: new URL(ogImagePath, baseUrl).href,
  };
}
