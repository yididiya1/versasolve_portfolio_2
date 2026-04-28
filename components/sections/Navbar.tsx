"use client";

import { useState } from "react";
import { CloseIcon, GlobeIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { mobileNavLinks, navLinks } from "@/lib/data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#f7f4ef]/95 backdrop-blur-sm border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group"
            aria-label="Coastal Family Health Network — home"
          >
            <div className="w-8 h-8 rounded-full bg-[#3b6b8a] flex items-center justify-center flex-shrink-0 group-hover:bg-[#1a2332] transition-colors duration-200">
              <GlobeIcon className="w-4 h-4 text-white" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-semibold text-[#1a2332] font-serif-display">
                Coastal Family
              </span>
              <span className="block text-xs text-[#3b6b8a] font-medium tracking-wide">
                Health Network
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-[#1a2332]/65 hover:text-[#3b6b8a] transition-colors duration-150 font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#find-care"
              className="px-5 py-2 bg-[#3b6b8a] text-white text-sm font-medium rounded-full hover:bg-[#1a2332] transition-colors duration-200"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-md text-[#1a2332]/70 hover:text-[#3b6b8a] hover:bg-[#dce8ef]/50 transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-[#f7f4ef] border-t border-black/[0.06] px-4 py-4"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {mobileNavLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 text-[#1a2332] font-medium rounded-md hover:bg-[#dce8ef]/60 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-black/[0.06] flex flex-col gap-3">
            <a
              href="tel:+12075550100"
              className="flex items-center gap-2 text-[#3b6b8a] font-medium text-sm"
            >
              <PhoneIcon className="w-4 h-4" />
              (207) 555-0100
            </a>
            <a
              href="#find-care"
              onClick={() => setMobileOpen(false)}
              className="w-full py-2.5 bg-[#3b6b8a] text-white text-sm font-medium rounded-full text-center hover:bg-[#1a2332] transition-colors"
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
