import React from 'react';
import { COPY, type Language } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onLangChange }) => {
  const t = COPY[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071424] text-slate-300 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div>
            <BrandLogo variant="dark" className="h-12 w-auto" />
            <p className="mt-3 text-xs text-slate-400 max-w-sm leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300">
            <a href="#vehiculos" className="hover:text-white transition-colors">
              {t.nav.vehicles}
            </a>
            <a href="#proceso" className="hover:text-white transition-colors">
              {t.nav.process}
            </a>
            <a href="#transparencia" className="hover:text-white transition-colors">
              {t.nav.transparency}
            </a>
            <a href="#pedido" className="hover:text-white transition-colors">
              {t.nav.request}
            </a>
            <button
              type="button"
              onClick={() => onLangChange(lang === 'es' ? 'ko' : 'es')}
              className="px-2.5 py-1 rounded border border-white/20 text-slate-200 hover:border-white/40 hover:text-white transition-colors"
            >
              {lang === 'es' ? '한국어' : 'Español'}
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-[11px] text-slate-400">
          <span>
            © {currentYear} {t.brand}. {t.footer.rights}
          </span>
          <span>{t.footer.demoStatus}</span>
        </div>
      </div>
    </footer>
  );
};
