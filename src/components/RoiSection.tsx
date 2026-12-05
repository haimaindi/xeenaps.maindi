import { useState } from 'react';
import type { CurrencyMode, LanguageMode } from '../types/landing';

interface RoiSectionProps {
  lang: LanguageMode;
  currency: CurrencyMode;
  onChangeCurrency: (currency: CurrencyMode) => void;
  onSelectPro: () => void;
}

export function RoiSection({
  lang,
  currency,
  onChangeCurrency,
  onSelectPro,
}: RoiSectionProps) {
  const [useAiReader, setUseAiReader] = useState(true);
  const [useCloudStorage, setUseCloudStorage] = useState(true);
  const [useAiWorkspace, setUseAiWorkspace] = useState(true);
  const [years, setYears] = useState<1 | 2 | 3>(1);

  const formattedUpdateDate = new Date().toLocaleDateString(
    lang === 'id' ? 'id-ID' : 'en-US',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  );

  const monthlyAiReaderIdr = 320000;
  const monthlyCloudStorageIdr = 95000;
  const monthlyAiWorkspaceIdr = 285000;

  const monthlyAiReaderUsd = 20;
  const monthlyCloudStorageUsd = 6;
  const monthlyAiWorkspaceUsd = 18;

  const monthlySaasIdr =
    (useAiReader ? monthlyAiReaderIdr : 0) +
    (useCloudStorage ? monthlyCloudStorageIdr : 0) +
    (useAiWorkspace ? monthlyAiWorkspaceIdr : 0);

  const monthlySaasUsd =
    (useAiReader ? monthlyAiReaderUsd : 0) +
    (useCloudStorage ? monthlyCloudStorageUsd : 0) +
    (useAiWorkspace ? monthlyAiWorkspaceUsd : 0);

  const totalMonths = years * 12;
  const totalSaasIdr = monthlySaasIdr * totalMonths;
  const totalSaasUsd = monthlySaasUsd * totalMonths;

  const xeenapsProLaunchIdr = 999000;
  const xeenapsProLaunchUsd = 129;

  const savingsIdr = Math.max(0, totalSaasIdr - xeenapsProLaunchIdr);
  const savingsUsd = Math.max(0, totalSaasUsd - xeenapsProLaunchUsd);

  const breakEvenMonthsIdr =
    monthlySaasIdr > 0 ? Math.ceil((xeenapsProLaunchIdr / monthlySaasIdr) * 10) / 10 : 0;
  const breakEvenMonthsUsd =
    monthlySaasUsd > 0 ? Math.ceil((xeenapsProLaunchUsd / monthlySaasUsd) * 10) / 10 : 0;

  const hasPaidSaasSelected = useAiReader || useCloudStorage || useAiWorkspace;
  const estimatedHoursSaved = years * 180;

  const formatIdr = (amount: number) => `Rp ${amount.toLocaleString('id-ID')}`;
  const formatUsd = (amount: number) => `$${amount.toLocaleString('en-US')}`;

  return (
    <section
      id="roi-calculator"
      className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Time + Money ROI Dual Framing */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="space-y-1 max-w-2xl">
              <p suppressHydrationWarning className="text-xs font-semibold text-sky-900">
                {lang === 'id'
                  ? `Nilai Investasi & ROI · Update Harga per ${formattedUpdateDate}`
                  : `Investment & ROI · Pricing Updated as of ${formattedUpdateDate}`}
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {lang === 'id'
                  ? 'Hitung Sendiri: Berapa Jam Kerja dan Biaya Langganan yang Bisa Anda Hemat'
                  : 'Calculate Your Saved Work Hours & Subscription Costs'}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Selama ini pakai tools gratisan (habis waktu pindah-pindah tab) atau sudah langganan aplikasi bulanan? Bandingkan langsung berapa banyak waktu dan biaya yang kembali ke Anda setelah beralih ke Xeenaps Pro sekali bayar.'
                  : 'Whether you currently piece together free tools (losing hours switching tabs) or pay monthly subscriptions, see how quickly a single Xeenaps Pro purchase pays back in both time and money.'}
              </p>
            </div>

            <div
              role="group"
              aria-label={lang === 'id' ? 'Mata Uang' : 'Currency'}
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 self-start sm:self-auto shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangeCurrency('IDR')}
                className={`min-h-11 px-3.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  currency === 'IDR'
                    ? 'bg-white text-sky-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                IDR (Rp)
              </button>
              <button
                type="button"
                onClick={() => onChangeCurrency('USD')}
                className={`min-h-11 px-3.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-white text-sky-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>

          {/* Highlight Bar for Free-Stack Users (Time Savings) */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="md:col-span-2 space-y-1">
              <p className="text-xs font-bold text-sky-900">
                {lang === 'id'
                  ? 'Selama Ini Pakai Kombinasi Tools Gratis (Rp 0/bln)?'
                  : 'Currently Using Free Tools Only ($0/mo)?'}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {lang === 'id'
                  ? 'Pindah-pindah antar 6+ aplikasi, upload ulang PDF, dan rekap laporan mengajar atau CV secara manual rata-rata memakan ±3,5 jam per minggu. Dengan satu ruang kerja Xeenaps Pro, Anda menghemat sekitar 180 jam kerja setahun, setara kurang dari Rp 2.800 per hari di tahun pertama.'
                  : 'Switching across 6+ free apps, re-uploading PDFs, and manually rebuilding CVs or teaching logs takes ~3.5 hours/week. One unified Xeenaps Pro workspace saves ~180 hours/year, under $0.36/day in year one.'}
              </p>
            </div>
            <div className="md:text-right space-y-0.5">
              <p className="text-xs text-slate-500">
                {lang === 'id'
                  ? `Estimasi Waktu Hemat (${years} Thn)`
                  : `Est. Time Saved (${years} Yr)`}
              </p>
              <p className="text-2xl font-extrabold font-mono tabular-nums text-sky-900">
                ±{estimatedHoursSaved} {lang === 'id' ? 'Jam' : 'Hours'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Controls */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-slate-800">
                  {lang === 'id'
                    ? 'Centang langganan berbayar yang juga ingin Anda hentikan (opsional):'
                    : 'Check any paid monthly tools you want to replace (optional):'}
                </p>

                <label className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white cursor-pointer min-h-12 transition-colors">
                  <span className="flex items-center gap-3 text-sm font-medium text-slate-800">
                    <input
                      type="checkbox"
                      checked={useAiReader}
                      onChange={(e) => setUseAiReader(e.target.checked)}
                      className="w-4 h-4 accent-sky-900 rounded"
                    />
                    <span>
                      {lang === 'id'
                        ? 'Asisten Baca & Riset AI (bulanan)'
                        : 'AI Research & Reading Assistant (monthly)'}
                    </span>
                  </span>
                  <span className="text-sm font-mono font-semibold text-slate-700 tabular-nums shrink-0">
                    {currency === 'IDR'
                      ? lang === 'id'
                        ? 'Rp 320.000/bln'
                        : 'Rp 320,000/mo'
                      : lang === 'id'
                        ? '$20/bln'
                        : '$20/mo'}
                  </span>
                </label>

                <label className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white cursor-pointer min-h-12 transition-colors">
                  <span className="flex items-center gap-3 text-sm font-medium text-slate-800">
                    <input
                      type="checkbox"
                      checked={useCloudStorage}
                      onChange={(e) => setUseCloudStorage(e.target.checked)}
                      className="w-4 h-4 accent-sky-900 rounded"
                    />
                    <span>
                      {lang === 'id'
                        ? 'Tambahan Penyimpanan Referensi (seperti Zot*ro / Mend*ley)'
                        : 'Extra Reference Storage (e.g. Zot*ro / Mend*ley)'}
                    </span>
                  </span>
                  <span className="text-sm font-mono font-semibold text-slate-700 tabular-nums shrink-0">
                    {currency === 'IDR'
                      ? lang === 'id'
                        ? 'Rp 95.000/bln'
                        : 'Rp 95,000/mo'
                      : lang === 'id'
                        ? '$6/bln'
                        : '$6/mo'}
                  </span>
                </label>

                <label className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white cursor-pointer min-h-12 transition-colors">
                  <span className="flex items-center gap-3 text-sm font-medium text-slate-800">
                    <input
                      type="checkbox"
                      checked={useAiWorkspace}
                      onChange={(e) => setUseAiWorkspace(e.target.checked)}
                      className="w-4 h-4 accent-sky-900 rounded"
                    />
                    <span>
                      {lang === 'id'
                        ? 'Aplikasi Catatan & Produktivitas AI (bulanan)'
                        : 'AI Notes & Productivity Workspace (monthly)'}
                    </span>
                  </span>
                  <span className="text-sm font-mono font-semibold text-slate-700 tabular-nums shrink-0">
                    {currency === 'IDR'
                      ? lang === 'id'
                        ? 'Rp 285.000/bln'
                        : 'Rp 285,000/mo'
                      : lang === 'id'
                        ? '$18/bln'
                        : '$18/mo'}
                  </span>
                </label>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-800">
                  {lang === 'id' ? 'Durasi Pemakaian:' : 'Usage Duration:'}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {([1, 2, 3] as const).map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setYears(yr)}
                      className={`min-h-11 px-3 py-2 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                        years === yr
                          ? 'bg-sky-900 border-sky-900 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {yr} {lang === 'id' ? 'Tahun' : yr === 1 ? 'Year' : 'Years'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Calculation Summary */}
            <div className="lg:col-span-5 rounded-2xl bg-slate-900 text-white p-6 space-y-5">
              {hasPaidSaasSelected ? (
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-300">
                    {lang === 'id'
                      ? `Total Biaya Langganan (${totalMonths} Bulan)`
                      : `Total Subscription Cost (${totalMonths} Months)`}
                  </p>
                  <p className="text-2xl font-extrabold font-mono tabular-nums text-slate-200 line-through">
                    {currency === 'IDR' ? formatIdr(totalSaasIdr) : formatUsd(totalSaasUsd)}
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-300">
                    {lang === 'id'
                      ? `Mode Stack Gratis (${totalMonths} Bulan)`
                      : `Free-Stack Mode (${totalMonths} Months)`}
                  </p>
                  <p className="text-lg font-bold text-slate-100">
                    {lang === 'id'
                      ? `±${estimatedHoursSaved} Jam Kerja Terselamatkan + Storage 2.250 MB`
                      : `~${estimatedHoursSaved} Work Hours Saved + 2,250 MB Storage`}
                  </p>
                </div>
              )}

              <div className="border-t border-slate-800 pt-4 space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-amber-400">
                    {lang === 'id'
                      ? 'Xeenaps PRO (Harga Diskon Saat Ini)'
                      : 'Xeenaps PRO (Current Discount Price)'}
                  </span>
                  <span className="font-mono text-slate-400">
                    {lang === 'id' ? 'Sisa 7/15 slot' : '7/15 left'}
                  </span>
                </div>
                <div className="flex items-baseline gap-2.5">
                  <p className="text-3xl font-extrabold font-mono tabular-nums text-white">
                    {currency === 'IDR'
                      ? formatIdr(xeenapsProLaunchIdr)
                      : formatUsd(xeenapsProLaunchUsd)}
                  </p>
                  <p className="text-xs font-mono tabular-nums text-slate-400 line-through">
                    {currency === 'IDR' ? 'Rp 1.490.000' : '$199'}
                  </p>
                </div>
                <p suppressHydrationWarning className="text-xs text-slate-400">
                  {lang === 'id'
                    ? `Update per ${formattedUpdateDate} · Sekali bayar selamanya`
                    : `Updated ${formattedUpdateDate} · One-time payment forever`}
                </p>
              </div>

              {hasPaidSaasSelected ? (
                <div className="border-t border-slate-800 pt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-400">
                      {lang === 'id' ? 'Estimasi Hemat' : 'Estimated Savings'}
                    </p>
                    <p className="text-lg font-bold font-mono tabular-nums text-emerald-400">
                      {currency === 'IDR' ? formatIdr(savingsIdr) : formatUsd(savingsUsd)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">
                      {lang === 'id' ? 'Balik Modal Dalam' : 'Break-Even In'}
                    </p>
                    <p className="text-lg font-bold font-mono tabular-nums text-white">
                      {currency === 'IDR'
                        ? breakEvenMonthsIdr > 0
                          ? `< ${Math.ceil(breakEvenMonthsIdr)} ${lang === 'id' ? 'Bulan' : 'Mo'}`
                          : '-'
                        : breakEvenMonthsUsd > 0
                          ? `< ${Math.ceil(breakEvenMonthsUsd)} ${lang === 'id' ? 'Bulan' : 'Mo'}`
                          : '-'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="border-t border-slate-800 pt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-400">
                      {lang === 'id' ? 'Kapasitas PDF' : 'PDF Capacity'}
                    </p>
                    <p className="text-lg font-bold font-mono tabular-nums text-emerald-400">
                      2.250 MB
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">
                      {lang === 'id' ? 'Slot Diskon' : 'Discount Quota'}
                    </p>
                    <p className="text-lg font-bold font-mono tabular-nums text-amber-400">
                      {lang === 'id' ? 'Sisa 7 Slot' : '7 Spots Left'}
                    </p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={onSelectPro}
                className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-bold transition-colors cursor-pointer"
              >
                {lang === 'id'
                  ? 'Ambil Harga Diskon Sekarang (Sisa 7 Slot)'
                  : 'Claim Discount Price Now (7 Spots Left)'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
