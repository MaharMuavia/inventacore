import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import nextConfig from '../../next.config';

const rootDir = path.resolve(__dirname, '../..');

const corporateTestOrigin = process.env.CORPORATE_TEST_ORIGIN;

test('the corporate header opens the Academy on the same origin', {
  skip: corporateTestOrigin ? false : 'Set CORPORATE_TEST_ORIGIN to a running corporate site with the Academy mounted.',
}, async () => {
  const homepage = await fetch(new URL('/', corporateTestOrigin), { signal: AbortSignal.timeout(10_000) });
  assert.equal(homepage.status, 200);
  const header = (await homepage.text()).match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
  assert.ok(header, 'Corporate homepage has a header');
  const href = header.match(/<a\b[^>]*\bhref="([^"]+)"[^>]*>\s*Academy\s*<\/a>/)?.[1];
  assert.equal(href, '/academy');
  const academy = await fetch(new URL(href, homepage.url), { signal: AbortSignal.timeout(10_000) });
  assert.equal(academy.status, 200);
  assert.equal(new URL(academy.url).origin, new URL(homepage.url).origin);
  assert.match(await academy.text(), /rel="canonical" href="https:\/\/inventacore\.org\/academy"/);
});

test('the corporate contact endpoint rejects an empty submission', {
  skip: corporateTestOrigin ? false : 'Set CORPORATE_TEST_ORIGIN to a running corporate site.',
}, async () => {
  const response = await fetch(new URL('/api/contact', corporateTestOrigin), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}',
    redirect: 'error',
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { success: false, error: 'Please complete the contact form with valid details.' });
});

test('the Academy rewrite forwards only the Academy namespace to its configured origin', async (t) => {
  const original = process.env.ACADEMY_ORIGIN;
  t.after(() => {
    if (original === undefined) delete process.env.ACADEMY_ORIGIN;
    else process.env.ACADEMY_ORIGIN = original;
  });

  delete process.env.ACADEMY_ORIGIN;
  assert.deepEqual(await nextConfig.rewrites?.(), []);
  for (const origin of ['http://127.0.0.1:9003', 'https://academy-build.example.com']) {
    process.env.ACADEMY_ORIGIN = ` ${origin}/ `;
    assert.deepEqual(await nextConfig.rewrites?.(), [
      { source: '/academy', destination: `${origin}/academy` },
      { source: '/academy/:path+', destination: `${origin}/academy/:path+` },
    ]);
  }

  for (const origin of [
    'not an origin',
    'https://inventacore.org',
    'https://www.inventacore.org',
    'https://academy-build.example.com/academy',
    'https://name:password@academy-build.example.com',
    'https://academy-build.example.com?token=example',
    'http://academy-build.example.com',
  ]) {
    process.env.ACADEMY_ORIGIN = origin;
    await assert.rejects(async () => nextConfig.rewrites?.(), /ACADEMY_ORIGIN/);
  }
});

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

test('Homepage contains Clear Deliverable Ownership and updated metadata', () => {
  const pageContent = fs.readFileSync(
    path.join(rootDir, 'src/app/page.tsx'),
    'utf-8'
  );
  assert.ok(pageContent.includes('Custom AI Development Company | InventaCore AI'));
  assert.ok(!pageContent.includes('AI Agents & Machine Learning'));

  const whyChooseContent = fs.readFileSync(
    path.join(rootDir, 'src/components/landing/why-choose-us.tsx'),
    'utf-8'
  );
  assert.ok(whyChooseContent.includes('Clear Deliverable Ownership'));
  assert.ok(!whyChooseContent.includes('Full Code & Model Ownership'));
  assert.ok(!whyChooseContent.includes('You maintain 100% IP ownership'));
});

test('Pricing page contains updated title, H1, intro text, and no student packages', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/pricing/page.tsx'),
    'utf-8'
  );
  assert.ok(fileContent.includes('AI Development Pricing & Engagement Models | InventaCore AI'));
  assert.ok(fileContent.includes('AI Development Engagement Models'));
  assert.ok(fileContent.includes('Clear engagement models and custom estimates'));
  assert.ok(fileContent.includes('Use-case validation'));
  assert.ok(!fileContent.includes('Starter Plan'));
  assert.ok(!fileContent.includes('Students and Individuals'));
  assert.ok(!fileContent.includes('$2,000'));
});

