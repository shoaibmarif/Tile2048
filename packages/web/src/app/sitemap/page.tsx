import type { Metadata } from 'next';
import React from 'react';
import { Sitemap } from '../../components/Sitemap';
import { Footer } from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Sitemap & Application Directory — Tile 2048',
  description: 'Explore all game modes, intelligent AI solvers, visual themes, strategy guides, and documentation in Tile 2048.',
};

export default function SitemapPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-zinc-100 flex flex-col justify-between selection:bg-amber-400 selection:text-black">
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12 flex-1 w-full">
        <Sitemap />
      </main>
      <Footer showReturnLink={true} />
    </div>
  );
}
