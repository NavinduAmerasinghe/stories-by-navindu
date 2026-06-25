# Navindu Stories

> Stories through Technology, Travel & Creativity — a cinematic personal storytelling portfolio.
> A visual journal of student life, research, travel, photography, and personal growth, from Sri Lanka (6°N) to Finland (61°N).

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Fully responsive, dark/light mode, SEO-ready, and structured so you can swap in your own content.

---

## Quick start

```bash
npm install
npm run dev
```

Then open http://localhost:3000

Build for production:

```bash
npm run build
npm start
```

> **Note:** `npm install` and the first build need an internet connection (Next.js downloads the Google Fonts at build time, and placeholder images load from picsum.photos).

---

## Design concept

The whole site is themed around a real journey **north** — from tropical Sri Lanka (6°N) to Nordic Finland (61°N). That idea drives:

- a warm-amber → steel-blue **"journey gradient"** used as the signature accent
- **field-journal mono labels** using real latitudes
- **Type:** Fraunces (display serif) · Hanken Grotesk (body) · JetBrains Mono (labels)

---

## Project structure

```
navindu-stories/
├── next.config.js          # image domains (picsum + unsplash)
├── tailwind.config.ts      # custom colors, fonts, gradients
├── tsconfig.json           # path alias @/* -> src/*
├── src/
│   ├── app/
│   │   ├── layout.tsx           # fonts, SEO metadata, Navbar/Footer
│   │   ├── page.tsx             # Home
│   │   ├── globals.css
│   │   ├── about/page.tsx
│   │   ├── stories/page.tsx
│   │   ├── stories/[slug]/page.tsx   # dynamic article pages
│   │   ├── photography/page.tsx
│   │   ├── videos/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts          # SEO sitemap
│   │   └── robots.ts
│   ├── components/         # reusable UI (Navbar, Hero, cards, etc.)
│   ├── data/              # ← EDIT YOUR CONTENT HERE
│   │   ├── site.ts            # name, nav, email, socials
│   │   ├── stories.ts        # 8 sample articles
│   │   ├── projects.ts       # 6 projects
│   │   ├── gallery.ts        # 20 photos
│   │   └── videos.ts         # 6 video cards
│   └── lib/utils.ts
└── public/                # put your own images here
```

---

## Make it yours (checklist)

1. **Your details** — edit `src/data/site.ts`: email, Instagram / LinkedIn / GitHub / YouTube URLs, and the deployed `url`.
2. **Articles** — edit `src/data/stories.ts` (each has `title`, `excerpt`, `body`, `category`, `cover`).
3. **Projects** — edit `src/data/projects.ts`.
4. **Photos** — edit `src/data/gallery.ts`. Drop real images in `/public` and set `src: "/my-photo.jpg"`.
5. **Videos** — edit `src/data/videos.ts`; set real `link` and `thumbnail`.
6. **Portrait** — replace the About-page image (`navindu-portrait` seed) with your own in `/public`.

### Swapping placeholder images

All placeholders use `https://picsum.photos/seed/...` so the site works immediately.
To use your own image, set the `src`/`cover`/`thumbnail` to either:
- a local file in `/public`, e.g. `"/photos/coast.jpg"`, or
- an Unsplash URL, e.g. `"https://images.unsplash.com/photo-..."` (already allowed in `next.config.js`).

---

## Contact form

The form in `src/components/ContactForm.tsx` opens the visitor's email client (mailto) by default — zero backend needed. To collect submissions instead, wire `handleSubmit` to a service like Formspree, Resend, or a Next.js Route Handler.

---

## Deploy

The easiest path is **Vercel**:

1. Push this folder to a GitHub repo.
2. Import it at vercel.com.
3. Deploy — no extra config needed.

After deploying, update `url` in `src/data/site.ts` to your real domain so SEO/sitemap links are correct.

---

## Tech stack

- Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion
- next-themes (dark/light) · lucide-react (icons)
- Responsive · SEO metadata + sitemap + robots · reduced-motion friendly

Built by Navindu Amerasinghe.