test('Portfolio data items contain truthfulCategory, status, getResultHeading helper, and no unsupported metrics', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/lib/portfolio-data.ts'),
    'utf-8'
  );
  assert.ok(fileContent.includes('getResultHeading'));
  assert.ok(fileContent.includes('truthfulCategory'));
  assert.ok(fileContent.includes('status'));
  assert.ok(fileContent.includes('Provided centralized visibility into regional sales and marketing performance.'));
  assert.ok(fileContent.includes('Designed a risk-scoring workflow suitable for CRM integration.'));
  assert.ok(!fileContent.includes('reducing equipment downtime by 15%'));
  assert.ok(!fileContent.includes('Reduced monthly churn by 18%'));
  assert.ok(!fileContent.includes('Reduced stock discrepancies by 95%'));
  assert.ok(!fileContent.includes('Generated $50,000 in annual savings'));
});

test('Portfolio page and components use approved intro copy and classification-aware headings', () => {
  const clientContent = fs.readFileSync(
    path.join(rootDir, 'src/components/portfolio/portfolio-client.tsx'),
    'utf-8'
  );
  assert.ok(clientContent.includes('Explore selected client engagements, internal products, technical prototypes, data platforms, machine learning systems, and custom software projects.'));
  assert.ok(!clientContent.includes('Explore commercial AI engineering projects'));

  const landingPortfolioContent = fs.readFileSync(
    path.join(rootDir, 'src/components/landing/portfolio.tsx'),
    'utf-8'
  );
  assert.ok(landingPortfolioContent.includes('Explore selected AI products, prototypes, and engineering projects.'));
});

test('Footer does not contain student or scholarship tracker links', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/components/landing/footer.tsx'),
    'utf-8'
  );
  assert.ok(!fileContent.includes('/students'));
  assert.ok(!fileContent.includes('/european-scholarships'));
  assert.ok(fileContent.includes('siteConfig.legalName'));
  assert.match(fileContent, /<EmailLinkButton\b[^]*?>\s*Email\s*<\/EmailLinkButton>/);
  assert.doesNotMatch(fileContent, /contact@inventacore\.org/);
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

test('Blog content and metadata contain no student references and use InventaCore AI branding', () => {
  const blogPostsContent = fs.readFileSync(
    path.join(rootDir, 'src/content/blog-posts.ts'),
    'utf-8'
  );
  assert.ok(!blogPostsContent.includes('Whether you are a student, a startup founder'));
  assert.ok(!blogPostsContent.includes('InventaCore helps students, startups, and businesses'));

  const blogPageContent = fs.readFileSync(
    path.join(rootDir, 'src/app/blog/page.tsx'),
    'utf-8'
  );
  assert.ok(blogPageContent.includes('Practical insights on AI agents, LLM applications, machine learning systems, data engineering, and intelligent automation for founders and technology teams.'));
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

test('Team page founder profile uses Mahar Muavia, custom image URL, and vercel portfolio link', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/team/page.tsx'),
    'utf-8'
  );
  assert.ok(fileContent.includes('Mahar Muavia'));
  assert.ok(fileContent.includes('https://idvxgezfhhhosycrotcy.supabase.co/storage/v1/object/public/uploads/mahi%20suit.jpeg'));
  assert.ok(fileContent.includes('https://muavia-potfolio-beta.vercel.app/'));
});

test('Legal copy is contractually safe across CTA, Engineering Standards, and Terms components', () => {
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

  const termsContent = fs.readFileSync(
    path.join(rootDir, 'src/app/terms-of-service/page.tsx'),
    'utf-8'
  );
  assert.ok(termsContent.includes('Terms of Service | InventaCore AI'));
  assert.ok(termsContent.includes('Intellectual Property &amp; Deliverables'));
});

