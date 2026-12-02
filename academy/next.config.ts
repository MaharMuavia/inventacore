import type { NextConfig } from 'next';
import { academy } from './src/lib/site';

const nextConfig: NextConfig = {
  agentRules: false,
  basePath: academy.basePath,
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
};

export default nextConfig;
