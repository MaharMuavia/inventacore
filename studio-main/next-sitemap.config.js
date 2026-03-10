/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://inventacore.org',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 7000,
  exclude: ['/api/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      'https://inventacore.org/sitemap.xml',
    ],
    transformRobotsTxt: async () =>
      'User-agent: *\nAllow: /\nSitemap: https://inventacore.org/sitemap.xml',
  },
}
