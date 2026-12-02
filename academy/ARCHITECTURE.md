# Academy architecture

The repository has two Next.js apps. `studio-main/` serves the B2B corporate site. `academy/` owns the education product and its public, student, and administrative interfaces.

## Repository audit

- Corporate routes, redirects, metadata, marketing components and certificate verification are in `studio-main/`. Its root layout includes corporate analytics and widgets and defaults to a dark theme.
- The corporate Vercel configuration installs and builds from `studio-main/`. Its redirects send HTTP traffic to the corporate domain. The corporate app forwards `/academy` and its descendants to the Academy deployment through `ACADEMY_ORIGIN`.
- Academy uses the same App Router, strict TypeScript, Tailwind, Lucide and Space Grotesk foundation. It uses Next.js 16.4.6 and bundles the font locally. The corporate app has its own lockfile.
- Academy uses webpack for development and production builds. Turbopack failed to start its PostCSS worker in the Windows sandbox.
- The corporate Supabase setup grants the anonymous role read access to its messages table and write access to a public uploads bucket. These rules are a repository finding. Live policies were unverified. Academy requires its own Supabase project and private storage policies before collecting student or payment data.
- The corporate production build currently skips its internal lint and type gates. Both standalone corporate checks passed during the audit. Academy's CI runs both explicitly.

## Application boundaries

- App Router pages and reusable UI in `src/app` and `src/components` render the public experience. Typed editorial data in `src/content` describes the planned membership offers and curriculum.
- Each future transactional feature will own its application service, validation and data access in the Academy app. Authenticated requests will check role and entitlement server-side. Postgres policies will enforce record access independently.
- Standard membership entitlements and Elite enrollment will be checked independently. When billing is added, persist price versions, use them for recorded transactions and derive available plan offers from the authoritative catalog.
- Use environments dedicated to Academy, versioned SQL migrations, and RLS tests. Do not run Academy migrations against the corporate database.
- Academy builds with a `/academy` base path, so navigation, assets, and public metadata share the same URL prefix. Academy deploys independently and shares the corporate browser origin. Account work must account for shared origin storage and use Academy-specific cookie names and paths.
- Preview indexing is disabled by default. The corporate app serves root `robots.txt`, and Academy serves `/academy/sitemap.xml`.

[Vercel project roots](https://vercel.com/docs/monorepos), [Next.js base path](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath), [Next.js rewrites](https://nextjs.org/docs/15/app/api-reference/config/next-config-js/rewrites), [Supabase migrations](https://supabase.com/docs/guides/local-development/database-migrations).
