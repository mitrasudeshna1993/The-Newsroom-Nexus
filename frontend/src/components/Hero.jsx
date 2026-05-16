import React from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { HERO } from "@/data/articles";

const Hero = () => {
  return (
    <section
      data-testid="tnn-hero"
      className="relative overflow-hidden tnn-grain"
    >
      <div className="tnn-hero-glow" />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-10 sm:pt-16 pb-12 sm:pb-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
          {/* Left text */}
          <div className="tnn-reveal">
            <div
              data-testid="tnn-hero-kicker"
              className="font-mono-kicker text-[11px] text-[var(--tnn-magenta)] font-bold mb-6 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[var(--tnn-magenta)]" />
              {HERO.kicker}
            </div>
            <h1
              data-testid="tnn-hero-title"
              className="font-display text-[40px] xs:text-[48px] sm:text-[64px] lg:text-[78px] xl:text-[88px] text-white"
            >
              The AI
              <br />
              Hiring Bubble
              <br />
              Is Quietly
              <br />
              <span className="text-[var(--tnn-magenta)]">Breaking.</span>
            </h1>

            <p
              data-testid="tnn-hero-dek"
              className="mt-7 max-w-[520px] text-[16px] sm:text-[17px] leading-[1.6] text-[var(--tnn-bone)]/75"
            >
              {HERO.dek}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#story"
                data-testid="tnn-hero-cta"
                className="tnn-btn group inline-flex items-center gap-3 h-12 px-7 rounded-full bg-[var(--tnn-magenta)] hover:bg-[var(--tnn-magenta-hot)] transition-colors text-white font-mono-kicker text-[12px] font-bold tracking-[0.14em]"
              >
                <span>Read the story</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.5}
                />
              </a>

              <div className="flex items-center gap-4 text-[12.5px] text-[var(--tnn-muted)]">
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
            <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] w-full overflow-hidden">
              {/* Magenta block accent behind image */}
              <div className="absolute -inset-3 -z-10 bg-gradient-to-br from-[var(--tnn-magenta)]/30 to-transparent blur-2xl" />
              <div className="absolute top-0 right-0 h-24 w-24 border-t-2 border-r-2 border-[var(--tnn-magenta)]" />
              <div className="absolute bottom-0 left-0 h-24 w-24 border-b-2 border-l-2 border-[var(--tnn-orange)]" />
              <img
                src={HERO.image}
                alt={HERO.title}
                data-testid="tnn-hero-image"
                className="h-full w-full object-cover"
                style={{
                  filter:
                    "grayscale(100%) sepia(100%) hue-rotate(280deg) saturate(3.2) contrast(1.05) brightness(0.95)",
                }}
              />
              {/* magenta overlay */}
              <div className="absolute inset-0 mix-blend-multiply bg-[var(--tnn-magenta)]/25" />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/55 via-black/10 to-transparent" />
            </div>

            {/* Floating tag */}
            <div className="absolute -bottom-4 left-4 sm:left-6 bg-[var(--tnn-black)] border border-[var(--tnn-line)] px-4 py-2.5 flex items-center gap-3 shadow-[0_10px_30px_-10px_rgba(238,25,113,0.45)]">
              <span className="h-2 w-2 rounded-full bg-[var(--tnn-magenta)] tnn-pulse-dot" />
              <span className="font-mono-kicker text-[10.5px] text-white font-bold">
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
