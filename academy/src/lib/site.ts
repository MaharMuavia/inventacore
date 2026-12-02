import type { Metadata } from 'next';

const parentUrl = 'https://inventacore.org';
const basePath = '/academy';

export const academy = {
  name: 'InventaCore Academy',
  basePath,
  url: `${parentUrl}${basePath}`,
  parentUrl,
  email: 'inventacoreai@gmail.com',
  courseInquiryWhatsApp: '+923266890766',
  elitePath: '/programs/forward-deployed-engineer',
  tagline: "Don't Just Learn AI. Build With It.",
  description: 'Build practical AI products and develop professional engineering skills through continuous, project-based learning.',
} as const;

export const publicPaths = ['/', '/pricing', academy.elitePath] as const;
type PublicPath = typeof publicPaths[number];

export function academyUrl(path: `/${string}`): URL {
  return new URL(path === '/' ? academy.url : `${academy.url}${path}`);
}

export function isIndexingEnabled(): boolean {
  return process.env.ACADEMY_ENABLE_INDEXING === 'true' &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
}

export function createPageMetadata(path: PublicPath, title: string, description: string): Metadata {
  const url = academyUrl(path);
  const fullTitle = `${title} | ${academy.name}`;
  const image = { url: academyUrl('/opengraph-image'), width: 1200, height: 630, alt: academy.name };

  return {
    title: fullTitle,
    description,
    // A URL object makes Next.js resolve the route pathname, which omits the base path.
    alternates: { canonical: url.href },
    openGraph: {
      type: 'website',
      title: fullTitle,
      description,
      url,
      siteName: academy.name,
      locale: 'en_PK',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  };
}
