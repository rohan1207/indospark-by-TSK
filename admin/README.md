# IndoSpark Admin

Secure Next.js admin panel for the IndoSpark / ICFS website.

## Features

- JWT session auth (httpOnly cookie) + route protection via `src/proxy.js`
- Collapsible sidebar, dashboard default
- Products CRUD with **all catalog fields** (optional blanks allowed)
- Hero image (1) + gallery multi-upload (images & videos) → **Cloudflare R2**
- Categories CRUD (seeds default ICFS categories on first load)
- Orders / Customers views (ready for storefront link)
- News / Events CRUD
- Analytics + dashboard charts (visits populate after frontend tracking)

## Setup

```bash
cd admin
cp .env.example .env
# fill in ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET, MONGODB_URI, CF_* vars
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

## Environment

See `.env.example` for:

| Variable | Purpose |
|---|---|
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Single admin login |
| `SESSION_SECRET` | JWT signing secret (≥16 chars) |
| `MONGODB_URI` | Product / category / orders DB |
| `CF_ACCOUNT_ID` + R2 keys / bucket / public URL | Media uploads |

## Scripts

- `npm run dev` — port **3001**
- `npm run build`
- `npm start`

## Later: link to storefront

The public site still uses `src/data/shopCatalog.js`. After env is filled, we can point the storefront at these MongoDB collections / APIs.
