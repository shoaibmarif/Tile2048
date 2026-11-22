import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import '../index.css';

// Self-host Google Fonts locally at build time for optimal Core Web Vitals (zero layout shift, no render-blocking requests)
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const viewport: Viewport = {
  themeColor: '#090d16',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5, // WCAG 2.2: allow user scaling for accessibility
  userScalable: true,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://tile2048.netlify.app'),
  title: {
    default: 'Tile 2048 — Play Classic 2048 Online Free with AI Hints & Undo',
    template: '%s — Tile 2048',
  },
  description:
    'Play Tile 2048 online for free. Slide tiles, merge numbers, and reach the 2048 tile! Featuring AI hints, unlimited undo, 3x3 to 6x6 grids, dark mode, and offline play.',
  keywords: [
    'Tile 2048',
    '2048',
    '2048 game',
    'play 2048',
    '2048 puzzle',
    '2048 online',
    '2048 unblocked',
    '2048 classic',
    'tile game',
    'number puzzle',
    'sliding block puzzle',
    '2048 solver',
    'expectimax 2048',
  ],
  authors: [{ name: 'Shoaib M. Arif', url: 'https://shoaibarif.vercel.app/' }],
  creator: 'Shoaib M. Arif',
  publisher: 'Tile 2048',
  alternates: {
    canonical: 'https://tile2048.netlify.app/',
  },
  openGraph: {
    type: 'website',
    url: 'https://tile2048.netlify.app/',
    title: 'Tile 2048 — Play Classic 2048 Online Free with AI Hints & Undo',
    description:
      'Play Tile 2048 online for free. Slide tiles, merge numbers, and reach the 2048 tile! Featuring AI hints, unlimited undo, 3x3 to 6x6 grids, dark mode, and offline play.',
    siteName: 'Tile 2048',
    locale: 'en_US',
    images: [
      {
        url: 'https://tile2048.netlify.app/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Tile 2048 game preview banner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tile 2048 — Play Classic 2048 Online Free with AI Hints & Undo',
    description:
      'Play Tile 2048 online for free. Slide tiles, merge numbers, and reach the 2048 tile! Featuring AI hints, unlimited undo, 3x3 to 6x6 grids, dark mode, and offline play.',
    images: ['https://tile2048.netlify.app/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://tile2048.netlify.app/#website',
      name: 'Tile 2048',
      alternateName: [
        'Tile 2048 Online',
        '2048 Game',
        '2048 Classic',
        'Play 2048',
        '2048 App',
      ],
      url: 'https://tile2048.netlify.app/',
      inLanguage: 'en-US',
      description:
        'Free, open-source 2048 puzzle game with undo, AI hints, multiple board sizes (3x3 to 6x6), dark mode, and offline play.',
      image: 'https://tile2048.netlify.app/icon-512.png',
      publisher: {
        '@type': 'Organization',
        name: 'Tile 2048',
        url: 'https://tile2048.netlify.app/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://tile2048.netlify.app/favicon-96x96.png',
          width: 96,
          height: 96,
        },
      },
      author: {
        '@type': 'Person',
        name: 'Shoaib M. Arif',
        url: 'https://shoaibarif.vercel.app/',
        sameAs: [
          'https://github.com/shoaibmarif/',
          'https://www.linkedin.com/in/shoaibmarif/',
        ],
      },
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://tile2048.netlify.app/#webapp',
      name: 'Tile 2048',
      url: 'https://tile2048.netlify.app/',
      image: 'https://tile2048.netlify.app/icon-512.png',
      applicationCategory: 'GameApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript. Requires HTML5.',
      author: {
        '@type': 'Person',
        name: 'Shoaib M. Arif',
        url: 'https://shoaibarif.vercel.app/',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://tile2048.netlify.app/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do you play 2048?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Use your arrow keys, WASD, or swipe on mobile to slide all tiles in one of four directions: Up, Down, Left, or Right. When two tiles with the same number touch, they merge into one with double the value (e.g., 2 + 2 = 4). Your goal is to create a tile with the number 2048!',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the best strategy to win 2048?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The proven winning strategy is the Corner Strategy: pick one corner (such as bottom-left or top-left) and build your highest-value tile there. Never move away from that corner. Maintain a descending snake pattern (e.g. 1024, 512, 256, 128) across your main row.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you keep playing after reaching the 2048 tile?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Yes! When you reach the 2048 tile, you can click 'Keep Playing' to aim for 4096, 8192, 16384, or even 131,072!",
          },
        },
        {
          '@type': 'Question',
          name: 'Is 2048 100% free and private?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, this version of 2048 runs 100% in your browser using local computation. No accounts, ads, or personal tracking are required.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) - loaded afterInteractive so it never blocks FCP/LCP */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FGD52VQR87"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FGD52VQR87');
          `}
        </Script>
        {/* Rule B: Site Name & WebApp Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-zinc-100 min-h-screen antialiased selection:bg-amber-400 selection:text-black`}>
        {/* WCAG Skip to Main Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-amber-500 focus:text-white focus:rounded-xl focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-amber-300 font-bold text-xs"
        >
          Skip to main content
        </a>

        {/* Rule C: Zero-FOUC Pre-Rendered <noscript> SEO Block for Googlebot */}
        <noscript>
          <div
            style={{
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              padding: '32px 24px',
              maxWidth: '900px',
              margin: '0 auto',
              lineHeight: 1.6,
              color: '#1e293b',
            }}
          >
            <h1
              style={{
                fontSize: '2.25rem',
                fontWeight: 800,
                marginBottom: '12px',
                color: '#0f172a',
              }}
            >
              Tile 2048 — Free Online Classic Number Puzzle
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#475569', marginBottom: '24px' }}>
              Welcome to Tile 2048, the ultimate web version of the iconic{' '}
              <strong>2048 puzzle game</strong>. Join matching numbered tiles, slide
              strategically across the grid, and reach the coveted{' '}
              <strong>2048 tile</strong>. Featuring AI move solver hints, undo support,
              multiple grid sizes (3x3, 4x4, 5x5, 6x6), dark mode, and offline
              gameplay.
            </p>
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                marginTop: '32px',
                marginBottom: '12px',
                color: '#0f172a',
              }}
            >
              How to Play 2048
            </h2>
            <ol style={{ paddingLeft: '20px', color: '#334155', marginBottom: '24px' }}>
              <li>
                <strong>Swipe or Arrow Keys</strong>: Move all tiles on the grid in any
                of the four cardinal directions: Up, Down, Left, or Right.
              </li>
              <li>
                <strong>Merge Identical Numbers</strong>: When two tiles with identical
                numbers collide, they merge into one with double the value (2 + 2 = 4, 4
                + 4 = 8, 8 + 8 = 16... up to 2048).
              </li>
              <li>
                <strong>Spawn Mechanics</strong>: After each move, a new tile (valued 2
                or 4) randomly appears in an empty cell.
              </li>
              <li>
                <strong>Winning & Continuing</strong>: You win when a 2048 tile is
                created. Click &quot;Keep Playing&quot; to chase 4096, 8192, and beyond!
              </li>
            </ol>
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                marginTop: '32px',
                marginBottom: '12px',
                color: '#0f172a',
              }}
            >
              Master Strategies for High Scores
            </h2>
            <ul style={{ paddingLeft: '20px', color: '#334155', marginBottom: '24px' }}>
              <li>
                <strong>The Corner Anchor</strong>: Keep your highest-value tile locked
                in one fixed corner (e.g. bottom-left).
              </li>
              <li>
                <strong>Monotonic Rows</strong>: Organize each row in decreasing order
                leading directly toward your corner.
              </li>
              <li>
                <strong>Minimize Dangerous Moves</strong>: Avoid swiping in the
                direction that pulls your highest tile away from its designated corner.
              </li>
              <li>
                <strong>Keep Spaces Open</strong>: Prioritize moves that consolidate and
                clear open spaces to prevent premature game over.
              </li>
            </ul>
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                marginTop: '32px',
                marginBottom: '12px',
                color: '#0f172a',
              }}
            >
              Frequently Asked Questions
            </h2>
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f172a' }}>
                Is there an AI solver?
              </h3>
              <p style={{ color: '#475569' }}>
                Yes! This application includes an in-browser Expectimax heuristic solver
                that calculates and suggests the mathematically highest expected value
                move.
              </p>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f172a' }}>
                Does it work on mobile?
              </h3>
              <p style={{ color: '#475569' }}>
                Yes, the game is fully optimized for touch drag gestures on iOS Safari,
                Android Chrome, and all tablets.
              </p>
            </div>
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
