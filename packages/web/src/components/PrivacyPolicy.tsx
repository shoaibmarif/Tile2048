'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Lock, EyeOff, Database } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <article className="w-full max-w-3xl mx-auto py-8 px-4 text-slate-800 dark:text-slate-200">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:text-amber-600 mb-8 transition-colors focus-visible:ring-2 focus-visible:ring-amber-500 rounded px-1"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Tile 2048</span>
      </Link>

      <header className="mb-8">
        <div className="flex items-center gap-2 text-emerald-500 mb-2">
          <ShieldCheck className="w-6 h-6" />
          <span className="text-xs font-bold uppercase tracking-wider">Privacy First</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          Last updated: September 19, 2026
        </p>
      </header>

      <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
        <section className="p-5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-500" />
            <span>1. Zero Personal Data Collection</span>
          </h2>
          <p>
            Tile 2048 is engineered as a privacy-first, client-side web application. We do not require registration, login, email addresses, names, phone numbers, or passwords. Your gameplay occurs entirely within your browser.
          </p>
        </section>

        <section className="p-5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-500" />
            <span>2. Local Storage Usage</span>
          </h2>
          <p>
            The game uses your browser&apos;s native <code className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-xs">localStorage</code> solely to remember your high score, current board state, theme preference (dark, classic, neon), and audio mute state. This data never leaves your device and is never transmitted to any external server.
          </p>
        </section>

        <section className="p-5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <EyeOff className="w-4 h-4 text-emerald-500" />
            <span>3. No Third-Party Tracking Cookies</span>
          </h2>
          <p>
            We do not use advertising networks, behavioral tracking cookies, or commercial analytics scripts. Google Analytics (gtag.js) is configured strictly with anonymized IP and minimal telemetry to monitor aggregate site health and uptime.
          </p>
        </section>

        <section className="p-5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
            4. Offline Capability
          </h2>
          <p>
            Once loaded, Tile 2048 can run completely offline without an active internet connection. All game mechanics, AI calculations, and synthesized audio run in-memory inside your device&apos;s browser sandbox.
          </p>
        </section>

        <section className="p-5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
            5. Contact Information
          </h2>
          <p>
            If you have questions about this privacy policy or the Tile 2048 project, you can contact creator Shoaib M. Arif via{' '}
            <a
              href="https://shoaibarif.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 hover:underline font-semibold"
            >
              portfolio
            </a>{' '}
            or on{' '}
            <a
              href="https://github.com/shoaibmarif"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 hover:underline font-semibold"
            >
              GitHub
            </a>.
          </p>
        </section>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md shadow-amber-500/20 transition-all focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Tile 2048</span>
        </Link>
      </div>
    </article>
  );
};
