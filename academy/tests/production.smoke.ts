import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import { join } from 'node:path';
import { after, before, test } from 'node:test';

let server: ChildProcess | undefined;
let origin: string;

before(async () => {
  if (process.env.ACADEMY_SMOKE_ORIGIN) {
    origin = new URL(process.env.ACADEMY_SMOKE_ORIGIN).origin;
    return;
  }

  origin = await new Promise<string>((resolve, reject) => {
    const next = join(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');
    const child = spawn(process.execPath, [next, 'start', '--hostname', '127.0.0.1', '--port', '0'], {
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });
    server = child;
    let output = '';
    child.stdout.on('data', (chunk: Buffer) => {
      output += chunk.toString();
      const local = output.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
      if (local && output.includes('Ready in')) resolve(local);
    });
    child.stderr.on('data', (chunk: Buffer) => { output += chunk.toString(); });
    child.once('error', reject);
    child.once('exit', (code) => reject(new Error(`Next.js exited with code ${code}\n${output}`)));
  });
}, { timeout: 25_000 });

after(() => { server?.kill(); });

async function open(path: string) {
  const url = new URL(path === '/' ? basePath : `${basePath}${path}`, origin);
  try {
    return await fetch(url, { signal: AbortSignal.timeout(10_000) });
  } catch (error) {
    throw new Error(`Could not load ${url.href}`, { cause: error instanceof Error ? error.cause ?? error : error });
  }
}

const elitePath = '/programs/forward-deployed-engineer';
const basePath = '/academy';
const publicUrl = 'https://inventacore.org/academy';
const indexingEnabled = process.env.ACADEMY_ENABLE_INDEXING === 'true' &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');

test('the production homepage, pricing page, and Elite page render with their own canonical URLs', async () => {
  const pages = [
    { path: '/', heading: 'The Future Belongs', content: 'Agentic AI Engineering' },
    { path: '/pricing', heading: 'Academy memberships', content: 'PKR 8,500' },
    { path: elitePath, heading: 'Become the Engineer', content: 'Enterprise Capstone and Professional Preparation' },
  ];

  for (const page of pages) {
    const response = await open(page.path);
    assert.equal(response.status, 200, page.path);
    assert.equal(response.redirected, false, `Unexpected redirect from ${page.path} to ${response.url}`);
    const html = await response.text();
    assert.ok(html.includes(`<h1>${page.heading}`), page.path);
    assert.ok(html.includes(page.content), page.path);
    const canonical = page.path === '/' ? publicUrl : `${publicUrl}${page.path}`;
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`), page.path);
    assert.ok(html.includes(`property="og:url" content="${canonical}"`), page.path);
    assert.ok(html.includes(`name="robots" content="${indexingEnabled ? 'index, follow' : 'noindex, nofollow'}"`), page.path);
    for (const attribute of ['property="og:image"', 'name="twitter:image"']) {
      const href = html.match(new RegExp(`${attribute} content="([^"]+)"`))?.[1];
      assert.ok(href, `${page.path} ${attribute}`);
      const image = new URL(href);
      assert.equal(image.origin + image.pathname, `${publicUrl}/opengraph-image`);
    }
    assert.match(html, /<a[^>]+href="mailto:inventacoreai@gmail\.com"[^>]*>Email<\/a>/, page.path);
    assert.doesNotMatch(html, />\s*inventacoreai@gmail\.com\s*</, page.path);
  }
});

test('Academy navigation and assets resolve under the mounted path', async () => {
  const html = await (await open('/')).text();
  for (const path of [basePath, `${basePath}/pricing`, `${basePath}${elitePath}`]) {
    assert.ok(html.includes(`href="${path}"`), path);
  }

  for (const pattern of [
    /href="(\/academy\/_next\/static\/[^"]+\.css)"/,
    /src="(\/academy\/_next\/static\/[^"]+\.js)"/,
    /href="(\/academy\/icon\.png[^"]*)"/,
    /src="(\/academy\/_next\/(?:image\?[^"]+|static\/media\/[^"]+\.png))"/,
  ]) {
    const asset = html.match(pattern)?.[1];
    assert.ok(asset, String(pattern));
    const result = await open(asset.slice(basePath.length).replaceAll('&amp;', '&'));
    assert.equal(result.status, 200, asset);
    assert.doesNotMatch(result.headers.get('content-type') ?? '', /text\/html/);
  }
});

