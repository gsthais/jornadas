import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = process.env.SITE_URL;
  return {
    rules: { userAgent: '*', allow: base ? '/' : undefined, disallow: base ? ['/admin', '/api', '/catalogo.html'] : '/' },
    sitemap: base ? new URL('/sitemap.xml', base).href : undefined,
  };
}
