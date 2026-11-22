import type { Metadata } from 'next';
import React from 'react';
import { Sitemap } from '../../components/Sitemap';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Footer } from '../../components/Footer';
import { generateBreadcrumbSchema } from '../../utils/seo';

export const metadata: Metadata = {
  title: 'Sitemap & Application Directory — Tile 2048',
  description: 'Explore all game modes, intelligent AI solvers, visual themes, strategy guides, and documentation in Tile 2048.',
  alternates: {
    canonical: 'https://tile2048.netlify.app/sitemap',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SitemapPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Sitemap', path: '/sitemap' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-zinc-100 flex flex-col justify-between selection:bg-amber-400 selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="w-full px-4 pt-4 pb-8 flex-1">
        <Breadcrumbs items={[{ name: 'Sitemap', path: '/sitemap' }]} />
        <main id="main-content" className="max-w-4xl mx-auto flex-1 w-full">
          <Sitemap />
        </main>
      </div>
      <Footer showReturnLink={true} />
    </div>
  );
}
