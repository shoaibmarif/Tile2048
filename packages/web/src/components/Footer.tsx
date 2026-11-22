import React from 'react';
import Link from 'next/link';

interface FooterProps {
  showReturnLink?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ showReturnLink = false }) => {
  return (
    <footer className="w-full py-6 px-4 border-t border-slate-200 dark:border-slate-800/80 text-center text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>
          © 2026 Tile 2048 by{' '}
          <a
            href="https://shoaibarif.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-500 hover:underline font-semibold"
          >
            Shoaib M. Arif
          </a>
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/shoaibmarif/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shoaibmarif/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            LinkedIn
          </a>
          <Link
            href="/privacy"
            className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            Privacy
          </Link>
          <Link
            href="/sitemap"
            className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            Sitemap
          </Link>
          {showReturnLink && (
            <Link
              href="/"
              className="text-amber-500 hover:underline font-semibold"
            >
              Return to Tile 2048
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
};
