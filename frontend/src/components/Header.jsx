import React, { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { CATEGORIES, LOGO_URL } from "@/data/articles";

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header
      data-testid="tnn-header"
      className="w-full bg-[var(--tnn-black)]/85 backdrop-blur-xl border-b border-[var(--tnn-line-soft)] sticky top-0 z-50"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 sm:py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="/"
          data-testid="tnn-logo-link"
          className="flex items-center gap-3 shrink-0 group"
        >
          <div
            data-testid="tnn-logo-img"
            className="h-16 sm:h-20 lg:h-24 w-[260px] sm:w-[320px] lg:w-[380px] transition-transform duration-500 group-hover:scale-[1.03]"
            style={{
              backgroundImage: `url(${LOGO_URL})`,
              backgroundSize: "auto 260%",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
            role="img"
            aria-label="The Newsroom Nexus"
          />
        </a>

        {/* Desktop Nav */}
        <nav
          data-testid="tnn-main-nav"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {CATEGORIES.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              data-testid={`tnn-nav-${c.id}`}
              className="tnn-link font-mono-kicker text-[12px] font-semibold text-[var(--tnn-bone)]/90"
            >
              {c.name}
            </a>
          ))}
          <a
            href="#newsletter"
            data-testid="tnn-nav-newsletter"
            className="tnn-link font-mono-kicker text-[12px] font-semibold text-[var(--tnn-bone)]/90"
          >
            Newsletter
          </a>
          <a
            href="#about"
            data-testid="tnn-nav-about"
            className="tnn-link font-mono-kicker text-[12px] font-semibold text-[var(--tnn-bone)]/90"
          >
            About
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <button
            aria-label="Search"
            data-testid="tnn-search-btn"
            className="hidden sm:flex items-center justify-center h-10 w-10 rounded-full border border-[var(--tnn-line)] text-[var(--tnn-bone)]/80 hover:text-white hover:border-[var(--tnn-magenta)] transition-all duration-300"
          >
            <Search className="h-4 w-4" strokeWidth={2} />
          </button>
          <a
            href="#newsletter"
            data-testid="tnn-subscribe-btn"
            className="tnn-btn inline-flex items-center justify-center h-10 px-5 sm:px-6 rounded-full bg-[var(--tnn-magenta)] hover:bg-[var(--tnn-magenta-hot)] transition-colors duration-300 text-white font-mono-kicker text-[11.5px] font-bold tracking-[0.14em]"
          >
            <span>Subscribe</span>
          </a>

          {/* Mobile menu */}
          <button
            aria-label="Open menu"
            data-testid="tnn-mobile-menu-btn"
            onClick={() => setOpen(!open)}
            className="md:hidden flex items-center justify-center h-10 w-10 rounded-full border border-[var(--tnn-line)] text-white"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          data-testid="tnn-mobile-menu"
          className="md:hidden border-t border-[var(--tnn-line-soft)] bg-[var(--tnn-black)]"
        >
          <nav className="flex flex-col px-6 py-4 gap-3">
            {[...CATEGORIES, { id: "newsletter", name: "Newsletter" }, { id: "about", name: "About" }].map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-testid={`tnn-mnav-${c.id}`}
                onClick={() => setOpen(false)}
                className="font-mono-kicker text-[12px] font-semibold text-[var(--tnn-bone)]/90 py-2 border-b border-[var(--tnn-line-soft)]"
              >
                {c.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
