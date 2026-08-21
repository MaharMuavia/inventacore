import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/free-consultation/thank-you',
          '/custom-quote/thank-you',
          '/_next/',
          '/verify',
          '/certificates/',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
    ],
    sitemap: 'https://inventacore.org/sitemap.xml',
    host: 'https://inventacore.org',
  };
}
