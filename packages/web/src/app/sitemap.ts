import type { MetadataRoute } from 'next';
import { ALL_MODES, SITE_CONFIG } from '../config/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date().toISOString().split('T')[0];

  // Primary homepage entry
  const mainRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_CONFIG.url}/sitemap`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  // Dynamic game modes and AI tools routes
  const modeRoutes: MetadataRoute.Sitemap = ALL_MODES.map((mode) => ({
    url: `${SITE_CONFIG.url}${mode.path}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: mode.slug === '4x4' ? 0.9 : 0.85,
  }));

  return [...mainRoutes, ...modeRoutes];
}
