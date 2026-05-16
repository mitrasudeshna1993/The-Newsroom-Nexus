import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";
import { HERO as DEFAULT_HERO } from "@/data/articles";

const Hero = ({ hero }) => {
  const HERO = hero || DEFAULT_HERO;
  // Split title so the last word can be highlighted in magenta
  const titleWords = (HERO.title || "").trim().split(" ");
  const lastWord = titleWords.pop() || "";
  const restTitle = titleWords.join(" ");
  return (
    <section
      data-testid="tnn-hero"
      className="relative overflow-hidden tnn-grain"
    >
      <div className="tnn-hero-glow" />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-8 sm:pt-10 pb-8 sm:pb-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_0.85fr] gap-8 lg:gap-12 items-center">
          {/* Left text */}
          <div className="tnn-reveal">
            <div
              data-testid="tnn-hero-kicker"
              className="font-mono-kicker text-[10.5px] text-[var(--tnn-magenta)] font-bold mb-4 flex items-center gap-3"
            >
              <span className="h-px w-6 bg-[var(--tnn-magenta)]" />
              {HERO.kicker || `${HERO.category} · Cover Story`}
            </div>
            <h1
              data-testid="tnn-hero-title"
              className="font-display text-[30px] sm:text-[40px] lg:text-[48px] xl:text-[54px] text-white"
            >
              {restTitle}{restTitle && " "}
              <span className="text-[var(--tnn-magenta)]">{lastWord}</span>
            </h1>

            <p
              data-testid="tnn-hero-dek"
              className="mt-5 max-w-[560px] text-[15px] sm:text-[16px] leading-[1.6] text-[var(--tnn-bone)]/75"
            >
              {HERO.dek || HERO.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                to={`/article/${HERO.id || "hero"}`}
                data-testid="tnn-hero-cta"
                className="tnn-btn group inline-flex items-center gap-2.5 h-11 px-6 rounded-full bg-[var(--tnn-magenta)] hover:bg-[var(--tnn-magenta-hot)] transition-colors text-white font-mono-kicker text-[11.5px] font-bold tracking-[0.14em]"
              >
                <span>Read the story</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.5}
                />
              </Link>

              <div className="flex items-center gap-3 text-[12px] text-[var(--tnn-muted)]">
                <span className="text-[var(--tnn-bone)]/80 font-medium">
                  By {HERO.author}
                </span>
                <span className="text-[var(--tnn-line)]">|</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {HERO.readTime}
                </span>
                <span className="text-[var(--tnn-line)] hidden sm:inline">|</span>
                <span className="hidden sm:inline">{HERO.date}</span>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div
            className="relative tnn-reveal"
            style={{ animationDelay: "0.15s" }}
          >
            <Link to={`/article/${HERO.id || "hero"}`} className="block group">
              <div className="relative aspect-[4/3] lg:aspect-square w-full max-w-[440px] mx-auto overflow-hidden">
                {/* Magenta block accent behind image */}
                <div className="absolute -inset-3 -z-10 bg-gradient-to-br from-[var(--tnn-magenta)]/30 to-transparent blur-2xl" />
                <div className="absolute top-0 right-0 h-16 w-16 border-t-2 border-r-2 border-[var(--tnn-magenta)] z-10" />
                <div className="absolute bottom-0 left-0 h-16 w-16 border-b-2 border-l-2 border-[var(--tnn-orange)] z-10" />
                <img
                  src={HERO.image}
                  alt={HERO.title}
                  data-testid="tnn-hero-image"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{
                    filter:
                      "grayscale(100%) sepia(100%) hue-rotate(280deg) saturate(3.2) contrast(1.05) brightness(0.95)",
                  }}
                />
                {/* magenta overlay */}
                <div className="absolute inset-0 mix-blend-multiply bg-[var(--tnn-magenta)]/25" />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/55 via-black/10 to-transparent" />
              </div>
            </Link>

            {/* Floating tag */}
            <div className="absolute -bottom-3 left-4 sm:left-6 bg-[var(--tnn-black)] border border-[var(--tnn-line)] px-3 py-2 flex items-center gap-2.5 shadow-[0_10px_30px_-10px_rgba(238,25,113,0.45)]">
              <span className="h-2 w-2 rounded-full bg-[var(--tnn-magenta)] tnn-pulse-dot" />
              <span className="font-mono-kicker text-[10px] text-white font-bold">
                Cover · January 2026
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--tnn-line)] to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
