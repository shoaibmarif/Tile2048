import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react';
import { GAME_MODES, ALL_MODES, FAQS } from '../../../config/seo';
import {
  generateModeMetadata,
  generateBreadcrumbSchema,
  generateWebApplicationSchema,
  generateFaqSchema,
} from '../../../utils/seo';
import { GameContainer } from '../../../components/GameContainer';
import { Breadcrumbs } from '../../../components/Breadcrumbs';
import { ModeNav } from '../../../components/ModeNav';
import { HowToPlay } from '../../../components/HowToPlay';
import { FaqSection } from '../../../components/FaqSection';
import { Footer } from '../../../components/Footer';

interface ModePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_MODES.map((mode) => ({
    slug: mode.slug,
  }));
}

export async function generateMetadata({ params }: ModePageProps): Promise<Metadata> {
  const { slug } = await params;
  const mode = GAME_MODES[slug];
  if (!mode) return {};
  return generateModeMetadata(mode);
}

export default async function ModePage({ params }: ModePageProps) {
  const { slug } = await params;
  const mode = GAME_MODES[slug];

  if (!mode) {
    notFound();
  }

  const breadcrumbs = [
    { name: 'Modes', path: '/sitemap' },
    { name: mode.name, path: mode.path },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const webAppSchema = generateWebApplicationSchema(mode);
  const faqSchema = generateFaqSchema(FAQS);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-zinc-100 flex flex-col justify-between selection:bg-amber-400 selection:text-black">
      {/* Structured Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="w-full px-4 pt-4 pb-8 flex-1">
        <main id="main-content" className="w-full">
          {/* Breadcrumb Navigation */}
          <Breadcrumbs items={breadcrumbs} />

          {/* Mode Title & Badge */}
          <div className="w-full max-w-lg mx-auto mb-3 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20 mb-1.5">
              <span>{mode.badge}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              {mode.h1}
            </h2>
          </div>

          {/* Interactive Game: Board, Header, Controls, Modals */}
          <GameContainer
            initialSize={mode.size}
            initialAutoPlay={mode.initialAutoPlay}
          />

          {/* Internal Linking: Mode Selector */}
          <ModeNav currentSlug={mode.slug} />

          {/* Educational & Strategy Guide with Custom Mode Tips */}
          <HowToPlay customTips={mode.tips} gridSize={mode.size} />

          {/* Interactive FAQ Accordion */}
          <FaqSection />
        </main>
      </div>

      {/* Footer */}
      <Footer showReturnLink={true} />
    </div>
  );
}
