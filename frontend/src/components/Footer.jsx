import React from "react";
import { Linkedin, Twitter, Instagram, Youtube, ArrowUpRight } from "lucide-react";
import { LOGO_URL } from "@/data/articles";

const Footer = () => {
  return (
    <footer
      data-testid="tnn-footer"
      className="bg-[var(--tnn-black)] border-t border-[var(--tnn-line-soft)] relative"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <div
              data-testid="tnn-footer-logo"
              className="h-16 sm:h-20 w-[280px] sm:w-[340px]"
              style={{
                backgroundImage: `url(${LOGO_URL})`,
                backgroundSize: "auto 260%",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
              role="img"
              aria-label="The Newsroom Nexus"
            />
            <p className="mt-6 max-w-sm text-[14px] text-white/65 leading-[1.6]">
              Ideas that move the world forward. Stories that create impact.
              The Newsroom Nexus is independent journalism for the people building what’s next.
            </p>

            <div className="mt-7 flex items-center gap-3">
              {[
                { Icon: Linkedin, label: "linkedin" },
                { Icon: Twitter, label: "twitter" },
                { Icon: Instagram, label: "instagram" },
                { Icon: Youtube, label: "youtube" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  data-testid={`tnn-social-${label}`}
                  aria-label={label}
                  className="h-10 w-10 inline-flex items-center justify-center border border-[var(--tnn-line)] text-white/70 hover:text-white hover:border-[var(--tnn-magenta)] hover:bg-[var(--tnn-magenta)]/10 transition-all duration-300"
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          {[
            {
              title: "Sections",
              links: ["Tech", "Workplace", "Newsletter", "About"],
            },
            {
              title: "Company",
              links: ["About", "Team", "Careers", "Contact"],
            },
            {
              title: "Legal",
              links: ["Terms", "Privacy", "Disclaimer", "Cookies"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4
                data-testid={`tnn-footer-col-${col.title.toLowerCase()}`}
                className="font-mono-kicker text-[11px] font-bold text-[var(--tnn-magenta)] mb-5"
              >
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href={`#${l.toLowerCase()}`}
                      className="text-[14px] text-white/75 hover:text-white tnn-link inline-block"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-6 border-t border-[var(--tnn-line-soft)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12.5px] text-white/45">
            © 2026 The Newsroom Nexus. All rights reserved.
          </p>
          <a
            href="#top"
            data-testid="tnn-back-to-top"
            className="inline-flex items-center gap-2 font-mono-kicker text-[11px] font-bold text-white/70 hover:text-[var(--tnn-magenta)] transition-colors"
          >
            Back to top
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
