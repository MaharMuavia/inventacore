import type { MetadataRoute } from 'next';
import { academyUrl, isIndexingEnabled, publicPaths } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return isIndexingEnabled() ? publicPaths.map((path) => ({ url: academyUrl(path).href })) : [];
}
