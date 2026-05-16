import { useEffect, useState } from "react";
import axios from "axios";
import { ARTICLES as MOCK_ARTICLES, HERO as MOCK_HERO, findArticle as mockFindArticle } from "@/data/articles";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

/**
 * Fetches articles from WordPress (via our FastAPI proxy).
 * Falls back to mock content when WP has no qualifying posts.
 *
 * Returns:
 *   { hero, articles, source: 'wordpress' | 'mock', loading }
 */
export function useArticles() {
  const [state, setState] = useState({
    hero: MOCK_HERO,
    articles: MOCK_ARTICLES,
    source: "mock",
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await axios.get(`${API}/articles`, {
          params: { limit: 7 },
          timeout: 8000,
        });
        if (cancelled) return;
        const fromWP = Array.isArray(data?.articles) ? data.articles : [];
        if (fromWP.length === 0) {
          setState({
            hero: MOCK_HERO,
            articles: MOCK_ARTICLES,
            source: "mock",
            loading: false,
          });
          return;
        }
        const [first, ...rest] = fromWP;
        const heroArt = {
          ...first,
          kicker: `${first.category} · Cover Story`,
          dek: first.excerpt,
        };
        // Pad with mocks if WP has fewer than 6 followup articles
        const padded = [...rest, ...MOCK_ARTICLES].slice(0, 6);
        setState({
          hero: heroArt,
          articles: padded,
          source: rest.length >= 6 ? "wordpress" : "hybrid",
          loading: false,
        });
      } catch (e) {
        if (cancelled) return;
        setState({
          hero: MOCK_HERO,
          articles: MOCK_ARTICLES,
          source: "mock",
          loading: false,
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

/**
 * Fetch a single article by slug from WP, or fall back to mock.
 */
export function useArticle(slug) {
  const [state, setState] = useState({ article: null, source: "mock", loading: true });

  useEffect(() => {
    let cancelled = false;
    setState({ article: null, source: "mock", loading: true });
    (async () => {
      // First, try mock (works instantly for our seeded ids like hero/a1..a6)
      const mock = mockFindArticle(slug);
      try {
        const { data } = await axios.get(`${API}/articles/${slug}`, { timeout: 8000 });
        if (cancelled) return;
        const a = {
          ...data,
          kicker: `${data.category} · Feature`,
          dek: data.excerpt,
          // body_html comes from WP; we render via dangerouslySetInnerHTML
        };
        setState({ article: a, source: "wordpress", loading: false });
      } catch (e) {
        if (cancelled) return;
        setState({ article: mock || null, source: "mock", loading: false });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return state;
}
