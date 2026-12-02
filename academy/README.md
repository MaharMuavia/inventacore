# InventaCore Academy

The first Academy build includes a public homepage, the planned learning paths, membership pricing, and the Elite Forward Deployed Engineer curriculum and consultation page.

The intended public address is [inventacore.org/academy](https://inventacore.org/academy). See [deployment](DEPLOYMENT.md) for the corporate routing and hosting setup.

## Run locally

Use Node.js 22.16 or later. From the repository root:

```sh
cd academy
npm ci
npm run dev
```

Open [localhost:9003/academy](http://localhost:9003/academy). The app runs without external accounts. Course inquiries use the published company WhatsApp number by default. Set `ACADEMY_WHATSAPP_NUMBER` in `.env.local` to override the course number and enable Elite WhatsApp consultations. Elite uses the email-draft form when that setting is missing or invalid.

To test the corporate route, keep Academy running and start the corporate app from the repository root in a second PowerShell terminal:

```powershell
cd studio-main
$env:ACADEMY_ORIGIN = 'http://127.0.0.1:9003'
npm run dev
```

Open [localhost:9002/academy](http://localhost:9002/academy).

See the [implementation tracker](IMPLEMENTATION_STATUS.md), [roadmap](IMPLEMENTATION_PLAN.md), [architecture](ARCHITECTURE.md), and [verification commands](TESTING.md).
