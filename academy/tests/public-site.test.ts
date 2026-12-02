import assert from 'node:assert/strict';
import test from 'node:test';
import { buildConsultationEmail, buildWhatsAppUrl, consultationLimits, courseInquiryMessage } from '../src/lib/consultation';
import { isIndexingEnabled } from '../src/lib/site';
import sitemap from '../src/app/sitemap';

test('a configured international number opens WhatsApp with the Elite consultation message', () => {
  const result = buildWhatsAppUrl(' +923266890766 ');
  assert.ok(result);
  const url = new URL(result);
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/923266890766');
  const message = url.searchParams.get('text');
  assert.match(message ?? '', /^Hello InventaCore Academy,/);
  assert.match(message ?? '', /Forward Deployed Engineer — Elite Professional Program/);
  assert.match(message ?? '', /admission requirements, personalized mentorship/);
});

test('missing and malformed consultation numbers select the fallback', () => {
  for (const value of [undefined, '', '  ', '03266890766', '+0123456789', '+92326-689-0766', '+92326689?text=x', '+9232668907660000']) {
    assert.equal(buildWhatsAppUrl(value), null, String(value));
  }
});

test('a course inquiry link keeps the course message when the number is overridden', () => {
  const result = buildWhatsAppUrl('+12025550123', courseInquiryMessage);
  assert.ok(result);
  const url = new URL(result);
  assert.equal(url.pathname, '/12025550123');
  assert.match(url.searchParams.get('text') ?? '', /AI courses.*learning paths.*prerequisites.*enroll/);
});

test('the fallback builds a draft with encoded user input and a fixed recipient', () => {
  const result = buildConsultationEmail({
    name: '  Visitor & Learning  ',
    question: ' Does the curriculum cover testing?\n&bcc=example@example.org ',
  });
  assert.ok(result);
  const url = new URL(result);
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, 'inventacoreai@gmail.com');
  assert.equal(url.searchParams.size, 2);
  assert.equal(url.searchParams.get('subject'), 'InventaCore Academy Elite consultation');
  assert.match(url.searchParams.get('body') ?? '', /Does the curriculum cover testing\?\n&bcc=example@example\.org/);
  assert.ok(url.searchParams.get('body')?.endsWith('Visitor & Learning'));
});

test('the consultation draft rejects whitespace-only and overlong details', () => {
  for (const data of [
    { name: ' ', question: 'What are the prerequisites?' },
    { name: 'Visitor', question: '  ' },
    { name: 'A'.repeat(consultationLimits.name + 1), question: 'What are the prerequisites?' },
    { name: 'Visitor', question: 'A'.repeat(consultationLimits.question + 1) },
  ]) {
    assert.equal(buildConsultationEmail(data), null);
  }
});

test('indexing is opt-in and hosted previews stay out of search', (t) => {
  const original = { ACADEMY_ENABLE_INDEXING: process.env.ACADEMY_ENABLE_INDEXING, VERCEL_ENV: process.env.VERCEL_ENV };
  t.after(() => {
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  delete process.env.ACADEMY_ENABLE_INDEXING;
  delete process.env.VERCEL_ENV;
  assert.equal(isIndexingEnabled(), false);
  assert.deepEqual(sitemap(), []);
  process.env.ACADEMY_ENABLE_INDEXING = 'true';
  assert.equal(isIndexingEnabled(), true);
  process.env.VERCEL_ENV = 'preview';
  assert.equal(isIndexingEnabled(), false);
  process.env.VERCEL_ENV = 'production';
  assert.equal(isIndexingEnabled(), true);
  assert.deepEqual(sitemap(), [
    { url: 'https://inventacore.org/academy' },
    { url: 'https://inventacore.org/academy/pricing' },
    { url: 'https://inventacore.org/academy/programs/forward-deployed-engineer' },
  ]);
});
