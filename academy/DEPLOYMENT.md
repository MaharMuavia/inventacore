# Academy deployment

The Academy production address is [inventacore.org/academy](https://inventacore.org/academy). The existing corporate project serves the public hostname and routes the Academy path to its own app deployment.

The Vercel CLI confirmed that the `inventa-core` team owns the domain and uses the Hobby plan. Academy is a commercial project, so deployment requires a hosting plan that permits commercial use. [Vercel Terms of Service](https://vercel.com/legal/terms)

## Corporate routing and Academy deployment

1. Deploy Academy as a separate app. For a Git-based Vercel deployment from `MaharMuavia/inventacore`, set **Root Directory** to `academy`. The deployment branch must include the Academy files. [Vercel monorepo setup](https://vercel.com/docs/monorepos)
2. Use Node.js 22 and deploy the app using `npm ci` and `npm run build`. Verify that its stable deployment URL serves `/academy` and its static assets.
3. In the corporate Vercel project's production environment, set `ACADEMY_ORIGIN` to the Academy deployment's HTTPS origin, such as `https://inventacore-academy.vercel.app`. Use only the origin. Redeploy the corporate app with this setting and the rewrite. [Next.js external rewrites](https://nextjs.org/docs/15/app/api-reference/config/next-config-js/rewrites#rewriting-to-an-external-url)
4. Verify `/academy`, `/academy/pricing`, and the Elite program under `inventacore.org`. Check the Academy canonical URLs, JavaScript, styles, sitemap, and social share image. Verify the corporate homepage and pricing page on the same host.

For a direct CLI deployment of the local app, run Vercel from the `academy` directory and use a standalone Academy project with that directory as its upload root. The upload rules exclude local environment files, dependencies, and build output. [Vercel CLI deployments](https://vercel.com/docs/cli/deploy)

## Environment settings

| Setting | Behavior |
| --- | --- |
| `ACADEMY_ORIGIN` | Corporate app build setting. The separate Academy HTTPS origin. An unset value leaves the Academy rewrite disabled. Local integration accepts an HTTP loopback origin. |
| `ACADEMY_ENABLE_INDEXING` | Defaults to off. Set to `true` after public launch approval. Vercel previews remain noindex. |
| `ACADEMY_WHATSAPP_NUMBER` | Optional server-side build setting. A valid international number with a leading `+` enables Elite WhatsApp consultations and overrides the course inquiry number. With a missing or invalid value, courses use the published company number and Elite uses the email draft form. |

Rebuild the affected app when changing its settings. The corporate app owns `/robots.txt`. After enabling indexing, submit [the Academy sitemap](https://inventacore.org/academy/sitemap.xml). Deployment configuration for the Academy database, transactional email provider, payments, and monitoring is pending.
