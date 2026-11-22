import type { Metadata } from 'next';
import React from 'react';
import { PrivacyPolicy } from '../../components/PrivacyPolicy';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Footer } from '../../components/Footer';
import { generateBreadcrumbSchema } from '../../utils/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy — Tile 2048',
  description: 'Privacy Policy for Tile 2048. 100% free, client-side, zero tracking or personal data collection.',
  alternates: {
    canonical: 'https://tile2048.netlify.app/privacy',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Privacy Policy', path: '/privacy' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-zinc-100 flex flex-col justify-between selection:bg-amber-400 selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="w-full px-4 pt-4 pb-8 flex-1">
        <Breadcrumbs items={[{ name: 'Privacy Policy', path: '/privacy' }]} />
        <main id="main-content" className="max-w-4xl mx-auto flex-1 w-full">
          <PrivacyPolicy />
        </main>
      </div>
      <Footer showReturnLink={true} />
    </div>
  );
}
