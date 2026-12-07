import type { NextConfig } from 'next';
import path from 'path';

const CANONICAL_DOMAIN = 'https://inventacore.org';
const ACADEMY_ROOT = '/academy';
const ACADEMY_NESTED_ROUTE = '/academy/:path+';

function academyOrigin(): string | null {
  const configured = process.env.ACADEMY_ORIGIN?.trim();
  if (!configured) return null;

  const invalidOrigin = 'ACADEMY_ORIGIN must be a separate HTTPS origin, or an HTTP loopback origin for local development.';
  let url: URL;
  try {
    url = new URL(configured);
  } catch {
    throw new Error(invalidOrigin);
  }

  const localHttp = url.protocol === 'http:' && ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
  const corporateHost = ['inventacore.org', 'www.inventacore.org'].includes(url.hostname);
  if ((url.protocol !== 'https:' && !localHttp) || corporateHost || url.href !== `${url.origin}/`) {
    throw new Error(invalidOrigin);
  }
  return url.origin;
}

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  trailingSlash: false,
  async rewrites() {
    const origin = academyOrigin();
    if (!origin) return [];

    // The static origin redirects /academy/ to /academy.
    return [
      { source: ACADEMY_ROOT, destination: `${origin}${ACADEMY_ROOT}` },
      { source: ACADEMY_NESTED_ROUTE, destination: `${origin}${ACADEMY_NESTED_ROUTE}` },
    ];
  },
  async redirects() {
    return [
      // Legacy Service Route Redirects
      {
        source: '/services/ai-llm-tools',
        destination: '/services/generative-ai-development',
        permanent: true,
      },
      {
        source: '/services/machine-learning',
        destination: '/services/machine-learning-development',
        permanent: true,
      },
      {
        source: '/services/data-analysis',
        destination: '/services/data-analytics',
        permanent: true,
      },
      {
        source: '/services/inventory-sales-system',
        destination: '/services/custom-software-development',
        permanent: true,
      },
      {
        source: '/services/website-development',
        destination: '/services/custom-software-development',
        permanent: true,
      },
      // Legacy Student & Scholarship Redirects
      {
        source: '/students',
        destination: '/team',
        permanent: true,
      },
      {
        source: '/european-scholarships',
        destination: '/about',
        permanent: true,
      },
      // Collapse www to the apex domain for all protocols.
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'host',
            value: 'www\\.inventacore\\.org',
          },
        ],
        destination: `${CANONICAL_DOMAIN}/:path*`,
        permanent: true,
      },
      // Enforce HTTPS on the apex domain.
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'host',
            value: 'inventacore\\.org',
          },
          {
            type: 'header',
            key: 'x-forwarded-proto',
            value: 'http',
          },
        ],
        destination: `${CANONICAL_DOMAIN}/:path*`,
        permanent: true,
      },
      // Catch any remaining HTTP traffic (e.g., behind proxies without host header matching).
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-forwarded-proto',
            value: 'http',
          },
        ],
        destination: `${CANONICAL_DOMAIN}/:path*`,
        permanent: true,
      },
    ];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'idvxgezfhhhosycrotcy.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      }
    ],
  },
};

export default nextConfig;
