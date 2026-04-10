import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/free-consultation/thank-you'],
    },
    sitemap: 'https://inventacore.org/sitemap.xml',
  };
}
