import type { APIRoute } from 'astro';
import { siteConfig, isPreviewDeployment } from '../data/site-config';

export const GET: APIRoute = async () => {
  const baseUrl = siteConfig.domain.replace(/\/$/, '');

  const content = isPreviewDeployment
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /design-system/\n\n# Sitemaps\nSitemap: ${baseUrl}/sitemap.xml\n`;

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
