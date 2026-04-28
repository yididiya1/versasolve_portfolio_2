"use client";

import { useState } from "react";
import { GlobeIcon, PhoneIcon } from "@/components/ui/icons";
import { footerLinks, socialLinks } from "@/lib/data";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#0f1a27] text-white" aria-label="Site footer">
      {/* Crisis Banner */}
      <div className="bg-[#b5573a] py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
          <PhoneIcon className="w-4 h-4 flex-shrink-0" />
          <p className="text-sm font-medium">
            <strong>24/7 Crisis Line:</strong>{" "}
            <a
              href="tel:+12075550911"
              className="underline underline-offset-2 hover:no-underline"
            >
              (207) 555-0911
            </a>{" "}
            — Free, confidential support, any time.
          </p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-full bg-[#3b6b8a] flex items-center justify-center">
                <GlobeIcon className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="block text-sm font-semibold font-serif-display">
                  Coastal Family
                </span>
                <span className="block text-xs text-[#a8c8da]">Health Network</span>
              </div>
            </div>
            <p className="text-white/40 text-xs leading-relaxed mb-5">
              Serving rural and coastal Maine communities since 2006. Nonprofit, community-owned,
              and committed to care for all.
            </p>
            <div className="inline-block text-xs text-[#a8c8da] font-medium border border-[#3b6b8a]/40 rounded-md px-3 py-2">
              Servicios disponibles en español
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/35 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/35 mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/35 mb-4">
              Stay Ahead of Your Health Journey
            </h3>
            <p className="text-xs text-white/45 leading-relaxed mb-4">
              Quarterly community health updates — no spam, ever.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-2"
              aria-label="Newsletter signup"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your Email"
                required
                className="w-full px-3.5 py-2.5 bg-white/7 border border-white/12 rounded-md text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#3b6b8a] transition-colors"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-[#3b6b8a] text-white text-sm font-medium rounded-md hover:bg-[#5a8fa8] transition-colors"
              >
                Subscribe
              </button>
            </form>

            <div className="flex gap-2.5 mt-5">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-8 h-8 rounded-full bg-white/7 flex items-center justify-center text-white/45 hover:bg-[#3b6b8a] hover:text-white transition-colors text-xs font-bold"
                  aria-label={s.label}
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/7 px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/25">
          <p>
            © 2025 Coastal Family Health Network. All rights reserved. A 501(c)(3) nonprofit.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {footerLinks.legal.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="hover:text-white/50 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
