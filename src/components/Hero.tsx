import React, { useState } from 'react';
import { ArrowDownRight, Search } from 'lucide-react';
import { COPY, type Language } from '../data/translations';
import { HERO_IMAGE_PATH, type VehicleCategory } from '../data/vehicles';

interface HeroProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  onQuickSearch: (filters: {
    category: VehicleCategory | '';
    year: string;
    maxPrice: string;
  }) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onLangChange, onQuickSearch }) => {
  const t = COPY[lang];
  const [imageLoaded, setImageLoaded] = useState(true);
  const [quickCategory, setQuickCategory] = useState<VehicleCategory | ''>('');
  const [quickYear, setQuickYear] = useState('');
  const [quickMaxPrice, setQuickMaxPrice] = useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch({
      category: quickCategory,
      year: quickYear,
      maxPrice: quickMaxPrice,
    });
    const el = document.getElementById('vehiculos');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#071424] text-white">
      {/* Main panoramic hero visual anchored by the user's golden-hour SUV image */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex flex-col justify-between overflow-hidden">
        {imageLoaded && (
          <img
            src={HERO_IMAGE_PATH}
            alt="Hyundai SUV de Korea Auto Paraguay frente al río al atardecer"
            referrerPolicy="no-referrer"
            onError={() => setImageLoaded(false)}
            className="absolute inset-0 w-full h-full object-cover object-[72%_center] lg:object-center"
          />
        )}

        {/* Measured directional scrims: deep twilight navy on left for 4.5:1+ legibility, transparent on right to showcase SUV & sunset bridge */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071424]/95 via-[#0B1F38]/75 sm:via-[#0B1F38]/65 to-[#0B1F38]/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071424]/90 via-transparent to-[#071424]/45"
        />

        {/* Hero inner content */}
        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 pt-6 pb-14 lg:pt-8 lg:pb-16 flex-1 flex flex-col justify-between">
          {/* Top utility row inside hero: Regional subtitle + Bilingual switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-slate-200/90">
              {t.hero.locationTag}
            </p>

            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center p-1 rounded-lg bg-[#071424]/70 border border-white/15 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => onLangChange('es')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'es'
                    ? 'bg-white text-[#0B1F38]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Español
              </button>
              <button
                type="button"
                onClick={() => onLangChange('ko')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'ko'
                    ? 'bg-white text-[#0B1F38]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                한국어
              </button>
            </div>
          </div>

          {/* Primary focal headline & CTA */}
          <div className="max-w-xl mt-10 lg:mt-14">
            <h1 className="font-display text-[clamp(2.3rem,4.3vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-white text-balance">
              {t.hero.titleLine1}
              <br />
              <span className="text-[#F2B42D]">{t.hero.titleLine2}</span>
            </h1>

            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-200 max-w-[50ch]">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#vehiculos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0B1F38] bg-[#F2B42D] rounded-lg hover:bg-[#f7c44f] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B42D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071424]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#pedido"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-white bg-white/10 border border-white/25 rounded-lg hover:bg-white/15 transition-colors duration-150 whitespace-nowrap shrink-0 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {t.hero.secondaryCta}
              </a>
            </div>

            <p className="mt-5 text-xs text-slate-300/85 max-w-md leading-relaxed">
              {t.hero.honestyNote}
            </p>
          </div>

          {/* Quick Inventory Search Bar anchored inside hero bottom */}
          <form
            onSubmit={handleQuickSubmit}
            className="mt-10 bg-white text-[#0F1E32] rounded-xl p-3 sm:p-4 shadow-lg border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end"
          >
            <label className="block">
              <span className="block text-[11px] font-semibold text-slate-500 mb-1.5">
                {t.hero.quickSearch.categoryLabel}
              </span>
              <select
                value={quickCategory}
                onChange={(e) => setQuickCategory(e.target.value as VehicleCategory | '')}
                className="w-full h-11 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-[#0B1F38] focus:outline-none focus:ring-2 focus:ring-[#0B1F38]"
              >
                <option value="">{t.hero.quickSearch.allCategories}</option>
                <option value="SUV">SUV</option>
                <option value="Sedán">Sedán</option>
                <option value="Hatchback">Hatchback</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-[11px] font-semibold text-slate-500 mb-1.5">
                {t.hero.quickSearch.yearLabel}
              </span>
              <select
                value={quickYear}
                onChange={(e) => setQuickYear(e.target.value)}
                className="w-full h-11 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-[#0B1F38] focus:outline-none focus:ring-2 focus:ring-[#0B1F38]"
              >
                <option value="">{t.hero.quickSearch.allYears}</option>
                <option value="2022+">{t.inventory.year2022Plus}</option>
                <option value="2019-2021">{t.inventory.year2019to2021}</option>
                <option value="2018-">{t.inventory.year2018Below}</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-[11px] font-semibold text-slate-500 mb-1.5">
                {t.hero.quickSearch.maxPriceLabel}
              </span>
              <select
                value={quickMaxPrice}
                onChange={(e) => setQuickMaxPrice(e.target.value)}
                className="w-full h-11 px-3 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-[#0B1F38] focus:outline-none focus:ring-2 focus:ring-[#0B1F38]"
              >
                <option value="">{t.hero.quickSearch.anyPrice}</option>
                <option value="12000">USD 12,000</option>
                <option value="15000">USD 15,000</option>
                <option value="20000">USD 20,000</option>
              </select>
            </label>

            <button
              type="submit"
              className="h-11 px-5 rounded-lg bg-[#0B1F38] text-white text-sm font-semibold hover:bg-[#133154] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F38] focus-visible:ring-offset-2"
            >
              <Search className="w-4 h-4" />
              <span>{t.hero.quickSearch.searchBtn}</span>
            </button>
          </form>
        </div>
      </div>

      {/* 4-Column Trust Strip directly below hero */}
      <div className="bg-white text-[#0F1E32] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {t.trust.map((item, idx) => (
            <div key={idx} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <p className="font-display text-sm font-semibold text-[#0B1F38]">{item.title}</p>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
