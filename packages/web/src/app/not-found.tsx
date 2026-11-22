import React from 'react';
import { NotFound } from '../components/NotFound';
import { Footer } from '../components/Footer';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-zinc-100 flex flex-col justify-between selection:bg-amber-400 selection:text-black">
      <main id="main-content" className="max-w-4xl mx-auto px-4 py-8 sm:py-12 flex-1 w-full flex items-center justify-center">
        <NotFound />
      </main>
      <Footer showReturnLink={true} />
    </div>
  );
}