test('All schema areaServed values use [PK, International] instead of Worldwide/Global', () => {
  const files = [
    'src/app/layout.tsx',
    'src/app/about/page.tsx',
    'src/app/free-consultation/page.tsx',
    'src/app/services/page.tsx',
    'src/app/services/ai-llm-tools/page.tsx',
    'src/app/services/data-analysis/page.tsx',
    'src/app/services/inventory-sales-system/page.tsx',
    'src/app/services/machine-learning/page.tsx',
    'src/app/services/website-development/page.tsx',
  ];
  for (const file of files) {
    const content = fs.readFileSync(path.join(rootDir, file), 'utf-8');
    assert.ok(
      !content.includes("areaServed: 'Worldwide'") && !content.includes("areaServed: 'Global'"),
      `${file} still uses Worldwide or Global in areaServed`
    );
    assert.ok(
      content.includes("areaServed: ['PK', 'International']"),
      `${file} missing areaServed: ['PK', 'International']`
    );
  }
});

test('Team page uses neutral titles (no Senior prefix) and factual bios', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/team/page.tsx'),
    'utf-8'
  );
  assert.ok(!fileContent.includes("role: 'Senior Data Scientist'"));
  assert.ok(!fileContent.includes("role: 'AI Systems Engineer'"));
  assert.ok(!fileContent.includes("role: 'Web App Developer'"));
  assert.ok(!fileContent.includes("role: 'Full Stack & AI Solutions Developer'"));
  assert.ok(!fileContent.includes("role: 'Web Developer'"));
  assert.ok(fileContent.includes("role: 'Data Scientist'"));
  assert.ok(fileContent.includes("role: 'AI Engineer'"));
  assert.ok(fileContent.includes("role: 'Frontend Developer'"));
  assert.ok(fileContent.includes("role: 'Full-Stack Developer'"));
});

test('Contact page uses neutral delivery claims without worldwide/global language', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/contact/page.tsx'),
    'utf-8'
  );
  assert.ok(!fileContent.includes('delivery worldwide'));
  assert.ok(!fileContent.includes('Serving clients globally'));
  assert.ok(fileContent.includes('Remote-first project delivery'));
  assert.ok(fileContent.includes('Remote-first AI company based in Islamabad'));
});

test('Pricing page NDA text uses updated contractually safe wording', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/pricing/page.tsx'),
    'utf-8'
  );
  assert.ok(!fileContent.includes('Mutual NDAs available before technical discussions'));
  assert.ok(fileContent.includes('Mutual NDAs are available when confidential technical, commercial, or data-related information needs to be shared.'));
});

test('Portfolio data getResultHeading handles Open-Source Project case', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/lib/portfolio-data.ts'),
    'utf-8'
  );
  assert.ok(fileContent.includes("case 'Open-Source Project'"));
  assert.ok(fileContent.includes("return 'Implementation Result'"));
});

test('Sitemap includes portfolio detail routes', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/app/sitemap.ts'),
    'utf-8'
  );
  assert.ok(fileContent.includes('allProjects'));
  assert.ok(fileContent.includes('portfolio/${project.slug}'));
});

test('Hero uses neutral language without worldwide or production-ready claims', () => {
  const fileContent = fs.readFileSync(
    path.join(rootDir, 'src/components/landing/hero.tsx'),
    'utf-8'
  );
  assert.ok(!fileContent.includes('for organizations worldwide'));
  assert.ok(!fileContent.includes('production-ready'));
  assert.ok(fileContent.includes('for startups and organizations'));
});

const INTERN_NAMES = [
  'Musfirah Ather',
  'Fajar Khalid',
  'Sumra Ahsan',
  'Muhammad Mudassar',
  'Muhammad Hanzala Asif',
  'Umer Akbar',
  'Manaal Pervaiz',
  'Kinza Chaudhary',
  'Aiman Zahoor',
  'Kashan Haider',
];

const REQUIRED_CERT_FIELDS = [
  'serial',
  'name',
  'university',
  'certTrack',
  'duration',
  'issued',
  'projects',
];

