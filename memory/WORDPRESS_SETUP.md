# Connecting TNN to WordPress — Setup Guide

Your WordPress at **https://thenewsroomnexus.com** is now wired to TNN via headless mode.

## ✅ What's already working

- **WP REST API is live** — no plugin needed, it's built into WordPress.
- TNN backend (`/api/articles`, `/api/articles/{slug}`, `/api/wp/health`) is pulling from your WP.
- Frontend gracefully falls back to sample articles until you publish real ones.
- 2-minute cache so live edits in WP appear quickly on TNN.

## 🟡 What you need to do in WP Admin

You currently only have **1 post** ("Hello world!") in **Uncategorized**. To activate real content:

### Step 1 — Create the two categories
1. Log in to WP admin: `https://thenewsroomnexus.com/wp-admin`
2. Go to **Posts → Categories**
3. Add **Tech** (slug: `tech`)
4. Add **Workplace** (slug: `workplace`)

### Step 2 — Write your first real post
1. **Posts → Add New**
2. Write the article (title, body, sub-headings work great)
3. **Right sidebar → Categories**: tick **Tech** OR **Workplace**
4. **Right sidebar → Featured Image**: upload a cover image (recommended **1400×900**)
5. **Publish**

### Step 3 — Refresh TNN
Within ~2 minutes, the post will replace the sample content on TNN. The first post becomes the cover story. The next 6 fill the article grid.

### Step 4 (optional) — Delete the default Hello World post
The current "Hello world!" post is fine to delete.

---

## 🌐 Important: domain decision before going live

Right now WordPress lives at `https://thenewsroomnexus.com` (root). If you want **TNN's React design** as the public face at that same URL, you have two clean options:

### Option A — Recommended: Move WP to a subdomain
- Move WP to `https://wp.thenewsroomnexus.com` or `https://admin.thenewsroomnexus.com`
- Deploy TNN to `https://thenewsroomnexus.com` (root)
- Update `WP_BASE_URL` in `/app/backend/.env` to the new subdomain
- You log into `wp.thenewsroomnexus.com/wp-admin` to publish → it appears at `thenewsroomnexus.com` (the TNN React site)
- Hostinger lets you move WP via their hPanel in a few clicks (or I can give you the steps).

### Option B — Keep WP at root, deploy TNN elsewhere
- Deploy TNN to a different domain you own, or a subdomain like `news.thenewsroomnexus.com`
- WP keeps serving at root unchanged

Tell me which option you want and I'll guide the deployment + DNS steps.

---

## 🔍 Verify it's working

Open these URLs in your browser to verify the connection any time:

- `https://99da03d4-9184-4bc7-b993-a1dbb0de3688.preview.emergentagent.com/api/wp/health`
  - Should show `"reachable": true` and your category mapping.
- `https://99da03d4-9184-4bc7-b993-a1dbb0de3688.preview.emergentagent.com/api/articles`
  - Should list your Tech/Workplace posts once you publish them.

## 🔧 Configuration
Backend env (`/app/backend/.env`):
```
WP_BASE_URL=https://thenewsroomnexus.com
WP_CACHE_TTL=120
```
