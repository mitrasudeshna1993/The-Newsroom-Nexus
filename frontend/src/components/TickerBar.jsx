import React from "react";
import { Zap } from "lucide-react";
import { TRENDING_TICKER } from "@/data/articles";

const TickerBar = () => {
  const items = [...TRENDING_TICKER, ...TRENDING_TICKER];
  return (
    <div
      data-testid="tnn-ticker-bar"
      className="w-full border-b border-[var(--tnn-line-soft)] bg-[var(--tnn-black-2)]"
    >
      <div className="max-w-[1440px] mx-auto flex items-stretch">
        {/* Label */}
        <div
          data-testid="tnn-ticker-label"
          className="flex items-center gap-2 px-4 sm:px-6 py-2.5 border-r border-[var(--tnn-line-soft)] bg-[var(--tnn-black)] shrink-0"
        >
          <span className="relative flex items-center justify-center">
            <span className="absolute inline-flex h-2 w-2 rounded-full bg-[var(--tnn-magenta)] tnn-pulse-dot" />
            <Zap
              className="h-3.5 w-3.5 text-[var(--tnn-magenta)] ml-3"
              strokeWidth={2.5}
              fill="currentColor"
            />
          </span>
          <span className="font-mono-kicker text-[10px] sm:text-[11px] font-bold text-[var(--tnn-magenta)]">
            Trending Now
          </span>
        </div>

        {/* Marquee */}
        <div className="relative overflow-hidden flex-1">
          <div className="tnn-marquee flex items-center gap-10 py-2.5 whitespace-nowrap">
            {items.map((t, i) => (
              <span
                key={i}
                className="text-[12.5px] sm:text-[13px] text-[var(--tnn-bone)]/90 flex items-center gap-10"
              >
                {t}
                <span className="text-[var(--tnn-magenta)]/70">◆</span>
              </span>
            ))}
          </div>
          {/* edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[var(--tnn-black-2)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[var(--tnn-black-2)] to-transparent" />
        </div>
      </div>
    </div>
  );
};

export default TickerBar;
