'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import {
  Game2048,
  MoveDirection,
  GameState,
  AIHint,
  getBestMove,
  loadStoredBestScore,
  loadStoredStats,
  recordGameFinished,
  recordMove,
  recordGameStart,
  resetStoredStats,
} from '@2048/core';
import { useTheme } from '../hooks/useTheme';
import { useSound } from '../hooks/useSound';
import { useKeyboard } from '../hooks/useKeyboard';
import { useTouchSwipe } from '../hooks/useTouchSwipe';
import { Header } from './Header';
import { Board } from './Board';
import { Controls } from './Controls';
import { GameOverModal } from './GameOverModal';

// Code-split non-critical modal to reduce initial JavaScript bundle size
const StatsModal = dynamic(
  () => import('./StatsModal').then((mod) => mod.StatsModal),
  { ssr: false }
);

interface GameContainerProps {
  initialSize?: number;
  initialAutoPlay?: boolean;
}

export const GameContainer: React.FC<GameContainerProps> = ({
  initialSize = 4,
  initialAutoPlay = false,
}) => {
  const { theme, cycleTheme } = useTheme();
  const { muted, toggleSound, sound } = useSound();

  // Instantiate Game2048 engine (starts with initialSize and 0 best score for SSR determinism)
  const gameRef = useRef<Game2048 | null>(null);
  if (!gameRef.current) {
    gameRef.current = new Game2048(initialSize, 0);
  }
  const game = gameRef.current;

  // React state reflecting engine state
  const [gameState, setGameState] = useState<GameState>(() => game.getState());
  const [hint, setHint] = useState<AIHint | null>(null);
  const [statsOpen, setStatsOpen] = useState(false);
  const [stats, setStats] = useState(() => ({
    gamesPlayed: 0,
    gamesWon: 0,
    bestScore: 0,
    highestTile: 0,
    totalMoves: 0,
  }));
  const [isAutoPlaying, setIsAutoPlaying] = useState(initialAutoPlay);

  // Auto-play interval ref
  const autoPlayTimerRef = useRef<number | null>(null);

  // Sync client storage on mount after initial render
  useEffect(() => {
    const storedBest = loadStoredBestScore(0);
    if (storedBest > 0) {
      game.setBestScore(storedBest);
      setGameState(game.getState());
    }
    setStats(loadStoredStats());
  }, [game]);

  // Adjust board size if initialSize prop changes
  useEffect(() => {
    if (initialSize && initialSize !== game.getState().size) {
      const newState = game.changeSize(initialSize);
      setGameState(newState);
      setHint(null);
    }
  }, [initialSize, game]);

  // Update stats on game won or game over
  useEffect(() => {
    if (gameState.status === 'WON' || gameState.status === 'GAME_OVER') {
      const updated = recordGameFinished(
        gameState.hasWon,
        gameState.score,
        Math.max(...gameState.board.flat()),
        gameState.moveCount
      );
      setStats(updated);

      if (gameState.status === 'WON') {
        sound.playWin();
      } else if (gameState.status === 'GAME_OVER') {
        sound.playGameOver();
      }
    }
  }, [gameState.status, gameState.hasWon, gameState.score, gameState.board, gameState.moveCount, sound]);

  // Clean up temporary absorbed tiles after 160ms slide animation completes
  useEffect(() => {
    const hasMerged = gameState.tiles.some((t) => t.mergedInto);
    if (hasMerged) {
      const timer = window.setTimeout(() => {
        const cleaned = game.cleanUpAbsorbedTiles();
        setGameState(cleaned);
      }, 160);
      return () => clearTimeout(timer);
    }
  }, [gameState.tiles, game]);

  // Execute a move
  const handleMove = useCallback(
    (direction: MoveDirection) => {
      const result = game.move(direction);
      if (result.moved) {
        if (result.scoreGained > 0) {
          sound.playMerge(result.scoreGained);
        } else {
          sound.playMove();
        }
        setGameState(result.state);
        setHint(null);

        // Live stats recording
        const currentHighest = Math.max(...result.state.board.flat());
        const updatedStats = recordMove(result.state.score, currentHighest);
        setStats(updatedStats);
      }
    },
    [game, sound]
  );

  // Undo move
  const handleUndo = useCallback(() => {
    const success = game.undo();
    if (success) {
      sound.playClick();
      setGameState(game.getState());
      setHint(null);
    }
  }, [game, sound]);

  // Start new game
  const handleNewGame = useCallback(() => {
    sound.playClick();
    if (gameState.moveCount > 0) {
      recordGameStart();
      setStats(loadStoredStats());
    }
    const newState = game.startNewGame();
    setGameState(newState);
    setHint(null);
    setIsAutoPlaying(false);
  }, [game, gameState.moveCount, sound]);

  // Continue after 2048 win
  const handleContinueAfterWin = useCallback(() => {
    sound.playClick();
    const newState = game.continueAfterWin();
    setGameState(newState);
  }, [game, sound]);

  // Change board size
  const handleChangeSize = useCallback(
    (newSize: number) => {
      if (newSize === gameState.size) return;
      sound.playClick();
      const newState = game.changeSize(newSize);
      setGameState(newState);
      setHint(null);
      setIsAutoPlaying(false);
    },
    [game, gameState.size, sound]
  );

  // Calculate best AI move hint
  const handleGetHint = useCallback(() => {
    sound.playClick();
    const best = getBestMove(gameState.board, 2);
    setHint(best);
  }, [gameState.board, sound]);

  // Toggle AI auto play mode
  const handleToggleAutoPlay = useCallback(() => {
    sound.playClick();
    setIsAutoPlaying((prev) => !prev);
  }, [sound]);

  // Reset lifetime statistics
  const handleResetStats = useCallback(() => {
    sound.playClick();
    const fresh = resetStoredStats();
    setStats(fresh);
  }, [sound]);

  // Run auto-play loop
  useEffect(() => {
    if (!isAutoPlaying) {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
        autoPlayTimerRef.current = null;
      }
      return;
    }

    if (gameState.status !== 'PLAYING') {
      setIsAutoPlaying(false);
      return;
    }

    autoPlayTimerRef.current = window.setInterval(() => {
      const best = getBestMove(game.getState().board, 2);
      if (best) {
        const result = game.move(best.direction);
        if (result.moved) {
          if (result.scoreGained > 0) sound.playMerge(result.scoreGained);
          setGameState(result.state);
        } else {
          setIsAutoPlaying(false);
        }
      } else {
        setIsAutoPlaying(false);
      }
    }, 180);

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
        autoPlayTimerRef.current = null;
      }
    };
  }, [isAutoPlaying, gameState.status, game, sound]);

  // Keyboard controls listener
  useKeyboard({
    onMove: handleMove,
    onUndo: handleUndo,
    onHint: handleGetHint,
    onRestart: handleNewGame,
    enabled: gameState.status === 'PLAYING',
  });

  // Touch swipe listener on game board
  const touchContainerRef = useTouchSwipe({
    onMove: handleMove,
    enabled: gameState.status === 'PLAYING',
  });

  return (
    <div className="w-full">
      {/* Accessible skip link for keyboard navigation */}
      <a
        href="#game-controls"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-amber-500 focus:text-white focus:rounded-xl focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-300 font-bold text-xs"
      >
        Skip to game controls
      </a>

      {/* Main Header */}
      <Header
        score={gameState.score}
        bestScore={gameState.bestScore}
        theme={theme}
        onThemeCycle={cycleTheme}
        muted={muted}
        onToggleSound={toggleSound}
        onOpenStats={() => setStatsOpen(true)}
        onNewGame={handleNewGame}
      />

      {/* 2048 Game Board */}
      <Board
        tiles={gameState.tiles}
        size={gameState.size}
        touchRef={touchContainerRef}
      />

      {/* Interactive Controls (Undo, AI Hint, Grid Sizes, D-Pad) */}
      <div id="game-controls">
        <Controls
          canUndo={gameState.canUndo}
          onUndo={handleUndo}
          onGetHint={handleGetHint}
          hint={hint}
          size={gameState.size}
          onChangeSize={handleChangeSize}
          onMove={handleMove}
          isAutoPlaying={isAutoPlaying}
          onToggleAutoPlay={handleToggleAutoPlay}
        />
      </div>

      {/* Modals */}
      <GameOverModal
        status={gameState.status}
        score={gameState.score}
        bestScore={gameState.bestScore}
        onRestart={handleNewGame}
        onContinue={handleContinueAfterWin}
      />

      {statsOpen && (
        <StatsModal
          isOpen={statsOpen}
          onClose={() => setStatsOpen(false)}
          stats={stats}
          currentScore={gameState.score}
          currentHighestTile={Math.max(...gameState.board.flat())}
          currentMoves={gameState.moveCount}
          boardSize={gameState.size}
          onResetStats={handleResetStats}
        />
      )}
    </div>
  );
};
