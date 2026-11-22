'use client';

import React, { useEffect, useCallback } from 'react';
import { Trophy, Frown, RotateCcw, Play } from 'lucide-react';
import { GameStatus } from '@2048/core';

interface GameOverModalProps {
  status: GameStatus;
  score: number;
  bestScore: number;
  onRestart: () => void;
  onContinue: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  status,
  score,
  bestScore,
  onRestart,
  onContinue,
}) => {
  const isWon = status === 'WON';
  const isGameOver = status === 'GAME_OVER';

  // Dynamically load confetti only when winning to preserve minimal initial JS bundle
  useEffect(() => {
    if (isWon) {
      import('canvas-confetti')
        .then((confettiModule) => {
          const fireConfetti = confettiModule.default || confettiModule;
          fireConfetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#edc22e', '#f59e0b', '#10b981', '#6366f1'],
          });
        })
        .catch(() => {});
    }
  }, [isWon]);

  // Handle escape key to continue or dismiss
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isWon) onContinue();
      }
    },
    [isWon, onContinue]
  );

  useEffect(() => {
    if (isWon || isGameOver) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isWon, isGameOver, handleKeyDown]);

  if (!isWon && !isGameOver) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-over-title"
      aria-describedby="game-over-description"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="w-full max-w-sm p-6 sm:p-8 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center max-h-[90vh] overflow-y-auto">
        {isWon ? (
          <>
            <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center mb-4 shadow-inner">
              <Trophy className="w-8 h-8" />
            </div>
            <h2 id="game-over-title" className="text-3xl font-black text-slate-900 dark:text-white mb-2">
              You Win!
            </h2>
            <p id="game-over-description" className="text-slate-600 dark:text-slate-400 text-sm mb-6">
              Incredible! You reached the coveted <strong className="text-amber-500">2048 tile</strong>. Would you like to chase even higher numbers?
            </p>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center mb-4 shadow-inner">
              <Frown className="w-8 h-8" />
            </div>
            <h2 id="game-over-title" className="text-3xl font-black text-slate-900 dark:text-white mb-2">
              Game Over!
            </h2>
            <p id="game-over-description" className="text-slate-600 dark:text-slate-400 text-sm mb-6">
              No more valid moves left on the grid. Better luck on the next run!
            </p>
          </>
        )}

        <div className="w-full grid grid-cols-2 gap-3 mb-6">
          <div className="p-3 bg-slate-100 dark:bg-slate-800/60 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Final Score</span>
            <span className="text-xl font-black text-slate-800 dark:text-slate-100">{score.toLocaleString()}</span>
          </div>
          <div className="p-3 bg-slate-100 dark:bg-slate-800/60 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
            <span className="text-[10px] uppercase font-bold text-amber-500 block mb-0.5">Best Score</span>
            <span className="text-xl font-black text-slate-800 dark:text-slate-100">{bestScore.toLocaleString()}</span>
          </div>
        </div>

        <div className="w-full flex flex-col gap-2.5">
          {isWon && (
            <button
              onClick={onContinue}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-bold text-sm shadow-md shadow-amber-500/20 transition-all focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Keep Playing</span>
            </button>
          )}
          <button
            onClick={onRestart}
            className={`w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-all focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none ${
              isWon
                ? 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200'
                : 'bg-amber-500 hover:bg-amber-600 active:scale-95 text-white shadow-md shadow-amber-500/20'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    </div>
  );
};
