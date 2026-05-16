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

## What's Implemented (v1 — Jan 2026)
- **Trending Ticker bar** (`TickerBar.jsx`): scrolling marquee of breaking stories with animated pulse dot.
- **Header** (`Header.jsx`): TNN logo (left), nav links Tech + Workplace + Newsletter + About (right), search button, Subscribe CTA, mobile hamburger menu.
- **Hero** (`Hero.jsx`): kicker, oversized display headline ("Breaking." in magenta), dek, READ THE STORY CTA, byline + read time + date, magenta-tinted portrait with corner accents and floating "Cover · January 2026" tag.
- **Article Grid** (`ArticleGrid.jsx`): 6 articles in responsive 1/2/3-column grid with category badges, hover scale/saturate on images, hover color shift on titles.
- **Trending / Most Read sidebar**: sticky on desktop, 5 ranked stories with magenta outline numerals, live pulse indicator, "View all stories" CTA.
- **Newsletter** (`Newsletter.jsx`): full-width gradient card with email input and inline success state.
- **Footer** (`Footer.jsx`): brand block, social icons, 3 link columns, back-to-top.
- **Mobile responsive**: hamburger menu, stacked layouts, optimized typography.
- **Micro-interactions**: marquee animation, fade-up reveals, hover underline links, shimmer on buttons, grain overlays, pulse dots.
- **Accessibility / Testing**: every interactive element has `data-testid`, every social/icon button has `aria-label`.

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
