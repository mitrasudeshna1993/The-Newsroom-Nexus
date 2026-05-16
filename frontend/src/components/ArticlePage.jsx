import React, { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Share2,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  Bookmark,
  ArrowUpRight,
} from "lucide-react";
import TickerBar from "@/components/TickerBar";
import Header from "@/components/Header";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import { ARTICLES } from "@/data/articles";
import { useArticle } from "@/hooks/useArticles";

const Block = ({ b, i }) => {
  if (b.type === "h2") {
    return (
      <h2
        key={i}
        data-testid={`tnn-article-h2-${i}`}
        className="font-display text-[24px] sm:text-[30px] leading-[1.1] text-white mt-12 mb-5"
      >
        {b.text}
      </h2>
    );
  }
  if (b.type === "quote") {
    return (
      <figure
        key={i}
        data-testid={`tnn-article-quote-${i}`}
        className="my-10 pl-6 sm:pl-8 border-l-[3px] border-[var(--tnn-magenta)] relative"
      >
        <span className="absolute -left-2 top-0 font-display text-[60px] leading-none text-[var(--tnn-magenta)] select-none">
          “
        </span>
        <blockquote className="font-display text-[22px] sm:text-[26px] leading-[1.25] text-white">
          {b.text}
        </blockquote>
        {b.author && (
          <figcaption className="mt-4 font-mono-kicker text-[10.5px] text-[var(--tnn-bone)]/60">
            — {b.author}
          </figcaption>
        )}
      </figure>
    );
  }
  return (
    <p
      key={i}
      data-testid={`tnn-article-p-${i}`}
      className="text-[17px] sm:text-[18px] leading-[1.7] text-[var(--tnn-bone)]/85 mb-5"
    >
      {b.text}
    </p>
  );
};

