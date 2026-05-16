"""
WordPress headless integration for The Newsroom Nexus.
Pulls posts from the WP REST API and transforms them into the TNN article shape.
"""

import os
import re
import time
import html
import logging
from typing import Optional, Dict, Any, List

import requests

logger = logging.getLogger(__name__)

WP_BASE_URL = os.environ.get("WP_BASE_URL", "").rstrip("/")
CACHE_TTL = int(os.environ.get("WP_CACHE_TTL", "60"))  # seconds

# Slugs we map to in WordPress (case-insensitive match by slug or name)
TNN_CATEGORIES = ["tech", "workplace"]

_cache: Dict[str, Dict[str, Any]] = {}


def _cache_get(key: str):
    entry = _cache.get(key)
    if not entry:
        return None
    if time.time() - entry["t"] > CACHE_TTL:
        _cache.pop(key, None)
        return None
    return entry["v"]


def _cache_set(key: str, value):
    _cache[key] = {"t": time.time(), "v": value}


def _strip_html(text: str) -> str:
    if not text:
        return ""
    text = re.sub(r"<[^>]+>", "", text)
    text = html.unescape(text)
    return text.strip()


def _calc_read_time(content_html: str) -> str:
    words = len(_strip_html(content_html).split())
    minutes = max(1, round(words / 220))
    return f"{minutes} min read"


def _wp_get(path: str, params: Optional[Dict] = None) -> Optional[Any]:
    if not WP_BASE_URL:
        return None
    url = f"{WP_BASE_URL}/wp-json/wp/v2/{path.lstrip('/')}"
    try:
        r = requests.get(url, params=params, timeout=10)
        if r.status_code == 200:
            return r.json()
        logger.warning("WP %s -> %s", url, r.status_code)
    except Exception as e:
        logger.warning("WP fetch failed for %s: %s", url, e)
    return None


def get_categories_map() -> Dict[str, int]:
    """Return {slug: id} for our TNN categories, if they exist in WP."""
    cached = _cache_get("cat_map")
    if cached is not None:
        return cached
    cats = _wp_get("categories", {"per_page": 100, "hide_empty": False}) or []
    mapping: Dict[str, int] = {}
    for c in cats:
        slug = (c.get("slug") or "").lower()
        name = (c.get("name") or "").lower()
        for target in TNN_CATEGORIES:
            if slug == target or name == target:
                mapping[target] = c["id"]
    _cache_set("cat_map", mapping)
    return mapping


def _accent_for(category: str) -> str:
    return "orange" if (category or "").lower() == "tech" else "magenta"


def _transform_post(p: Dict[str, Any], full: bool = False) -> Dict[str, Any]:
    embedded = p.get("_embedded", {}) or {}

    # Author
    author_name = "TNN Staff"
    author_role = "Staff Writer"
    author_list = embedded.get("author") or []
    if author_list:
        author_name = author_list[0].get("name") or author_name
        author_role = author_list[0].get("description") or author_role
    author_role = _strip_html(author_role) or "Staff Writer"

    # Featured media
    image = None
    media_list = embedded.get("wp:featuredmedia") or []
    if media_list and isinstance(media_list, list):
        m = media_list[0]
        if isinstance(m, dict):
            image = (
                m.get("source_url")
                or (m.get("media_details", {}).get("sizes", {}).get("large", {}) or {}).get("source_url")
            )
    if not image:
        # Fallback: themed neutral placeholder
        image = "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80"

    # Category
    category_name = "Tech"
    terms_groups = embedded.get("wp:term") or []
    for group in terms_groups:
        if not isinstance(group, list):
            continue
        for t in group:
            if t.get("taxonomy") == "category":
                category_name = t.get("name") or category_name
                break

    title = _strip_html(p.get("title", {}).get("rendered", "Untitled"))
    excerpt = _strip_html(p.get("excerpt", {}).get("rendered", ""))[:240]
    content_html = p.get("content", {}).get("rendered", "")
    read_time = _calc_read_time(content_html)

    date_iso = p.get("date") or ""
    date_pretty = date_iso[:10] if date_iso else ""

    article = {
        "id": p.get("slug") or str(p.get("id")),
        "wp_id": p.get("id"),
        "title": title,
        "excerpt": excerpt,
        "category": category_name,
        "author": author_name,
        "authorRole": author_role,
        "readTime": read_time,
        "date": date_pretty,
        "image": image,
        "accent": _accent_for(category_name),
        "slug": p.get("slug"),
        "link": p.get("link"),
    }
    if full:
        article["body_html"] = content_html
        article["dek"] = excerpt
    return article


def fetch_articles(limit: int = 6, category: Optional[str] = None) -> List[Dict[str, Any]]:
    """Fetch posts from WP filtered to Tech + Workplace categories only."""
    if not WP_BASE_URL:
        return []
    cache_key = f"list:{category or 'all'}:{limit}"
    cached = _cache_get(cache_key)
    if cached is not None:
        return cached

    cat_map = get_categories_map()
    cat_ids: List[int] = []
    if category and category.lower() in cat_map:
        cat_ids = [cat_map[category.lower()]]
    else:
        cat_ids = list(cat_map.values())

    # If the TNN-required categories don't exist in WP yet, return empty so
    # the frontend can gracefully fall back to mock content.
    if not cat_ids:
        _cache_set(cache_key, [])
        return []

    params: Dict[str, Any] = {
        "per_page": max(1, min(limit, 20)),
        "_embed": "true",
        "status": "publish",
        "orderby": "date",
        "order": "desc",
    }
    if cat_ids:
        params["categories"] = ",".join(str(i) for i in cat_ids)

    posts = _wp_get("posts", params) or []
    out = [_transform_post(p) for p in posts]
    _cache_set(cache_key, out)
    return out


def fetch_article_by_slug(slug: str) -> Optional[Dict[str, Any]]:
    if not WP_BASE_URL or not slug:
        return None
    cache_key = f"slug:{slug}"
    cached = _cache_get(cache_key)
    if cached is not None:
        return cached

    posts = _wp_get("posts", {"slug": slug, "_embed": "true"}) or []
    if not posts:
        _cache_set(cache_key, None)
        return None
    out = _transform_post(posts[0], full=True)
    _cache_set(cache_key, out)
    return out


def wp_health() -> Dict[str, Any]:
    if not WP_BASE_URL:
        return {"configured": False}
    info = None
    try:
        r = requests.get(f"{WP_BASE_URL}/wp-json/", timeout=10)
        if r.status_code == 200:
            info = r.json()
    except Exception as e:
        logger.warning("WP health probe failed: %s", e)
    cats = get_categories_map()
    return {
        "configured": True,
        "wp_base_url": WP_BASE_URL,
        "reachable": info is not None,
        "site_name": (info or {}).get("name") if isinstance(info, dict) else None,
        "tnn_categories_found": cats,
        "missing_categories": [c for c in TNN_CATEGORIES if c not in cats],
    }
