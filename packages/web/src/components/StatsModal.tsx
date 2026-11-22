'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { X, Trophy, Hash, RotateCcw, Flame, CheckCircle, Activity } from 'lucide-react';
import { GameStats } from '@2048/core';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: GameStats;
  currentScore: number;
  currentHighestTile: number;
  currentMoves: number;
  boardSize: number;
  onResetStats?: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  isOpen,
  onClose,
  stats,
  currentScore,
  currentHighestTile,
  currentMoves,
  boardSize,
  onResetStats,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  // Handle escape key to dismiss
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  // Games played accounts for any started games or stored count
  const effectiveGamesPlayed = Math.max(stats.gamesPlayed, currentMoves > 0 ? 1 : 0);
  const winRate =
    effectiveGamesPlayed > 0
      ? Math.round((stats.gamesWon / effectiveGamesPlayed) * 100)
      : 0;

  const allTimeHighestTile = Math.max(stats.highestTile, currentHighestTile);
  const allTimeBestScore = Math.max(stats.bestScore, currentScore);

  const getTileBg = (val: number) => {
    switch (val) {
      case 2:
        return 'bg-[#eee4da] text-[#776e65]';
      case 4:
        return 'bg-[#ede0c8] text-[#776e65]';
      case 8:
        return 'bg-[#f2b179] text-white';
      case 16:
        return 'bg-[#f59563] text-white';
      case 32:
        return 'bg-[#f67c5f] text-white';
      case 64:
        return 'bg-[#f65e3b] text-white';
      case 128:
      case 256:
      case 512:
        return 'bg-[#edcf72] text-white shadow-amber-500/30';
      case 1024:
      case 2048:
        return 'bg-[#edc22e] text-white shadow-amber-400/50';
      default:
        return val > 2048
          ? 'bg-gradient-to-tr from-purple-600 to-pink-600 text-white'
          : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200';
    }
  };

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    if (onResetStats) {
      onResetStats();
      setConfirmReset(false);
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="stats-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md p-6 sm:p-7 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h2 id="stats-modal-title" className="text-xl font-black text-slate-900 dark:text-white">
              Lifetime Statistics
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close statistics"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top 4 KPI Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {/* Games Played */}
          <div className="p-3.5 bg-slate-100/80 dark:bg-slate-800/60 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              {effectiveGamesPlayed.toLocaleString()}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-0.5">
              Played
            </span>
          </div>

          {/* Win Rate */}
          <div className="p-3.5 bg-slate-100/80 dark:bg-slate-800/60 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
              {winRate}%
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-0.5">
              Win Rate
            </span>
          </div>

          {/* All-Time Best Score */}
          <div className="p-3.5 bg-slate-100/80 dark:bg-slate-800/60 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-black text-amber-500">
              {allTimeBestScore.toLocaleString()}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-0.5">
              Best Score
            </span>
          </div>

          {/* Games Won */}
          <div className="p-3.5 bg-slate-100/80 dark:bg-slate-800/60 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-black text-indigo-500">
              {stats.gamesWon.toLocaleString()}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-0.5">
              Victories
            </span>
          </div>
        </div>

        {/* Detailed Records List */}
        <div className="space-y-3 mb-6 bg-slate-50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-700/40">
          {/* Highest Tile Reached */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="font-medium">Highest Tile Reached</span>
            </div>
            {allTimeHighestTile > 0 ? (
              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-black shadow-sm ${getTileBg(
                  allTimeHighestTile
                )}`}
              >
                {allTimeHighestTile}
              </span>
            ) : (
              <span className="text-slate-400 text-xs">None</span>
            )}
          </div>

          {/* Total Moves Executed */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Activity className="w-4 h-4 text-indigo-400" />
              <span className="font-medium">Total Moves Executed</span>
            </div>
            <span className="font-bold text-slate-900 dark:text-slate-100">
              {stats.totalMoves.toLocaleString()}
            </span>
          </div>

          {/* Current Grid Size */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Hash className="w-4 h-4 text-slate-400" />
              <span className="font-medium">Active Board Size</span>
            </div>
            <span className="font-bold text-slate-900 dark:text-slate-100">
              {boardSize}x{boardSize}
            </span>
          </div>
        </div>

        {/* Reset Actions */}
        {onResetStats && (
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            {confirmReset ? (
              <div className="w-full flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-rose-500">Confirm reset?</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleResetClick}
                    className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-500 hover:bg-rose-600 text-white focus-visible:ring-2 focus-visible:ring-rose-400 shadow-sm"
                  >
                    Yes, Reset
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={handleResetClick}
                className="min-h-[44px] flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-500 transition-colors focus-visible:ring-2 focus-visible:ring-rose-500 rounded px-2"
                title="Reset all recorded statistics"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Statistics</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-amber-500/20 transition-all focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
