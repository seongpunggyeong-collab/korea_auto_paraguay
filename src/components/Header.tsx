import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COPY, type Language } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Language;
}

export const Header: React.FC<HeaderProps> = ({ lang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = COPY[lang];

  const navItems = [
    { href: '#vehiculos', label: t.nav.vehicles },
    { href: '#proceso', label: t.nav.process },
    { href: '#transparencia', label: t.nav.transparency },
    { href: '#pedido', label: t.nav.request },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Redrawn Brand Emblem & Wordmark */}
        <a
          href="#"
          aria-label={t.brand}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F38] rounded py-1"
        >
          <BrandLogo variant="light" className="h-11 sm:h-12 w-auto" />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B1F38] transition-colors duration-150 relative after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0B1F38] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F38] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#pedido"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F38] rounded-lg hover:bg-[#133154] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B1F38]"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1F38] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F38]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-medium text-slate-700 hover:text-[#0B1F38]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#pedido"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center w-full py-3 text-sm font-semibold text-white bg-[#0B1F38] rounded-lg"
          >
            {t.nav.cta}
          </a>
        </div>
      )}
    </header>
  );
};
