# Academy implementation status

## Phase 0 and Phase 1

| Work | Status | Evidence or dependency |
| --- | --- | --- |
| Repository and infrastructure audit | Tested | Corporate lint, type check, 24 audit tests, and production build passed. |
| Responsive public homepage, planned paths, pricing and Elite curriculum | Tested | Academy lint, type check, production build, six unit tests and seven HTTP smoke tests passed. Chromium checked 1440 px desktop and 390/320 px mobile sizes, navigation, keyboard access, and theme persistence. |
| Canonicals, social metadata, and crawl endpoints | Tested | Smoke tests verified metadata and default noindex under `/academy`. Unit tests covered all three sitemap URLs with indexing enabled. |
| WhatsApp course inquiries and Elite consultation | Tested | Chromium verified the course-specific WhatsApp link and the updated footer and Elite email links. Tests cover draft encoding and the configured WhatsApp number. Live delivery remains unverified. |
| Academy database and server-delivered consultation intake | Not started | An Academy Supabase project is pending. The local Docker engine was unavailable for running a dev database. |
| Consultation conversion analytics | Not started | Add alongside the approved event and privacy model. |
| Public content catalog and remaining public routes | Not started | Publish only when content is ready. Account actions require Phase 2. |
| Hosting and CI | Implemented | Academy build, lint, type checks and test suites passed locally. A hosted GitHub Actions run is unverified. |
| Academy route | Tested | All seven Academy smoke tests passed through the corporate production build on loopback. Chromium also verified Academy navigation and the corporate homepage and pricing page. |
| Static hosting export | Published | All seven HTTP smoke tests passed against the public Netlify deployment, including a direct 200 at the slashless `/academy` path. [Academy deployment](https://inventacore-academy.netlify.app/academy) |
| Existing domain | Published | Vercel serves the corporate site and forwards `/academy` to the Netlify Academy. All seven production smoke tests passed after the homepage rewrite fix. |
| Email buttons | Tested locally | The Academy footer and Elite consultation page show Email buttons with the existing recipient. Lint, type checking, the production build, six unit tests, and seven HTTP smoke tests passed. Production deployment is pending. |
| Typography and motion | Tested locally | Both apps serve Mona Sans and Mona Sans Mono. Chromium verified the fonts, headline animation, reduced-motion behavior, and page widths from 320 to 1440 px. Both production builds passed. The Academy smoke suite includes a check for both font files. Production deployment is pending. |
| Elite colors | Tested locally | The Elite cards and program banner use the Academy theme colors. Title, description, price, and primary button text each exceed a 4.5:1 contrast ratio in both themes. Production deployment is pending. |
| Phases 2–12 | Not started | Acceptance gates are in the implementation plan. |

The first Phase 1 checkpoint is the public site. Continue Phase 1 with a dedicated Supabase development environment, an initial migration, and policy tests for the first persisted workflow. The [architecture](ARCHITECTURE.md) and [implementation plan](IMPLEMENTATION_PLAN.md) record the boundaries and subsequent acceptance gates.
