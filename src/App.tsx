import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InventorySection } from './components/InventorySection';
import { ProcessSection } from './components/ProcessSection';
import { RequestSection } from './components/RequestSection';
import { CompareModal, VehicleDetailModal } from './components/VehicleModal';
import { COPY, type Language } from './data/translations';
import { VEHICLES, type Vehicle, type VehicleCategory } from './data/vehicles';

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory | ''>('');
  const [selectedYear, setSelectedYear] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'low' | 'high'>('default');

  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(null);
  const [prefilledModel, setPrefilledModel] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(null), 2400);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const filteredVehicles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const maxBudget = maxPrice ? Number(maxPrice) : null;

    const result = VEHICLES.filter((car) => {
      const fullName = `${car.brand} ${car.model} ${car.trim} ${car.id}`.toLowerCase();
      if (query && !fullName.includes(query)) return false;
      if (selectedCategory && car.category !== selectedCategory) return false;

      if (selectedYear === '2022+' && car.year < 2022) return false;
      if (selectedYear === '2019-2021' && (car.year < 2019 || car.year > 2021)) return false;
      if (selectedYear === '2018-' && car.year > 2018) return false;

      if (maxBudget && car.priceUsd > maxBudget) return false;
      return true;
    });

    if (sortBy === 'low') {
      return [...result].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sortBy === 'high') {
      return [...result].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    return result;
  }, [searchQuery, selectedCategory, selectedYear, maxPrice, sortBy]);

  const comparedVehicles = useMemo(
    () => VEHICLES.filter((v) => comparedIds.includes(v.id)),
    [comparedIds]
  );

  const handleToggleCompare = (id: string) => {
    setComparedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showToast(t.inventory.maxCompareToast);
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleInquireFromModal = (vehicleLabel: string) => {
    setPrefilledModel(vehicleLabel);
    setActiveVehicle(null);
    setCompareOpen(false);
    const el = document.getElementById('pedido');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedYear('');
    setMaxPrice('');
    setSortBy('default');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#0F1E32]">
      <Header lang={lang} />

      <main className="flex-1">
        <Hero
          lang={lang}
          onLangChange={setLang}
          onQuickSearch={({ category, year, maxPrice: price }) => {
            setSelectedCategory(category);
            setSelectedYear(year);
            setMaxPrice(price);
          }}
        />

        <InventorySection
          lang={lang}
          vehicles={filteredVehicles}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          comparedIds={comparedIds}
          onToggleCompare={handleToggleCompare}
          onOpenCompare={() => setCompareOpen(true)}
          onClearCompare={() => setComparedIds([])}
          onSelectVehicle={setActiveVehicle}
        />

        <ProcessSection lang={lang} />

        <RequestSection
          lang={lang}
          prefilledModel={prefilledModel}
          onNotify={showToast}
        />
      </main>

      <Footer lang={lang} onLangChange={setLang} />

      <VehicleDetailModal
        lang={lang}
        vehicle={activeVehicle}
        onClose={() => setActiveVehicle(null)}
        onInquire={handleInquireFromModal}
      />

      <CompareModal
        lang={lang}
        vehicles={comparedVehicles}
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        onInquire={handleInquireFromModal}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-[#0B1F38] text-white text-xs font-semibold shadow-lg border border-white/15"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
