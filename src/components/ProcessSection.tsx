import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COPY, type Language } from '../data/translations';

interface ProcessSectionProps {
  lang: Language;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ lang }) => {
  const t = COPY[lang];

  return (
    <>
      {/* Process Band */}
      <section id="proceso" className="py-16 lg:py-24 bg-white border-y border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Asymmetric Editorial Anchor Panel */}
          <div className="lg:col-span-5 bg-[#0B1F38] text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#F2B42D]">
                {t.process.panelKicker}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-balance">
                {t.process.panelTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {t.process.panelBody}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <a
                href="#transparencia"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F2B42D] text-[#0B1F38] text-sm font-bold hover:bg-[#f7c44f] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B42D]"
              >
                <span>{t.process.panelCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Numbered Editorial Steps */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider text-[#134E8E]">
              {t.process.kicker}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F38] text-balance mb-8">
              {t.process.title}
            </h2>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {t.process.steps.map((step) => (
                <div
                  key={step.num}
                  className="py-5 grid grid-cols-[44px_1fr] gap-4 items-start"
                >
                  <span className="font-mono tabular-nums text-sm font-bold text-[#0B1F38] bg-[#F2B42D]/25 border border-[#F2B42D]/50 rounded-lg w-10 h-10 flex items-center justify-center">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0B1F38]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transparency & Digital Passport Standard */}
      <section id="transparencia" className="py-16 lg:py-24 bg-[#F5F7FA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#134E8E] mb-2">
              {t.transparency.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F38] text-balance">
              {t.transparency.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.transparency.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Card: Condition Sheet */}
            <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-8">
              <p className="text-xs font-semibold tracking-wider text-[#134E8E]">
                {t.transparency.leftCard.kicker}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0B1F38]">
                {t.transparency.leftCard.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.transparency.leftCard.desc}
              </p>

              <ul className="mt-6 space-y-3 pt-6 border-t border-slate-100">
                {t.transparency.leftCard.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#134E8E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Card: Digital Vehicle Passport */}
            <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-8">
              <p className="text-xs font-semibold tracking-wider text-[#134E8E]">
                {t.transparency.rightCard.kicker}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0B1F38]">
                {t.transparency.rightCard.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t.transparency.rightCard.desc}
              </p>

              <ol className="mt-6 space-y-3 pt-6 border-t border-slate-100">
                {t.transparency.rightCard.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#0B1F38] bg-slate-100 rounded px-1.5 py-0.5 shrink-0 mt-0.5">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
