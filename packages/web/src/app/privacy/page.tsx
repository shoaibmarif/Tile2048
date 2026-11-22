import type { Metadata } from 'next';
import React from 'react';
import { PrivacyPolicy } from '../../components/PrivacyPolicy';
import { Footer } from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — Tile 2048',
  description: 'Privacy Policy for Tile 2048. 100% free, client-side, zero tracking or personal data collection.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-zinc-100 flex flex-col justify-between selection:bg-amber-400 selection:text-black">
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12 flex-1 w-full">
        <PrivacyPolicy />
      </main>
      <Footer showReturnLink={true} />
    </div>
  );
}
