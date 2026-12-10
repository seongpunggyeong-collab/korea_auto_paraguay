import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Wrench, X } from 'lucide-react';
import { COPY, type Language } from '../data/translations';
import type { Vehicle } from '../data/vehicles';
import { BrandLogo } from './BrandLogo';
import { CarIllustration } from './CarIllustration';

interface VehicleDetailModalProps {
  lang: Language;
  vehicle: Vehicle | null;
  onClose: () => void;
  onInquire: (vehicleLabel: string) => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  lang,
  vehicle,
  onClose,
  onInquire,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'inspection' | 'parts'>('summary');
  const t = COPY[lang];

  useEffect(() => {
    setActiveTab('summary');
  }, [vehicle?.id]);

  useEffect(() => {
    if (!vehicle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const specs = [
    { label: t.modal.labels.year, value: String(vehicle.year) },
    { label: t.modal.labels.mileage, value: `${vehicle.mileageKm.toLocaleString('en-US')} km` },
    { label: t.modal.labels.fuel, value: vehicle.fuel[lang] },
    { label: t.modal.labels.transmission, value: vehicle.transmission[lang] },
    { label: t.modal.labels.engine, value: vehicle.engine },
    { label: t.modal.labels.drivetrain, value: vehicle.drivetrain },
    { label: t.modal.labels.color, value: vehicle.colorName[lang] },
    { label: t.modal.labels.origin, value: vehicle.originCity[lang] },
    { label: t.modal.labels.availability, value: vehicle.availability[lang] },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071424]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-slate-200 shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono tabular-nums text-xs font-semibold text-slate-500">
              {vehicle.id} · {vehicle.category}
            </p>
            <h3
              id="vehicle-modal-title"
              className="font-display text-xl font-bold text-[#0B1F38]"
            >
              {vehicle.brand} {vehicle.model} {vehicle.trim}
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono tabular-nums text-lg font-bold text-[#0B1F38]">
              USD {vehicle.priceUsd.toLocaleString('en-US')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.modal.labels.close}
              className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B1F38] flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Visual Showcase */}
        <div className="aspect-[16/8] w-full border-b border-slate-200">
          <CarIllustration
            category={vehicle.category}
            bodyTone={vehicle.bodyTone}
            uid={`modal-${vehicle.id}`}
          />
        </div>

        {/* Tabs */}
        <div className="px-6 pt-5">
          <div
            role="tablist"
            className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg"
          >
            {(
              [
                { id: 'summary', label: t.modal.tabs.summary },
                { id: 'inspection', label: t.modal.tabs.inspection },
                { id: 'parts', label: t.modal.tabs.parts },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-white text-[#0B1F38] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1F38]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6 space-y-5">
          {activeTab === 'summary' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {specs.map((spec) => (
                  <div key={spec.label} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <p className="text-[11px] font-medium text-slate-500">{spec.label}</p>
                    <p className="mt-1 text-sm font-semibold text-[#0B1F38] tabular-nums">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{vehicle.demoNote[lang]}</p>
            </>
          )}

          {activeTab === 'inspection' && (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {vehicle.inspectionPoints.map((pt, i) => (
                <div key={i} className="p-4 bg-white flex items-start gap-3">
                  {pt.verified ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#0B1F38]">{pt.area[lang]}</p>
                      <span className="text-xs font-medium text-slate-600">{pt.status[lang]}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">{pt.detail[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'parts' && (
            <ul className="space-y-2.5">
              {vehicle.replacedParts.map((part, i) => (
                <li
                  key={i}
                  className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-3 text-sm text-[#0B1F38]"
                >
                  <Wrench className="w-4 h-4 text-[#134E8E] shrink-0" />
                  <span>{part[lang]}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Prototype transparency notice */}
          <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
            {t.modal.labels.demoWarning}
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <BrandLogo variant="light" className="h-9 w-auto opacity-90" />
            <div className="flex flex-wrap items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {t.modal.labels.close}
              </button>
              <button
                type="button"
                onClick={() => onInquire(`${vehicle.brand} ${vehicle.model} ${vehicle.year} (${vehicle.id})`)}
                className="px-5 py-2.5 rounded-lg bg-[#0B1F38] text-white text-sm font-semibold hover:bg-[#133154] transition-colors"
              >
                {t.modal.labels.inquireUnit}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface CompareModalProps {
  lang: Language;
  vehicles: Vehicle[];
  isOpen: boolean;
  onClose: () => void;
  onInquire: (vehicleLabel: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  lang,
  vehicles,
  isOpen,
  onClose,
  onInquire,
}) => {
  const t = COPY[lang];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || vehicles.length === 0) return null;

  const rows: Array<{ label: string; render: (v: Vehicle) => string }> = [
    { label: t.modal.labels.year, render: (v) => String(v.year) },
    { label: t.modal.labels.mileage, render: (v) => `${v.mileageKm.toLocaleString('en-US')} km` },
    { label: t.modal.labels.fuel, render: (v) => v.fuel[lang] },
    { label: t.modal.labels.transmission, render: (v) => v.transmission[lang] },
    { label: t.modal.labels.engine, render: (v) => v.engine },
    { label: t.modal.labels.drivetrain, render: (v) => v.drivetrain },
    { label: t.modal.labels.availability, render: (v) => v.availability[lang] },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071424]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-y-auto border border-slate-200 shadow-2xl">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h3 id="compare-modal-title" className="font-display text-xl font-bold text-[#0B1F38]">
              {t.modal.labels.compareTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.modal.labels.compareSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.labels.close}
            className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B1F38] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 pr-4 text-xs font-semibold text-slate-500 w-36">
                  {t.modal.labels.specHeader}
                </th>
                {vehicles.map((v) => (
                  <th key={v.id} className="py-3 px-4 align-top">
                    <p className="font-mono tabular-nums text-[11px] font-medium text-slate-500">
                      {v.id}
                    </p>
                    <p className="font-display text-base font-bold text-[#0B1F38]">
                      {v.brand} {v.model}
                    </p>
                    <p className="font-mono tabular-nums text-sm font-bold text-[#134E8E] mt-1">
                      USD {v.priceUsd.toLocaleString('en-US')}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="py-3 pr-4 text-xs font-semibold text-slate-500">{row.label}</td>
                  {vehicles.map((v) => (
                    <td key={v.id} className="py-3 px-4 text-[#0B1F38] tabular-nums">
                      {row.render(v)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="py-4 pr-4" />
                {vehicles.map((v) => (
                  <td key={v.id} className="py-4 px-4">
                    <button
                      type="button"
                      onClick={() => onInquire(`${v.brand} ${v.model} ${v.year} (${v.id})`)}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1F38] text-white text-xs font-semibold hover:bg-[#133154] transition-colors whitespace-nowrap"
                    >
                      {t.modal.labels.inquireUnit}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
