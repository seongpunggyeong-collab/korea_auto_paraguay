import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { COPY, type Language } from '../data/translations';
import { WHATSAPP_CONFIG } from '../data/vehicles';

interface RequestSectionProps {
  lang: Language;
  prefilledModel: string;
  onNotify: (message: string) => void;
}

export const RequestSection: React.FC<RequestSectionProps> = ({
  lang,
  prefilledModel,
  onNotify,
}) => {
  const t = COPY[lang];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [model, setModel] = useState(prefilledModel);
  const [budget, setBudget] = useState('');
  const [category, setCategory] = useState('');
  const [year, setYear] = useState('');
  const [details, setDetails] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledModel) {
      setModel(prefilledModel);
      setPreparedMessage(null);
    }
  }, [prefilledModel]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = phone.replace(/\D/g, '');
    if (!name.trim() || digitsOnly.length < 8) {
      setErrorMsg(t.request.validationError);
      return;
    }

    setErrorMsg('');
    const lines =
      lang === 'es'
        ? [
            'Hola, quisiera consultar sobre un vehículo de Korea Auto Paraguay.',
            `Nombre: ${name.trim()}`,
            `WhatsApp: ${phone.trim()}`,
            `Marca / modelo: ${model.trim() || 'Por definir'}`,
            `Presupuesto: ${budget || 'Por definir'}`,
            `Tipo: ${category || 'Por definir'}`,
            `Año deseado: ${year.trim() || 'Por definir'}`,
            `Detalles: ${details.trim() || '—'}`,
          ]
        : [
            '안녕하세요, Korea Auto Paraguay 차량 수입 상담을 요청합니다.',
            `성함: ${name.trim()}`,
            `연락처: ${phone.trim()}`,
            `희망 모델: ${model.trim() || '미정'}`,
            `예상 예산: ${budget || '미정'}`,
            `차종: ${category || '미정'}`,
            `희망 연식: ${year.trim() || '미정'}`,
            `추가 요청: ${details.trim() || '—'}`,
          ];

    setPreparedMessage(lines.join('\n'));
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      onNotify(t.request.copiedToast);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(t.request.copiedToast);
    }
  };

  const hasOfficialWhatsapp = WHATSAPP_CONFIG.officialNumber.trim().length >= 8;
  const whatsappHref = preparedMessage
    ? `https://wa.me/${WHATSAPP_CONFIG.officialNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
        preparedMessage
      )}`
    : '#';

  return (
    <section id="pedido" className="py-16 lg:py-24 bg-[#0B1F38] text-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Copy */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-wider text-[#F2B42D]">
            {t.request.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-balance">
            {t.request.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.request.subtitle}
          </p>
          <p className="mt-6 pt-6 border-t border-white/15 text-xs text-slate-300/85 leading-relaxed">
            {t.request.disclaimer}
          </p>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 bg-white text-[#0F1E32] rounded-2xl p-6 sm:p-8 shadow-xl">
          {preparedMessage ? (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0B1F38]">
                  {t.request.previewTitle}
                </h3>
              </div>

              <pre className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-[#0B1F38] whitespace-pre-wrap font-sans leading-relaxed">
                {preparedMessage}
              </pre>

              {!hasOfficialWhatsapp && (
                <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
                  {t.request.configNotice}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-5 py-3 rounded-lg bg-[#0B1F38] text-white text-sm font-semibold hover:bg-[#133154] transition-colors inline-flex items-center gap-2"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{t.request.copyBtn}</span>
                </button>

                {hasOfficialWhatsapp && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-lg bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] transition-colors inline-flex items-center gap-2"
                  >
                    <span>{t.request.openWhatsappBtn}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setPreparedMessage(null)}
                  className="px-4 py-3 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  {t.request.resetForm}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="sm:col-span-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <label className="block">
                <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                  {t.request.fields.name}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.request.fields.namePlaceholder}
                  className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-[#0B1F38] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F38] focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                  {t.request.fields.phone}
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.request.fields.phonePlaceholder}
                  className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-[#0B1F38] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F38] focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                  {t.request.fields.model}
                </span>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder={t.request.fields.modelPlaceholder}
                  className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-[#0B1F38] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F38] focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                  {t.request.fields.budget}
                </span>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-[#0B1F38] focus:outline-none focus:ring-2 focus:ring-[#0B1F38] focus:bg-white"
                >
                  {t.request.fields.budgetOptions.map((opt, idx) => (
                    <option key={opt} value={idx === 0 ? '' : opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                  {t.request.fields.category}
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-[#0B1F38] focus:outline-none focus:ring-2 focus:ring-[#0B1F38] focus:bg-white"
                >
                  {t.request.fields.categoryOptions.map((opt, idx) => (
                    <option key={opt} value={idx === 0 ? '' : opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                  {t.request.fields.year}
                </span>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder={t.request.fields.yearPlaceholder}
                  className="w-full h-11 px-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-[#0B1F38] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F38] focus:bg-white"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                  {t.request.fields.details}
                </span>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={t.request.fields.detailsPlaceholder}
                  className="w-full p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-[#0B1F38] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1F38] focus:bg-white resize-y"
                />
              </label>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full h-12 rounded-lg bg-[#0B1F38] text-white text-sm font-semibold hover:bg-[#133154] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F38] focus-visible:ring-offset-2"
                >
                  {t.request.submitBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
