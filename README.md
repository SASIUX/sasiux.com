# sasiux.com

Personal portfolio site for **Sasitharan A** — Senior Product Designer.

Built with Vite + React 19 + TypeScript + Tailwind CSS v4 + Motion + React Router 7.

---

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # tsc + vite build → dist/
npm run preview      # preview production build locally
```

## Project structure

```
sasiux/
├── public/                       # Static assets served from /
│   ├── Profile01.webp           # About section portrait
│   ├── Profile02.webp           # Hero portrait
│   ├── Sasitharan_A_Resume_2026.pdf
│   ├── nibav*.webp              # Project images
│   ├── pepulsocialplatform.webp
│   ├── console.svg, map.svg, mobile.svg   # IoT case study mockups
│   ├── og-image.png             # Social share preview (1200x630)
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── sitemap.xml
│   └── robots.txt
├── src/
│   ├── components/              # Hero, SelectedWork, About, Contact, etc.
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── ProjectCaseStudy.tsx (Nibav IoT — flagship case study, interactive FMEA)
│   │   ├── CrmCaseStudy.tsx     (EN Elevators CRM)
│   │   ├── PepulCaseStudy.tsx   (Pepul Social — Google Play Award)
│   │   └── NotFound.tsx         (404)
│   ├── lib/                     # analytics, utils
│   ├── App.tsx                  # router
│   └── main.tsx
├── index.html                   # SEO + OG + JSON-LD
├── vercel.json                  # SPA rewrite + headers
└── package.json
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Home (Hero → CredibilityBar → SelectedWork → 10 Products → Comparison → Skills → About → Contact) |
| `/case-study/nibav-iot` | Flagship case study with interactive FMEA |
| `/case-study/crm-admin` | EN Elevators CRM |
| `/case-study/pepul` | Pepul Social Platform (Google Play Award) |
| `*` | 404 |

## Deploy

Configured for Vercel out of the box (`vercel.json` handles SPA rewrites + cache headers).

```bash
npm install -g vercel
vercel              # first deploy → preview URL
vercel --prod       # promote to production
```

Then add the custom domain `sasiux.com` in Vercel dashboard and point GoDaddy DNS:

```
Type   Name   Value                      TTL
A      @      76.76.21.21                600
CNAME  www    cname.vercel-dns.com       600
```

See `GO-LIVE-PLAYBOOK.md` for the full launch sequence.

---

© 2026 Sasitharan A