const REQUIRED_PROJECT_FIELDS = [
  'title',
  'category',
  'summary',
  'features',
  'tech',
  'status',
];

function readCertificates(): Array<Record<string, unknown>> {
  return JSON.parse(
    fs.readFileSync(path.join(rootDir, 'src/content/certificates.json'), 'utf-8')
  );
}

test('Certificate data covers all interns with unique secret serials and required fields', () => {
  const certs = readCertificates();
  assert.equal(certs.length, INTERN_NAMES.length);

  const serials = new Set(certs.map(c => String(c.serial)));
  assert.equal(serials.size, certs.length, 'serials must be unique');

  const names = certs.map(c => String(c.name));
  for (const intern of INTERN_NAMES) {
    assert.ok(names.includes(intern), `missing certificate for ${intern}`);
  }

  for (const cert of certs) {
    // Secret serial: INV-INT-2026-XXXX-XXXX (random hex), never sequential.
    assert.match(
      String(cert.serial),
      /^INV-INT-2026-[0-9A-F]{4}-[0-9A-F]{4}$/,
      `${String(cert.serial)} is not a valid secret serial`
    );
    for (const field of REQUIRED_CERT_FIELDS) {
      const value = cert[field];
      assert.ok(
        value !== undefined && value !== null && value !== '',
        `${String(cert.serial)} is missing "${field}"`
      );
    }

    const projects = cert.projects as Array<Record<string, unknown>>;
    assert.ok(
      Array.isArray(projects) && projects.length >= 1 && projects.length <= 2,
      `${String(cert.serial)} must have 1–2 projects`
    );
    for (const project of projects) {
      for (const field of REQUIRED_PROJECT_FIELDS) {
        const value = project[field];
        assert.ok(
          value !== undefined && value !== null && value !== '',
          `${String(cert.serial)} project is missing "${field}"`
        );
      }
      assert.ok(
        Array.isArray(project.features) &&
          (project.features as unknown[]).length > 0,
        `${String(cert.serial)} project "${String(project.title)}" has no features`
      );
      assert.ok(
        Array.isArray(project.tech) && (project.tech as unknown[]).length > 0,
        `${String(cert.serial)} project "${String(project.title)}" has no tech`
      );
    }
  }

  // Every remaining intern submitted two projects.
  const twoProjectCount = certs.filter(
    c => (c.projects as unknown[]).length === 2
  ).length;
  assert.equal(
    twoProjectCount,
    certs.length,
    'every intern should have two projects'
  );
});

test('Each certificate has a downloadable HTML and a QR encoding its verify URL', () => {
  const certs = readCertificates();
  for (const cert of certs) {
    const serial = String(cert.serial);
    assert.ok(
      fs.existsSync(path.join(rootDir, `public/certificates/${serial}.html`)),
      `missing downloadable certificate for ${serial}`
    );
    const svgPath = path.join(rootDir, `public/verify/qr/${serial}.svg`);
    assert.ok(fs.existsSync(svgPath), `missing QR code for ${serial}`);
    const svg = fs.readFileSync(svgPath, 'utf-8');
    assert.ok(svg.trimStart().startsWith('<svg'));
    assert.ok(
      svg.includes(`/verify/${serial}`),
      `QR for ${serial} does not encode its verify URL`
    );
  }
});

test('Verification routes are unlisted (robots disallow + sitemap exclude)', () => {
  const robots = fs.readFileSync(
    path.join(rootDir, 'src/app/robots.ts'),
    'utf-8'
  );
  assert.ok(robots.includes("'/verify'"));
  assert.ok(robots.includes("'/certificates/'"));

  const sitemap = fs.readFileSync(
    path.join(rootDir, 'next-sitemap.config.js'),
    'utf-8'
  );
  assert.ok(sitemap.includes("'/verify'"));

  const verifyPage = fs.readFileSync(
    path.join(rootDir, 'src/app/verify/[serial]/page.tsx'),
    'utf-8'
  );
  assert.ok(verifyPage.includes('index: false'));
});
