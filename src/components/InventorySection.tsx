import React from 'react';
import { ArrowUpRight, GitCompare, Search, X } from 'lucide-react';
import { COPY, type Language } from '../data/translations';
import type { Vehicle, VehicleCategory } from '../data/vehicles';
import { CarIllustration } from './CarIllustration';

interface InventorySectionProps {
  lang: Language;
  vehicles: Vehicle[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedCategory: VehicleCategory | '';
  onCategoryChange: (val: VehicleCategory | '') => void;
  selectedYear: string;
  onYearChange: (val: string) => void;
  maxPrice: string;
  onMaxPriceChange: (val: string) => void;
  sortBy: 'default' | 'low' | 'high';
  onSortChange: (val: 'default' | 'low' | 'high') => void;
  onResetFilters: () => void;
  comparedIds: string[];
  onToggleCompare: (id: string) => void;
  onOpenCompare: () => void;
  onClearCompare: () => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export const InventorySection: React.FC<InventorySectionProps> = ({
  lang,
  vehicles,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedYear,
  onYearChange,
  maxPrice,
  onMaxPriceChange,
  sortBy,
  onSortChange,
  onResetFilters,
  comparedIds,
  onToggleCompare,
  onOpenCompare,
  onClearCompare,
  onSelectVehicle,
}) => {
  const t = COPY[lang];
  const categories: Array<{ label: string; value: VehicleCategory | '' }> = [
    { label: t.inventory.allCategories, value: '' },
    { label: 'SUV', value: 'SUV' },
    { label: 'Sedán', value: 'Sedán' },
    { label: 'Hatchback', value: 'Hatchback' },
  ];

  const hasActiveFilters = Boolean(searchQuery || selectedCategory || selectedYear || maxPrice);

  return (
    <section id="vehiculos" className="py-16 lg:py-24 bg-[#F5F7FA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#134E8E] mb-2">
              {t.inventory.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F38] text-balance">
              {t.inventory.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.inventory.subtitle}
            </p>
          </div>

          <a
            href="#pedido"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F38] hover:text-[#134E8E] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>{t.hero.secondaryCta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Filter toolbar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Category segmented control */}
            <div
              role="group"
              aria-label="Filter by vehicle category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat.value;
                return (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => onCategoryChange(cat.value)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#0B1F38] shadow-sm'
                        : 'text-slate-600 hover:text-[#0B1F38]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Search + Year + Sort */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 flex-1 lg:justify-end">
              <div className="relative flex-1 sm:max-w-[260px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.inventory.searchPlaceholder}
                  aria-label={t.inventory.searchPlaceholder}
                  className="w-full h-10 pl-9 pr-3 text-sm bg-slate-50 border border-slate-200 rounded-lg text-[#0B1F38] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F38] focus:bg-white"
                />
              </div>

              <select
                value={selectedYear}
                onChange={(e) => onYearChange(e.target.value)}
                aria-label={t.hero.quickSearch.yearLabel}
                className="h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg text-[#0B1F38] focus:outline-none focus:ring-2 focus:ring-[#0B1F38]"
              >
                <option value="">{t.inventory.allYears}</option>
                <option value="2022+">{t.inventory.year2022Plus}</option>
                <option value="2019-2021">{t.inventory.year2019to2021}</option>
                <option value="2018-">{t.inventory.year2018Below}</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as 'default' | 'low' | 'high')}
                aria-label="Ordenar inventario"
                className="h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg text-[#0B1F38] focus:outline-none focus:ring-2 focus:ring-[#0B1F38]"
              >
                <option value="default">{t.inventory.sortDefault}</option>
                <option value="low">{t.inventory.sortPriceAsc}</option>
                <option value="high">{t.inventory.sortPriceDesc}</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    onMaxPriceChange('');
                    onResetFilters();
                  }}
                  className="h-10 px-3 text-xs font-semibold text-slate-600 hover:text-[#0B1F38] inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{t.inventory.resetFilters}</span>
                </button>
              )}
            </div>
          </div>

          {/* Active max-price filter notice if triggered from hero quick search */}
          {maxPrice && (
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span>
                {t.hero.quickSearch.maxPriceLabel}:{' '}
                <strong className="font-mono tabular-nums text-[#0B1F38]">
                  USD {Number(maxPrice).toLocaleString('en-US')}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => onMaxPriceChange('')}
                className="text-[#134E8E] font-semibold hover:underline"
              >
                {t.inventory.compareClear}
              </button>
            </div>
          )}
        </div>

        {/* Compare action bar */}
        {comparedIds.length > 0 && (
          <div className="mb-6 bg-[#0B1F38] text-white rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="text-slate-300">{t.inventory.compareBarLabel}:</span>
              <span className="font-mono tabular-nums font-semibold text-[#F2B42D]">
                {comparedIds.join(' · ')}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenCompare}
                className="px-4 py-2 rounded-lg bg-[#F2B42D] text-[#0B1F38] text-xs font-bold hover:bg-[#f7c44f] transition-colors whitespace-nowrap shrink-0"
              >
                {t.inventory.compareOpen} ({comparedIds.length})
              </button>
              <button
                type="button"
                onClick={onClearCompare}
                className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {t.inventory.compareClear}
              </button>
            </div>
          </div>
        )}

        {/* 3-Column Vehicle Grid */}
        {vehicles.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
              {t.inventory.emptyState}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#0B1F38] text-white text-sm font-semibold hover:bg-[#133154] transition-colors"
            >
              {t.inventory.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((car) => {
              const isCompared = comparedIds.includes(car.id);
              return (
                <article
                  key={car.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(11,31,56,0.08)]"
                >
                  {/* Visual Studio Container */}
                  <div className="relative aspect-[16/10] w-full border-b border-slate-200/80">
                    <CarIllustration
                      category={car.category}
                      bodyTone={car.bodyTone}
                      uid={car.id}
                    />
                    <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium text-slate-600">
                      <span className="font-mono tabular-nums tracking-tight">
                        {car.id} · {t.inventory.demoLabel}
                      </span>
                      <span className="font-mono tabular-nums font-semibold text-[#0B1F38]">
                        {car.year}
                      </span>
                    </div>
                  </div>

                  {/* Card Body — Zero pill sandwiches, clean typographic hierarchy */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          {car.category} · {car.brand}
                        </p>
                        <h3 className="font-display text-lg font-bold text-[#0B1F38] tracking-tight mt-0.5">
                          {car.brand} {car.model}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">{car.trim}</p>
                      </div>
                      <p className="font-mono tabular-nums text-lg font-bold text-[#0B1F38] whitespace-nowrap">
                        USD {car.priceUsd.toLocaleString('en-US')}
                      </p>
                    </div>

                    {/* Technical metadata separated with middot */}
                    <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 tabular-nums">
                      <span>{car.mileageKm.toLocaleString('en-US')} km</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.fuel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.transmission[lang]}</span>
                    </div>

                    <p className="mt-3 text-xs text-slate-500 leading-relaxed flex-1">
                      {car.conditionSummary[lang]}
                    </p>

                    {/* Actions */}
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectVehicle(car)}
                        className="flex-1 h-10 px-4 rounded-lg bg-[#0B1F38] text-white text-xs font-semibold hover:bg-[#133154] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F38]"
                      >
                        {t.inventory.viewPassport}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(car.id)}
                        aria-pressed={isCompared}
                        className={`h-10 px-3.5 rounded-lg border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F38] ${
                          isCompared
                            ? 'bg-[#0B1F38]/5 border-[#0B1F38] text-[#0B1F38]'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-[#0B1F38]'
                        }`}
                      >
                        <GitCompare className="w-3.5 h-3.5" />
                        <span>{isCompared ? t.inventory.compared : t.inventory.compare}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
