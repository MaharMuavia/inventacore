import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(__dirname, '../..');

test('About page contains professional B2B positioning and required sections', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/about/page.tsx'),
    'utf-8'
  );
  assert.ok(fileContent.includes('Building Practical AI Systems for Real Organizations'));
  assert.ok(fileContent.includes('InventaCore AI is a Pakistan-based AI and software engineering company'));
  assert.ok(fileContent.includes('Who We Are'));
  assert.ok(fileContent.includes('What We Build'));
  assert.ok(fileContent.includes('Engineering Process'));
  assert.ok(fileContent.includes('Engineering Principles'));
  assert.ok(fileContent.includes('Talent Development Initiative'));
  assert.ok(!fileContent.includes('100% IP & Code Ownership'));
});

test('Pricing page contains 5 professional engagement models and no student packages', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/pricing/page.tsx'),
    'utf-8'
  );
  assert.ok(fileContent.includes('Flexible Engagement Models for AI and Software Projects'));
  assert.ok(fileContent.includes('AI Discovery & Strategy'));
  assert.ok(fileContent.includes('Prototype or Proof of Concept'));
  assert.ok(fileContent.includes('MVP Development'));
  assert.ok(fileContent.includes('Production AI System'));
  assert.ok(fileContent.includes('Dedicated Engineering Partnership'));
  assert.ok(!fileContent.includes('Starter Plan'));
  assert.ok(!fileContent.includes('Students and Individuals'));
  assert.ok(!fileContent.includes('$2,000'));
});

test('Portfolio data items contain truthfulCategory, status, and no unsupported metrics', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/lib/portfolio-data.ts'),
    'utf-8'
  );
  assert.ok(fileContent.includes('truthfulCategory'));
  assert.ok(fileContent.includes('status'));
  assert.ok(!fileContent.includes('reducing equipment downtime by 15%'));
  assert.ok(!fileContent.includes('Reduced monthly churn by 18%'));
  assert.ok(!fileContent.includes('Reduced stock discrepancies by 95%'));
  assert.ok(!fileContent.includes('Generated $50,000 in annual savings'));
});

test('Footer does not contain student or scholarship tracker links', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/components/landing/footer.tsx'),
    'utf-8'
  );
  assert.ok(!fileContent.includes('/students'));
  assert.ok(!fileContent.includes('/european-scholarships'));
  assert.ok(fileContent.includes('siteConfig.legalName'));
  assert.ok(fileContent.includes('contact@inventacore.org'));
});

test('Redirects in next.config.ts include legacy student routes', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'next.config.ts'),
    'utf-8'
  );
  assert.ok(fileContent.includes("source: '/students'"));
  assert.ok(fileContent.includes("source: '/european-scholarships'"));
});

test('FAQ page is updated with B2B engagement models and no student references', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/faq/page.tsx'),
    'utf-8'
  );
  assert.ok(!fileContent.includes('Starter plan is designed for individuals and students'));
  assert.ok(!fileContent.includes('$2,000'));
  assert.ok(!fileContent.includes('$25,000+'));
  assert.ok(fileContent.includes('Frequently Asked Questions'));
});

test('Blog content contains no student references', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/content/blog-posts.ts'),
    'utf-8'
  );
  assert.ok(!fileContent.includes('Whether you are a student, a startup founder'));
  assert.ok(!fileContent.includes('InventaCore helps students, startups, and businesses'));
});

test('Sitemap excludes redirected student pages', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/sitemap.ts'),
    'utf-8'
  );
  assert.ok(!fileContent.includes('/students'));
  assert.ok(!fileContent.includes('/european-scholarships'));
});

test('Team page contains correct spelling and no Unsplash stock photos', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/team/page.tsx'),
    'utf-8'
  );
  assert.ok(!fileContent.includes('Dr. Fiasal Shabbir'));
  assert.ok(!fileContent.includes('images.unsplash.com'));
  assert.ok(fileContent.includes('Dr. Faisal Shabbir'));
  assert.ok(fileContent.includes('AI and Software Engineering Team | InventaCore AI'));
});

test('Legal copy is contractually safe across CTA and Engineering Standards components', () => {
  const ctaContent = fs.readFileSync(
    path.join(rootDir, 'src/components/landing/cta.tsx'),
    'utf-8'
  );
  assert.ok(!ctaContent.includes('Full code and model IP ownership guaranteed'));
  assert.ok(!ctaContent.includes('We sign NDAs before technical discussions'));

  const portfolioClientContent = fs.readFileSync(
    path.join(rootDir, 'src/components/portfolio/portfolio-client.tsx'),
    'utf-8'
  );
  assert.ok(!portfolioClientContent.includes('Production Engineering Guarantee'));
  assert.ok(portfolioClientContent.includes('Our Engineering Standards'));
});
