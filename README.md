# Louis Vera — Portfolio

Personal portfolio site, live at [verloua.com](https://verloua.com).

Full-stack engineer portfolio built as a single-page home (hero, skills, highlights, testimonial, resume) with a deeper `/experience` page for full work history and case studies.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4
- [Framer Motion](https://www.framer.com/motion/) for scroll/entry animations

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Site content (name, roles, skills, experience, projects) lives in `src/lib/data.ts` — edit that file to update the site's text without touching components.

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint

## Deployment

See [`DEPLOY.md`](./DEPLOY.md) for the full AWS EC2 (Amazon Linux 2023) deployment guide — Nginx reverse proxy, PM2 process management, and free HTTPS via Let's Encrypt.
