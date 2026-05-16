import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES as DEFAULT_ARTICLES, TRENDING } from "@/data/articles";

const ArticleCard = ({ a, index }) => (
  <article
    data-testid={`tnn-article-card-${a.id}`}
    className="tnn-card group relative flex flex-col tnn-reveal"
    style={{ animationDelay: `${0.05 * index}s` }}
  >
    <Link to={`/article/${a.id}`} className="block">
      <div className="relative overflow-hidden aspect-[16/10] bg-[var(--tnn-ink)] border border-[var(--tnn-line-soft)]">
        <img
          src={a.image}
          alt={a.title}
          className="tnn-card-img absolute inset-0 h-full w-full object-cover grayscale-[10%]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute top-4 left-4">
          <span
            className={`font-mono-kicker text-[10.5px] font-bold px-2.5 py-1 ${
              a.accent === "orange"
                ? "bg-[var(--tnn-orange)] text-black"
                : "bg-[var(--tnn-magenta)] text-white"
            }`}
            data-testid={`tnn-article-cat-${a.id}`}
          >
            {a.category}
          </span>
        </div>
      </div>

      <div className="pt-5 sm:pt-6">
        <h3
          data-testid={`tnn-article-title-${a.id}`}
          className="tnn-card-title font-display text-[22px] sm:text-[24px] leading-[1.05] text-white"
        >
          {a.title}
        </h3>
        <p className="mt-3 text-[14px] leading-[1.55] text-[var(--tnn-bone)]/65">
          {a.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between">
          <div className="font-mono-kicker text-[10.5px] text-[var(--tnn-muted)]">
            {a.author} · {a.readTime}
          </div>
          <span
            className={`inline-flex items-center gap-1.5 font-mono-kicker text-[10.5px] font-bold transition-colors ${
              a.accent === "orange"
                ? "text-[var(--tnn-orange)]"
                : "text-[var(--tnn-magenta)]"
            }`}
          >
            Read more
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.5}
            />
          </span>
        </div>
      </div>
    </Link>
  </article>
);

const TrendingPanel = () => (
  <aside
    data-testid="tnn-trending-panel"
    className="lg:sticky lg:top-28 self-start"
  >
    <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--tnn-line)]">
      <h3
        data-testid="tnn-trending-title"
        className="font-display text-[20px] text-white tracking-tight"
      >
        Most Read
      </h3>
      <span className="font-mono-kicker text-[10px] text-[var(--tnn-magenta)] font-bold flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--tnn-magenta)] tnn-pulse-dot" />
        Live
      </span>
    </div>
    <ol className="space-y-6">
      {TRENDING.map((t, i) => (
        <li
          key={t.id}
          data-testid={`tnn-trending-item-${t.id}`}
          className="group flex gap-5 cursor-pointer"
        >
          <span className="tnn-num-outline text-[36px] sm:text-[40px] leading-none shrink-0 w-12">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex-1 pt-1">
            <div className="font-mono-kicker text-[10px] text-[var(--tnn-orange)] font-bold mb-1.5">
              {t.category}
            </div>
            <Link
              to={`/article/a${(i % 6) + 1}`}
              className="text-[15px] leading-[1.35] text-white/90 group-hover:text-[var(--tnn-magenta-hot)] transition-colors"
            >
              {t.title}
            </Link>
          </div>
        </li>
      ))}
    </ol>
    <Link
      to="/article/hero"
      data-testid="tnn-view-all-link"
      className="mt-8 inline-flex items-center gap-2 font-mono-kicker text-[11px] font-bold text-[var(--tnn-magenta)] hover:text-[var(--tnn-magenta-hot)] transition-colors"
    >
      View all stories
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
    </Link>
  </aside>
);

const ArticleGrid = ({ articles, source }) => {
  const list = (articles && articles.length ? articles : DEFAULT_ARTICLES).slice(0, 6);
  return (
    <section
      data-testid="tnn-articles-section"
      id="articles"
      className="bg-[var(--tnn-black)] relative"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10 sm:mb-14">
          <div>
            <div className="font-mono-kicker text-[11px] text-[var(--tnn-magenta)] font-bold mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--tnn-magenta)]" />
              The Front Page
            </div>
            <h2
              data-testid="tnn-section-title"
              className="font-display text-[36px] sm:text-[52px] text-white"
            >
              Stories shaping <span className="text-[var(--tnn-magenta)]">today.</span>
            </h2>
          </div>
          <a
            href="#all"
            data-testid="tnn-all-stories-link"
            className="hidden sm:inline-flex items-center gap-2 font-mono-kicker text-[11px] font-bold text-white/80 hover:text-[var(--tnn-magenta)] transition-colors"
          >
            All stories
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
            {list.map((a, i) => (
              <ArticleCard key={a.id} a={a} index={i} />
            ))}
          </div>
          <TrendingPanel />
        </div>
      </div>
    </section>
  );
};

export default ArticleGrid;
