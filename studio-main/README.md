# InventaCore (Next.js + Supabase)

## Local development

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` and add:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
GEMINI_API_KEY=your-gemini-api-key
```

3. Run Supabase SQL setup from `supabase/setup.sql`.

4. Start dev server:
```bash
npm run dev
```

## Deploy on Vercel

1. Push this project to GitHub/GitLab/Bitbucket.
2. In Vercel, create a new project and import this repo.
3. Framework preset: `Next.js` (auto-detected).
4. Add environment variables in Vercel project settings:
`NEXT_PUBLIC_SUPABASE_URL`
`NEXT_PUBLIC_SUPABASE_ANON_KEY`
`GEMINI_API_KEY` (optional if AI flow is used)
5. Deploy.

## Notes

- Build command is `npm run build`.
- `vercel.json` is included for consistent install/build behavior.
