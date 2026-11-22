import React from 'react';
import { GameContainer } from '../components/GameContainer';
import { ModeNav } from '../components/ModeNav';
import { HowToPlay } from '../components/HowToPlay';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-zinc-100 flex flex-col justify-between selection:bg-amber-400 selection:text-black">
      <div className="w-full px-4 pt-6 pb-8 flex-1">
        <main id="main-content" className="w-full">
          {/* Interactive Game: Board, Header, Controls, Modals */}
          <GameContainer initialSize={4} />

          {/* Internal Linking: Game Modes & AI Tools */}
          <ModeNav currentSlug="4x4" />

          {/* Educational & Strategy Guide */}
          <HowToPlay gridSize={4} />

          {/* Interactive FAQ Accordion */}
          <FaqSection />
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
