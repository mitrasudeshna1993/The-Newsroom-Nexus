import React from "react";
import TickerBar from "@/components/TickerBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ArticleGrid from "@/components/ArticleGrid";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import { useArticles } from "@/hooks/useArticles";

const SourceBadge = ({ source }) => {
  if (source === "wordpress") return null; // silent when fully live
  const label =
    source === "hybrid"
      ? "Live + sample posts"
      : "Preview mode · sample posts";
  return (
    <div
      data-testid="tnn-source-badge"
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 bg-[var(--tnn-black-2)]/95 backdrop-blur border border-[var(--tnn-line)] px-3 py-2 shadow-[0_10px_30px_-10px_rgba(238,25,113,0.45)]"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--tnn-magenta)] tnn-pulse-dot" />
      <span className="font-mono-kicker text-[10px] text-white/85 font-bold">
        {label}
      </span>
    </div>
  );
};

const LandingPage = () => {
  const { hero, articles, source } = useArticles();

  return (
    <div
      data-testid="tnn-landing"
      className="min-h-screen bg-[var(--tnn-black)] text-white"
      id="top"
    >
      <TickerBar />
      <Header />
      <main>
        <Hero hero={hero} />
        <ArticleGrid articles={articles} source={source} />
        <Newsletter />
      </main>
      <Footer />
      <SourceBadge source={source} />
    </div>
  );
};

export default LandingPage;
