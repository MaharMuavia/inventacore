# Academy testing

Run from `academy/`:

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run test:smoke
```

Unit tests exercise consultation input validation, URL generation, and indexing policy. The smoke suite starts the production build on an ephemeral loopback port and checks page content, navigation, prefixed assets, canonicals, sitemap, and consultation mode. Run both build and smoke commands with the same exported values for `ACADEMY_ENABLE_INDEXING`, `VERCEL_ENV`, and `ACADEMY_WHATSAPP_NUMBER` when testing configured behavior.

To run the same suite through the corporate app, build and start the corporate app with `ACADEMY_ORIGIN` pointing at a running Academy build. Set `ACADEMY_SMOKE_ORIGIN` to the corporate server's origin in the test shell before running `npm run test:smoke`.

Check desktop and mobile rendering, keyboard navigation, theme persistence, curriculum disclosure controls, and the email fallback in a browser. Test links and draft generation without sending live inquiries.

## Academy CI

The workflow runs the same commands on Node.js 22 for Academy changes. The job uses repository read access.