test('the learning paths section links to WhatsApp with a course inquiry', async () => {
  const html = await (await open('/')).text();
  const section = html.match(/<section[^>]*id="learning-paths"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.match(section, /Course inquiries on WhatsApp/);
  const href = section.match(/href="(https:\/\/wa\.me\/[^"]+)"/)?.[1];
  assert.ok(href);
  const url = new URL(href);
  const number = process.env.ACADEMY_WHATSAPP_NUMBER?.trim();
  const expectedNumber = number && /^\+[1-9]\d{7,14}$/.test(number) ? number.slice(1) : '923266890766';
  assert.equal(url.pathname, `/${expectedNumber}`);
  assert.match(url.searchParams.get('text') ?? '', /AI courses.*learning paths.*prerequisites.*enroll/);
});

test('the Academy stylesheet references two served local font files', async () => {
  const html = await (await open('/')).text();
  const stylesheets = [...html.matchAll(/href="(\/academy\/_next\/static\/[^"]+\.css)"/g)];
  assert.ok(stylesheets.length);
  const fonts = new Set<string>();

  for (const [, stylesheet] of stylesheets) {
    const css = await open(stylesheet.slice(basePath.length));
    assert.equal(css.status, 200, stylesheet);
    for (const [, href] of (await css.text()).matchAll(/url\(["']?([^)"']+\.woff2)["']?\)/g)) {
      const url = new URL(href, css.url);
      assert.equal(url.origin, origin);
      assert.match(url.pathname, /^\/academy\/_next\/static\/media\//);
      fonts.add(url.pathname);
    }
  }
  assert.equal(fonts.size, 2);

  for (const path of fonts) {
    const response = await open(path.slice(basePath.length));
    assert.equal(response.status, 200, path);
    assert.equal(Buffer.from(await response.arrayBuffer()).toString('ascii', 0, 4), 'wOF2', path);
  }
});

test('the pricing page presents all three monthly memberships and a separate Elite price', async () => {
  const html = await (await open('/pricing')).text();
  for (const copy of ['PKR 0', 'PKR 3,500', 'PKR 8,500', 'Price on Request']) {
    assert.ok(html.includes(copy), copy);
  }
  assert.ok(html.includes(`href="${basePath}${elitePath}"`));
});

test('the Elite page chooses the currently configured consultation channel', async () => {
  const html = await (await open(elitePath)).text();
  const number = process.env.ACADEMY_WHATSAPP_NUMBER?.trim();
  if (number && /^\+[1-9]\d{7,14}$/.test(number)) {
    assert.ok(html.includes(`href="https://wa.me/${number.slice(1)}?text=`));
    assert.ok(html.includes('Discuss on WhatsApp'));
    assert.ok(!html.includes('Open email draft'));
  } else {
    assert.ok(html.includes('id="consultation"'));
    const consultation = html.match(/<section[^>]*id="consultation"[^>]*>[\s\S]*?<\/section>/)?.[0];
    assert.ok(consultation);
    assert.match(consultation, /<a[^>]+href="mailto:inventacoreai@gmail\.com"[^>]*>Email<\/a>/);
    assert.ok(html.includes('Open email draft'));
    assert.ok(!html.includes('href="https://wa.me/'));
  }
});

test('the mounted XML sitemap and social share image are served', async () => {
  const [sitemapResponse, imageResponse] = await Promise.all([
    open('/sitemap.xml'), open('/opengraph-image'),
  ]);
  for (const response of [sitemapResponse, imageResponse]) assert.equal(response.status, 200, response.url);
  const sitemap = await sitemapResponse.text();
  assert.match(sitemapResponse.headers.get('content-type') ?? '', /xml/);
  for (const path of ['/', '/pricing', elitePath]) {
    const canonical = path === '/' ? publicUrl : `${publicUrl}${path}`;
    assert.equal(sitemap.includes(`<loc>${canonical}</loc>`), indexingEnabled);
  }
  assert.equal(imageResponse.headers.get('content-type'), 'image/png');
  assert.ok((await imageResponse.arrayBuffer()).byteLength > 1000);
});

test('unimplemented public routes return a 404', async () => {
  const response = await open('/sign-in');
  assert.equal(response.status, 404);
});
