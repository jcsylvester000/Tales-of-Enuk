# Deploying the site (QA-09)

The site is a standard Next.js 16 app. The host chosen in the build plan is **Vercel**. Nothing in the code is Vercel-only; any Node 20+ host that runs `next build` and `next start` works.

## One-time setup (owner)

1. Sign in to Vercel with the GitHub account that owns `jcsylvester000/Tales-of-Enuk`.
2. **Add New → Project → Import** the repository. Vercel detects Next.js; keep the defaults (build `next build`, output `.next`).
3. **Environment variables** (Project → Settings → Environment Variables):
   | Name                          | Needed?                            | What it does                                                                                                                                                     |
   | ----------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | `NEXT_PUBLIC_SITE_URL`        | Recommended once there is a domain | The public address used in share cards, canonicals, `sitemap.xml` and `robots.txt`, e.g. `https://enuk.example`. Without it, Vercel's production domain is used. |
   | `NEXT_PUBLIC_SIGNUP_ENDPOINT` | Optional                           | Where the tear-out wishlist card posts `{ email, hero }`. Unset = the card says plainly that sign-ups are not open yet.                                          |
4. **Deploy.** HTTPS is automatic.
5. **Domain** (optional): Project → Settings → Domains → add it, then follow Vercel's DNS instructions at your registrar. Set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
6. **Analytics** (optional): Vercel Web Analytics can be switched on in the dashboard. It is off by default; if it goes on, add a line about it to the footer.

## Every release

```
npm ci
npm run build
npm run test:e2e        # 150+ checks against the production build
git push                # Vercel builds and deploys main
```

Optional cross-browser smoke (Firefox, Safari, iPhone, iPhone SE): `npx playwright install firefox webkit`, then `PW_ALL_BROWSERS=1 npm run test:e2e -- tests/crossbrowser.spec.ts`.

## Not shipped

- `media-pending/` (trailer encodes) and `docs/private/` are git-ignored and never deploy.
- `/dev/kit` and `/print/*` are built but `noindex` and disallowed in `robots.txt`.
