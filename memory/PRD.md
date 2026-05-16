# The Newsroom Nexus (TNN) — PRD

## Original Problem Statement
> Build a landing page: I have a purchased domain. If I give it to you, will you be able to build a news publishing website on it? I have Wordpress installed too.
>
> The name of the website will be **The Newsroom Nexus**. The theme colors should be black, magenta, white, orange — with the primary colors being black and magenta. It should look absolutely sexy.
>
> Banner across the top with the logo aligned to left and categories Tech, Workplace aligned to right. Beneath this should be the divider line. Then 6 news/articles should appear in a grid. On the right should be a panel highlighting trending news.

## Architecture
- **Frontend**: React 19, Tailwind CSS, shadcn/ui, lucide-react, Google Fonts (Archivo Black + Archivo + JetBrains Mono)
- **Backend**: FastAPI (boilerplate, untouched for this iteration)
- **Database**: MongoDB (boilerplate, untouched)
- **Routing**: react-router-dom (`/` → Landing Page)

## Brand System
- Logo: TNN (uploaded asset, served via Emergent CDN)
- Primary colors: `#0a0a0b` (black), `#ee1971` (magenta)
- Accent colors: `#ffffff` (white), `#ff7a18` (orange)
- Display font: Archivo Black (huge headlines)
- Body font: Archivo
- Kicker/mono font: JetBrains Mono (uppercase labels)

## What's Implemented (v1.1 — Jan 2026)
### Landing Page
- **Trending Ticker bar**, **Header** with TNN logo + Tech/Workplace nav.
- **Hero** (compact): now sized ~half the original — single-line headline, 5/4 image, dense byline, no longer dominates the home screen.
- **Article Grid**: 6 cards link to `/article/:id`.
- **Trending sidebar**: "Most Read" 1–5 links to articles.
- **Newsletter** card and **Footer**.

### Article Detail Page (`/article/:id`)
- Reading progress bar (magenta → orange gradient, fixed at top, scroll-linked).
- Back to The Front Page link.
- Category pill + date kicker.
- Massive display title + dek.
- Byline row: author avatar (initials), author name + role, date, read time, share buttons (Twitter / LinkedIn / Copy link / Bookmark).
- Tinted hero image (magenta or orange based on accent).
- Editorial body: drop cap on first paragraph, sized typography (17–18px), section H2s, magenta-accented pull quotes with author attribution.
- End rule "◆ ◆ ◆".
- Author bio card with Follow CTA.
- Second share row.
- "More from The Nexus" — 3 related articles.
- Newsletter + Footer reused.
- Scroll-to-top on route change.

### Routing
- `/` → LandingPage
- `/article/:id` → ArticlePage (supports `hero` and `a1`-`a6`)

## What's Mocked
- All article data is in `/app/frontend/src/data/articles.js` (static MOCK).
- Newsletter form is **MOCKED** (no backend persistence, just local success state).
- Search button is a non-functional UI placeholder.
- All article links are anchor hashes — no article detail pages yet.

## Prioritized Backlog
### P0 (next iteration — to make it a real publishing site)
- Backend: Article model (title, slug, body, category, author, image, published_at) + CRUD API.
- Admin dashboard: create / edit / publish / delete articles (with auth).
- Public article detail page (`/article/:slug`) with rich content.
- Category index pages (`/category/:slug`) — Tech, Workplace.
- Real newsletter integration (Resend / SendGrid / Mailchimp).

### P1
- Authentication for admin (JWT or Emergent Google Auth).
- Search functionality (Mongo text index).
- Image upload (Cloudinary / S3).
- AI features: AI-assisted article writing, AI summaries (Emergent LLM key — Claude / GPT-5.2).
- Comments / reactions.
- WordPress migration importer (RSS or WP-REST).

### P2
- Author profile pages.
- Newsletter podcast feed.
- Analytics dashboard (article performance).
- Custom domain mapping (deployment step).

## Domain Setup
- The user already owns a domain and has WordPress installed. To point the domain to this app:
  1. Deploy the app via Emergent's deployment feature.
  2. In domain registrar DNS, point the `A` record / `CNAME` to the Emergent deployment URL.
  3. Optional: keep WordPress on a subdomain (e.g., `legacy.thenewsroomnexus.com`).

## Next Action Items
- Confirm whether the user wants a full backend CMS (P0) next, or simply customize this landing page further.
- Decide on auth flow (JWT vs Emergent Google Auth) for the admin dashboard.
- Decide on AI providers for editorial assistance.
