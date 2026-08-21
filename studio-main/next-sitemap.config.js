/** @type {import('next-sitemap').IConfig} */
const siteUrl = 'https://inventacore.org';

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,
  trailingSlash: false,
  exclude: ['/api/*', '/verify', '/verify/*'],
  transform: async (_, path) => ({
    loc: `${siteUrl}${path}`,
    changefreq: 'weekly',
    priority: 0.7,
    lastmod: new Date().toISOString(),
  }),
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/verify', '/certificates/'],
      },
    ],
    additionalSitemaps: [`${siteUrl}/sitemap.xml`],
  },
};