const ProgressBar = () => {
  const [w, setW] = React.useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setW(Math.min(100, Math.max(0, pct)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      data-testid="tnn-read-progress"
      className="fixed top-0 left-0 right-0 h-[3px] bg-transparent z-[60] pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[var(--tnn-magenta)] via-[var(--tnn-magenta-hot)] to-[var(--tnn-orange)] transition-[width] duration-100"
        style={{ width: `${w}%` }}
      />
    </div>
  );
};

const RelatedCard = ({ a }) => (
  <Link
    to={`/article/${a.id}`}
    data-testid={`tnn-related-${a.id}`}
    className="group block"
  >
    <div className="relative overflow-hidden aspect-[16/10] border border-[var(--tnn-line-soft)]">
      <img
        src={a.image}
        alt={a.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <span
        className={`absolute top-3 left-3 font-mono-kicker text-[10px] font-bold px-2 py-1 ${
          a.accent === "orange"
            ? "bg-[var(--tnn-orange)] text-black"
            : "bg-[var(--tnn-magenta)] text-white"
        }`}
      >
        {a.category}
      </span>
    </div>
    <h4 className="mt-4 font-display text-[18px] leading-[1.15] text-white group-hover:text-[var(--tnn-magenta-hot)] transition-colors">
      {a.title}
    </h4>
    <p className="mt-2 font-mono-kicker text-[10px] text-[var(--tnn-muted)]">
      {a.author} · {a.readTime}
    </p>
  </Link>
);

const ArticlePage = () => {
  const { id } = useParams();
  const { article, source, loading } = useArticle(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  if (loading && !article) {
    return (
      <div className="min-h-screen bg-[var(--tnn-black)] text-white">
        <TickerBar />
        <Header />
        <div className="max-w-[720px] mx-auto px-4 sm:px-8 py-32 text-center">
          <div className="font-mono-kicker text-[11px] text-[var(--tnn-magenta)] font-bold mb-3">
            Loading story…
          </div>
          <div className="h-1 w-40 mx-auto bg-[var(--tnn-line)] overflow-hidden">
            <div className="h-full bg-[var(--tnn-magenta)] tnn-marquee" style={{ width: "50%" }} />
          </div>
        </div>
      </div>
    );
  }

  if (!article) return <Navigate to="/" replace />;

  const related = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);
  const accent = article.accent === "orange" ? "orange" : "magenta";

  return (
    <div
      data-testid="tnn-article-page"
      className="min-h-screen bg-[var(--tnn-black)] text-white"
      id="top"
    >
      <TickerBar />
      <Header />
      <ProgressBar />

      <article>
        {/* Top breadcrumb / back */}
        <div className="max-w-[1100px] mx-auto px-4 sm:px-8 pt-8 sm:pt-10">
          <Link
            to="/"
            data-testid="tnn-article-back"
            className="inline-flex items-center gap-2 font-mono-kicker text-[11px] font-bold text-white/70 hover:text-[var(--tnn-magenta)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
            Back to The Front Page
          </Link>
        </div>

        {/* Header */}
        <header className="max-w-[1100px] mx-auto px-4 sm:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
          <div className="flex items-center gap-3 mb-6">
            <span
              className={`font-mono-kicker text-[10.5px] font-bold px-2.5 py-1 ${
                accent === "orange"
                  ? "bg-[var(--tnn-orange)] text-black"
                  : "bg-[var(--tnn-magenta)] text-white"
              }`}
              data-testid="tnn-article-category"
            >
              {article.category}
            </span>
            <span className="font-mono-kicker text-[10.5px] text-[var(--tnn-muted)]">
              Feature · {article.date}
            </span>
          </div>

          <h1
            data-testid="tnn-article-title"
            className="font-display text-[34px] sm:text-[52px] lg:text-[62px] leading-[0.98] text-white max-w-[20ch]"
          >
            {article.title}
          </h1>

          <p
            data-testid="tnn-article-dek"
            className="mt-6 max-w-[680px] text-[18px] sm:text-[20px] leading-[1.55] text-[var(--tnn-bone)]/75"
          >
            {article.dek || article.excerpt}
          </p>

          {/* Byline */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-[var(--tnn-line-soft)]">
            <div className="flex items-center gap-3">
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center font-display text-[14px] text-white ${
                  accent === "orange"
                    ? "bg-[var(--tnn-orange)]"
                    : "bg-[var(--tnn-magenta)]"
                }`}
              >
                {article.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="flex flex-col">
                <span
                  className="text-[14px] text-white font-medium"
                  data-testid="tnn-article-author"
                >
                  {article.author}
                </span>
                {article.authorRole && (
                  <span className="font-mono-kicker text-[10px] text-[var(--tnn-muted)]">
                    {article.authorRole}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 text-[12.5px] text-[var(--tnn-muted)]">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> {article.date}
              </span>
              <span className="text-[var(--tnn-line)]">|</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> {article.readTime}
              </span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              {[
                { Icon: Twitter, label: "twitter" },
                { Icon: Linkedin, label: "linkedin" },
                { Icon: LinkIcon, label: "copy-link" },
                { Icon: Bookmark, label: "bookmark" },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={`Share on ${label}`}
                  data-testid={`tnn-article-share-${label}`}
                  className="h-9 w-9 inline-flex items-center justify-center border border-[var(--tnn-line)] text-white/70 hover:text-white hover:border-[var(--tnn-magenta)] hover:bg-[var(--tnn-magenta)]/10 transition-all duration-300"
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Hero image */}
        <div className="max-w-[720px] mx-auto px-4 sm:px-8">
          <div
            data-testid="tnn-article-hero-img"
            className="relative overflow-hidden aspect-[16/9] border border-[var(--tnn-line)]"
          >
            <img
              src={article.image}
              alt={article.title}
              className="absolute inset-0 h-full w-full object-cover"
              style={{
                filter:
                  accent === "magenta"
                    ? "grayscale(100%) sepia(100%) hue-rotate(280deg) saturate(2.5) contrast(1.05) brightness(0.95)"
                    : "contrast(1.05) saturate(1.1)",
              }}
            />
            {accent === "magenta" && (
              <div className="absolute inset-0 mix-blend-multiply bg-[var(--tnn-magenta)]/20" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          <p className="mt-3 font-mono-kicker text-[10px] text-[var(--tnn-muted)]">
            Photo · Illustration by The Newsroom Nexus
          </p>
        </div>

        {/* Body */}
        <div className="max-w-[720px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
          {article.body_html ? (
            <div
              data-testid="tnn-article-wp-body"
              className="tnn-wp-body"
              dangerouslySetInnerHTML={{ __html: article.body_html }}
            />
          ) : (
            article.body?.map((b, i) =>
              i === 0 && b.type === "p" ? (
                <p
                  key={i}
                  data-testid="tnn-article-p-0"
                  className="text-[17px] sm:text-[18px] leading-[1.7] text-[var(--tnn-bone)]/85 mb-5 first-letter:font-display first-letter:text-[64px] first-letter:leading-[0.85] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[var(--tnn-magenta)]"
                >
                  {b.text}
                </p>
              ) : (
                <Block key={i} b={b} i={i} />
              )
            )
          )}

          {/* End rule */}
          <div className="mt-12 flex items-center gap-4 text-[var(--tnn-magenta)]">
            <span className="h-px flex-1 bg-[var(--tnn-line)]" />
            <span className="font-display text-[18px]">◆ ◆ ◆</span>
            <span className="h-px flex-1 bg-[var(--tnn-line)]" />
          </div>

          {/* Author bio card */}
          <div
            data-testid="tnn-article-author-card"
            className="mt-12 p-6 sm:p-7 border border-[var(--tnn-line)] bg-[var(--tnn-black-2)]"
          >
            <div className="flex items-start gap-4">
              <div
                className={`h-14 w-14 rounded-full flex items-center justify-center font-display text-[18px] text-white shrink-0 ${
                  accent === "orange"
                    ? "bg-[var(--tnn-orange)]"
                    : "bg-[var(--tnn-magenta)]"
                }`}
              >
                {article.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <div className="font-mono-kicker text-[10px] text-[var(--tnn-magenta)] font-bold mb-1">
                  Written by
                </div>
                <h4 className="font-display text-[20px] text-white">
                  {article.author}
                </h4>
                <p className="mt-2 text-[14px] text-white/70 leading-[1.55]">
                  {article.authorRole || "Staff writer"} at The Newsroom Nexus.
                  Covering the people, systems, and decisions shaping the
                  future of work.
                </p>
                <button
                  data-testid="tnn-article-follow-btn"
                  className="mt-4 inline-flex items-center gap-2 h-9 px-4 rounded-full border border-[var(--tnn-magenta)] text-[var(--tnn-magenta)] hover:bg-[var(--tnn-magenta)] hover:text-white transition-all duration-300 font-mono-kicker text-[10.5px] font-bold tracking-[0.14em]"
                >
                  Follow
                  <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Share row */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-kicker text-[11px] text-[var(--tnn-muted)] flex items-center gap-2">
              <Share2 className="h-3.5 w-3.5" />
              Share this story
            </span>
            <div className="flex items-center gap-2">
              {[
                { Icon: Twitter, label: "twitter" },
                { Icon: Linkedin, label: "linkedin" },
                { Icon: LinkIcon, label: "copy-link" },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={`Share on ${label}`}
                  data-testid={`tnn-article-share2-${label}`}
                  className="h-10 w-10 inline-flex items-center justify-center border border-[var(--tnn-line)] text-white/80 hover:text-white hover:border-[var(--tnn-magenta)] hover:bg-[var(--tnn-magenta)]/10 transition-all duration-300"
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      <section
        data-testid="tnn-related-section"
        className="border-t border-[var(--tnn-line-soft)] bg-[var(--tnn-black-2)]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="font-mono-kicker text-[11px] text-[var(--tnn-magenta)] font-bold mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--tnn-magenta)]" />
                Keep reading
              </div>
              <h3 className="font-display text-[28px] sm:text-[36px] text-white">
                More from The Nexus
              </h3>
            </div>
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-2 font-mono-kicker text-[11px] font-bold text-white/80 hover:text-[var(--tnn-magenta)] transition-colors"
            >
              All stories
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((a) => (
              <RelatedCard key={a.id} a={a} />
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default ArticlePage;
