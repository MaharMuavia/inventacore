# Internship Certificate Verification

A private-by-link portal that lets anyone confirm an InventaCore AI internship
certificate is genuine, and see the project the intern built.

## URLs

- `/verify` — landing page; enter a serial to look one up.
- `/verify/<serial>` — the verification record for one certificate
  (e.g. `/verify/INV-INT-2026-0101`). Matches the "Verify at
  inventacore.org/verify" line printed on the certificate.
- `/certificates/<serial>.html` — the print-ready, downloadable certificate
  (opens full-screen, has a "Download / Print (PDF)" button).
- `/verify/qr/<serial>.svg` — the unique QR code (encodes the verify URL),
  shown on the verify page and embedded in the certificate.

## Data — single source of truth

All certificate content lives in [`src/content/certificates.json`](../src/content/certificates.json).
Both the Next.js app and the certificate generator read it, so there is one
place to edit.

- The app reads it through [`src/lib/certificates.ts`](../src/lib/certificates.ts)
  (`allCertificates`, `getCertificate(serial)`, `allSerials()`).
- Each certificate has a `projects` array with **one or two** projects
  (`title`, `category`, `summary`, `features`, `tech`, `status`, `liveUrl`).
  Content was sourced from the two intern submission sheets (a project build
  and a business-automation challenge). Nine interns submitted both; one
  submitted a single project.
- **Serials are secret**: `INV-INT-2026-XXXX-XXXX` (cryptographically random
  hex), so certificates cannot be enumerated by guessing sequential numbers.

## Regenerating certificates + QR codes

The downloadable certificates and QR SVGs are committed static assets. Run the
generator whenever `certificates.json` changes:

```bash
python scripts/build_certificates.py
```

It fills [`scripts/certificate.base.html`](../scripts/certificate.base.html)
(the approved design) per intern and writes:

- `public/certificates/<serial>.html`
- `public/verify/qr/<serial>.svg`

QR codes are produced from the Python `qrcode` library's module matrix and
rendered as SVG (no runtime/external calls). The build has a test that each QR
encodes its own verify URL.

## Privacy (unlisted)

Verification pages are reachable by link/QR but are **not** discoverable:

- `noindex, nofollow` metadata on `/verify` and `/verify/<serial>`.
- Disallowed in both robots outputs
  ([`src/app/robots.ts`](../src/app/robots.ts) and next-sitemap).
- Excluded from the sitemap ([`next-sitemap.config.js`](../next-sitemap.config.js)).
- Not linked from the site nav or footer.

## Adding or changing an intern

1. Edit `src/content/certificates.json` (keep serials unique and secret,
   format `INV-INT-2026-XXXX-XXXX`; generate with
   `python -c "import secrets;print('INV-INT-2026-%s-%s'%(secrets.token_hex(2).upper(),secrets.token_hex(2).upper()))"`).
2. Run `python scripts/build_certificates.py`.
3. `npm test` (validates data + generated assets) and `npm run build`.

> Changing a serial changes that certificate's URL and QR code, so only do it
> deliberately. Delete the old `public/certificates/<old>.html` and
> `public/verify/qr/<old>.svg` when a serial changes.
