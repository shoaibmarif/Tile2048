import type { Metadata } from 'next';
import { GameModeConfig, SITE_CONFIG } from '../config/seo';

/**
 * Generates technical SEO metadata compliant with Google guidelines
 */
export function generateModeMetadata(mode: GameModeConfig): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}${mode.path}`;

  return {
    title: mode.title,
    description: mode.description,
    keywords: mode.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: mode.title,
      description: mode.description,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: SITE_CONFIG.ogImage,
          width: 1200,
          height: 630,
          alt: `${mode.name} - Tile 2048`,
        },
      ],
      locale: SITE_CONFIG.locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: mode.title,
      description: mode.description,
      images: [SITE_CONFIG.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

/**
 * Generates Schema.org BreadcrumbList structured data
 */
export function generateBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

/**
 * Generates Schema.org WebApplication / SoftwareApplication structured data
 */
export function generateWebApplicationSchema(mode?: GameModeConfig) {
  const appUrl = mode ? `${SITE_CONFIG.url}${mode.path}` : SITE_CONFIG.url;
  const appName = mode ? `${mode.name} — ${SITE_CONFIG.name}` : SITE_CONFIG.name;
  const description = mode ? mode.description : SITE_CONFIG.defaultDescription;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${appUrl}#webapp`,
    name: appName,
    url: appUrl,
    image: `${SITE_CONFIG.url}/icon-512.png`,
    applicationCategory: 'GameApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    description,
    author: {
      '@type': 'Person',
      name: SITE_CONFIG.author,
      url: SITE_CONFIG.authorUrl,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

/**
 * Generates Schema.org FAQPage structured data
 */
export function generateFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_CONFIG.url}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
