import React, { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
    setTimeout(() => {
      setEmail("");
      setDone(false);
    }, 4000);
  };

  return (
    <section
      data-testid="tnn-newsletter"
      id="newsletter"
      className="relative bg-[var(--tnn-black)]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div
          className="relative overflow-hidden border border-[var(--tnn-line)] bg-gradient-to-br from-[var(--tnn-magenta-deep)]/40 via-[var(--tnn-black-2)] to-[var(--tnn-black)] tnn-grain"
          data-testid="tnn-newsletter-card"
        >
          {/* glow accents */}
          <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[var(--tnn-magenta)]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[var(--tnn-orange)]/15 blur-3xl" />

          <div className="relative px-6 sm:px-12 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center gap-8">
            {/* icon */}
            <div className="hidden md:flex h-20 w-20 rounded-full bg-[var(--tnn-black)] border-2 border-[var(--tnn-magenta)] items-center justify-center shrink-0">
              <Mail className="h-8 w-8 text-[var(--tnn-magenta)]" strokeWidth={2} />
            </div>

            {/* text */}
            <div className="max-w-xl">
              <div className="font-mono-kicker text-[11px] text-[var(--tnn-magenta-hot)] font-bold mb-3">
                The Nexus Brief · Weekly
              </div>
              <h3 className="font-display text-[28px] sm:text-[38px] leading-[1] text-white">
                Stay ahead of what shapes the
                <span className="text-[var(--tnn-magenta-hot)]"> future of work.</span>
              </h3>
              <p className="mt-4 text-[14px] text-white/70">
                Insights, trends, and unfiltered reporting — delivered every Tuesday morning.
              </p>
            </div>

            {/* form */}
            <form
              onSubmit={submit}
              data-testid="tnn-newsletter-form"
              className="flex flex-col sm:flex-row items-stretch gap-3 w-full md:w-auto md:min-w-[420px]"
            >
              {!done ? (
                <>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    data-testid="tnn-newsletter-input"
                    className="flex-1 h-12 px-4 bg-[var(--tnn-black)]/70 border border-[var(--tnn-line)] focus:border-[var(--tnn-magenta)] focus:outline-none text-white placeholder:text-white/40 text-[14px]"
                  />
                  <button
                    type="submit"
                    data-testid="tnn-newsletter-submit"
                    className="tnn-btn h-12 px-6 sm:px-8 bg-[var(--tnn-magenta)] hover:bg-[var(--tnn-magenta-hot)] transition-colors text-white font-mono-kicker text-[12px] font-bold tracking-[0.14em]"
                  >
                    <span>Subscribe</span>
                  </button>
                </>
              ) : (
                <div
                  data-testid="tnn-newsletter-success"
                  className="flex items-center gap-3 h-12 px-5 border border-[var(--tnn-magenta)] bg-[var(--tnn-magenta)]/10 text-white"
                >
                  <CheckCircle2 className="h-5 w-5 text-[var(--tnn-magenta-hot)]" />
                  <span className="text-[14px]">You’re in. Check your inbox.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
