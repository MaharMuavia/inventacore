import type { MetadataRoute } from 'next';
import { academyUrl, isIndexingEnabled, publicPaths } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return isIndexingEnabled() ? publicPaths.map((path) => ({ url: academyUrl(path).href })) : [];
}
