# Nicky's Gardening and Support Services

Marketing website for Nicky's Gardening and Support Services — a women-owned gardening and support services business based in Armadale, WA.

Built with Next.js, Tailwind CSS, and Prisma (SQLite). Content lives in `src/lib/` (site details, reviews, blog posts, portfolio write-ups) and the portfolio gallery is stored in the database.

## Getting Started

```bash
npm install
npx prisma migrate dev
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — run ESLint
- `npx tsx prisma/seed.ts` — seed the portfolio gallery with the current projects

## Admin

The admin dashboard at `/admin` manages quote leads and portfolio photos. Set `ADMIN_PASSWORD` and `ADMIN_SESSION_TOKEN` in `.env` to sign in.
