export interface GameModeConfig {
  id: string;
  name: string;
  h1: string;
  shortName: string;
  size: number;
  slug: string;
  path: string;
  title: string;
  description: string;
  keywords: string[];
  badge: string;
  tips: string;
  category: 'Game Modes' | 'AI Tools';
  initialAutoPlay?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: 'Tile 2048',
  legalName: 'Tile 2048 Web Application',
  url: 'https://tile2048.netlify.app',
  defaultTitle: 'Tile 2048 — Play Classic 2048 Online Free with AI Hints & Undo',
  titleTemplate: '%s — Tile 2048',
  defaultDescription:
    'Play Tile 2048 online for free. Slide tiles, merge numbers, and reach the 2048 tile! Featuring AI hints, unlimited undo, 3x3 to 6x6 grids, dark mode, and offline play.',
  author: 'Shoaib M. Arif',
  authorUrl: 'https://shoaibarif.vercel.app/',
  githubUrl: 'https://github.com/shoaibmarif',
  linkedinUrl: 'https://www.linkedin.com/in/shoaibmarif/',
  themeColor: '#090d16',
  ogImage: 'https://tile2048.netlify.app/og-image.png',
  locale: 'en_US',
};

export const GAME_MODES: Record<string, GameModeConfig> = {
  '4x4': {
    id: '4x4',
    name: '4x4 Classic 2048',
    h1: 'Tile 2048 — Classic 4x4 Puzzle',
    shortName: '4x4 Classic',
    size: 4,
    slug: '4x4',
    path: '/mode/4x4',
    title: 'Play 4x4 Classic 2048 Game Online — Free AI Hints & Undo',
    description:
      'Play the original classic 4x4 Tile 2048 online for free. Merge matching numbers to reach 2048 with Expectimax AI hints, instant undo, and dark mode.',
    keywords: [
      '2048 classic',
      'play 2048',
      '4x4 2048',
      'original 2048 game',
      '2048 number puzzle',
      'free 2048 online',
      'sliding tile game',
    ],
    badge: 'Classic Mode',
    tips: 'Anchor your highest-value tile in one fixed corner and build a descending snake pattern along the edges.',
    category: 'Game Modes',
  },
  '3x3': {
    id: '3x3',
    name: '3x3 Mini Speed 2048',
    h1: '3x3 Mini Speed 2048 Grid',
    shortName: '3x3 Mini',
    size: 3,
    slug: '3x3',
    path: '/mode/3x3',
    title: '3x3 2048 Mini Speed Grid — Intense Compact Number Puzzle',
    description:
      'Challenge yourself with 3x3 2048 Mini Speed Grid. Fast-paced compact puzzle requiring razor-sharp calculations and zero mistakes. Play free online with AI hints.',
    keywords: [
      '3x3 2048',
      'mini 2048',
      'speed 2048',
      'compact 2048',
      'hard 2048 game',
      '3x3 number puzzle',
      'difficult 2048',
    ],
    badge: 'Hard Challenge',
    tips: 'With only 9 total cells, free board space is critical. Prioritize immediate merges to avoid getting boxed into a dead end.',
    category: 'Game Modes',
  },
  '5x5': {
    id: '5x5',
    name: '5x5 Expanded 2048',
    h1: '5x5 Expanded 2048 Board',
    shortName: '5x5 Expanded',
    size: 5,
    slug: '5x5',
    path: '/mode/5x5',
    title: '5x5 Expanded 2048 Game Online — Reach 4096 and 8192 Free',
    description:
      'Play 5x5 Expanded 2048 with 25 cells. Enjoy extra maneuverability to reach higher tile milestones like 4096, 8192, and 16384 with AI assistance and unlimited undo.',
    keywords: [
      '5x5 2048',
      'expanded 2048',
      '2048 5x5 grid',
      'reach 4096',
      'reach 8192',
      'large 2048 board',
      'endurance 2048',
    ],
    badge: 'Endurance Mode',
    tips: 'Use the extra rows to build parallel merge pipelines. Aiming for 4096 and 8192 becomes much more achievable.',
    category: 'Game Modes',
  },
  '6x6': {
    id: '6x6',
    name: '6x6 Giant 2048',
    h1: '6x6 Giant 2048 Mega Grid',
    shortName: '6x6 Giant',
    size: 6,
    slug: '6x6',
    path: '/mode/6x6',
    title: '6x6 Giant 2048 Grid — Epic Large Scale Number Puzzle',
    description:
      'Play the massive 6x6 Giant 2048 grid online. 36 cells of epic strategy designed for reaching 16384, 32768, and 65536 with AI move suggestions and smooth animations.',
    keywords: [
      '6x6 2048',
      'giant 2048',
      'huge 2048 board',
      'mega 2048',
      'reach 16384',
      '32768 tile game',
      'maximum 2048 grid',
    ],
    badge: 'Mega Grid',
    tips: 'Anchor your mega tiles along the entire bottom edge to establish an unbroken domino cascade pattern.',
    category: 'Game Modes',
  },
  'ai-solver': {
    id: 'ai-solver',
    name: '2048 AI Solver & Auto-Play',
    h1: '2048 AI Solver & Heuristic Analyzer',
    shortName: 'AI Solver',
    size: 4,
    slug: 'ai-solver',
    path: '/mode/ai-solver',
    title: '2048 AI Solver & Auto-Play — Free In-Browser Move Analyzer',
    description:
      'Watch Expectimax AI play 2048 or get real-time move recommendations. Free mathematical heuristic solver running 100% locally in your browser with zero latency.',
    keywords: [
      '2048 solver',
      '2048 ai',
      '2048 bot',
      'expectimax 2048',
      'auto play 2048',
      'best 2048 move helper',
      '2048 algorithm',
    ],
    badge: 'AI Analyzer',
    tips: 'The Expectimax heuristic evaluates board monotonicity, smoothness, corner anchoring, and empty cell flexibility across multiple future move permutations.',
    category: 'AI Tools',
    initialAutoPlay: true,
  },
};

export const ALL_MODES = Object.values(GAME_MODES);

export const FAQS: FAQItem[] = [
  {
    question: 'How do you play 2048?',
    answer:
      'Use your arrow keys, WASD, or swipe on mobile to slide all tiles in one of four directions: Up, Down, Left, or Right. When two tiles with the same number touch, they merge into one with double the value (e.g., 2 + 2 = 4). Your goal is to create a tile with the number 2048!',
  },
  {
    question: 'What is the best strategy to win 2048?',
    answer:
      'The proven winning strategy is the Corner Strategy: pick one corner (such as bottom-left or top-left) and build your highest-value tile there. Never move away from that corner. Maintain a descending snake pattern (e.g. 1024, 512, 256, 128) across your main row.',
  },
  {
    question: 'Can you keep playing after reaching the 2048 tile?',
    answer:
      'Yes! When you reach the 2048 tile, you can click "Keep Playing" to aim for 4096, 8192, 16384, or even 131,072!',
  },
  {
    question: 'How does the AI Hint work?',
    answer:
      'The AI solver runs an Expectimax evaluation in your browser. It calculates the monotonicity, smoothness, corner anchoring, and empty cell flexibility across multiple future move permutations to suggest the optimal direction.',
  },
  {
    question: 'Is 2048 100% free and private?',
    answer:
      'Yes, this version of 2048 runs 100% in your browser using local computation. No accounts, cookies, or personal tracking are required.',
  },
];
