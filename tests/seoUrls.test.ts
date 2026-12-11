import { describe, expect, it } from 'vitest';
import { resolveSeoUrls } from '../src/utils/seoUrls';

describe('resolveSeoUrls', () => {
  it('resolves absolute canonical and og:image URLs against site even when requestUrl is localhost', () => {
    const result = resolveSeoUrls(
      '/',
      new URL('https://matheushidias.vercel.app'),
      new URL('http://localhost:4321/'),
    );

    expect(result).toEqual({
      canonicalUrl: 'https://matheushidias.vercel.app/',
      ogImageUrl: 'https://matheushidias.vercel.app/og-image.png',
    });
  });

  it('resolves subpaths cleanly without query parameters', () => {
    const result = resolveSeoUrls(
      '/projetos',
      new URL('https://matheushidias.vercel.app'),
      new URL('https://matheushidias.vercel.app/projetos?v=2'),
    );

    expect(result).toEqual({
      canonicalUrl: 'https://matheushidias.vercel.app/projetos',
      ogImageUrl: 'https://matheushidias.vercel.app/og-image.png',
    });
  });

  it('falls back to requestUrl.origin when site is undefined', () => {
    const result = resolveSeoUrls(
      '/',
      undefined,
      new URL('http://localhost:4321/?preview=true'),
    );

    expect(result).toEqual({
      canonicalUrl: 'http://localhost:4321/',
      ogImageUrl: 'http://localhost:4321/og-image.png',
    });
  });

  it('supports custom ogImagePath for both root-relative and absolute URLs', () => {
    const site = new URL('https://matheushidias.vercel.app');
    const requestUrl = new URL('https://matheushidias.vercel.app/');

    expect(resolveSeoUrls('/', site, requestUrl, '/custom-og.png')).toEqual({
      canonicalUrl: 'https://matheushidias.vercel.app/',
      ogImageUrl: 'https://matheushidias.vercel.app/custom-og.png',
    });

    expect(resolveSeoUrls('/', site, requestUrl, 'https://cdn.example.com/og.png')).toEqual({
      canonicalUrl: 'https://matheushidias.vercel.app/',
      ogImageUrl: 'https://cdn.example.com/og.png',
    });
  });
});
