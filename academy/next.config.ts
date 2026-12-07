import type { NextConfig } from 'next';
import { academy } from './src/lib/site';

const nextConfig: NextConfig = {
  agentRules: false,
  basePath: academy.basePath,
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
  ...(process.env.ACADEMY_STATIC_EXPORT === 'true' && {
    output: 'export',
    distDir: `out${academy.basePath}`,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
