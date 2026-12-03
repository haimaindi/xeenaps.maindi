import { useState } from 'react';
import type { CurrencyMode, LanguageMode } from '../types/landing';

interface WhyAndRoiSectionProps {
  lang: LanguageMode;
  currency: CurrencyMode;
  onChangeCurrency: (currency: CurrencyMode) => void;
  onSelectPro: () => void;
}

export function WhyAndRoiSection({
  lang,
  currency,
  onChangeCurrency,
  onSelectPro,
}: WhyAndRoiSectionProps) {
  const [useAiReader, setUseAiReader] = useState(true);
  const [useCloudStorage, setUseCloudStorage] = useState(true);
  const [useAiWorkspace, setUseAiWorkspace] = useState(true);
  const [years, setYears] = useState<1 | 2 | 3>(1);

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

  const formatIdr = (amount: number) => `Rp ${amount.toLocaleString('id-ID')}`;
  const formatUsd = (amount: number) => `$${amount.toLocaleString('en-US')}`;

  return (
    <section id="why-xeenaps" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* UVP & 4 Core USPs in Plain User Language */}
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold text-sky-900">
              {lang === 'id'
                ? 'Keunggulan Utama · Cara Kerja Lebih Pintar & Mudah'
                : 'Core Advantages · Smarter & Easier Daily Workflow'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
              {lang === 'id'
                ? 'Perubahan kebiasaan dan cara kerja menjadi lebih pintar, rapi, dan tanpa biaya langganan.'
                : 'Transform how you learn and work into a smarter, organized habit without monthly fees.'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-semibold text-sky-900">01.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id' ? 'Sekali Bayar Seumur Hidup' : 'Pay Once, Use Forever'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Tidak ada tagihan bulanan wajib untuk memakai aplikasi. Anda beli sekali, aplikasi pribadi siap langsung dipakai seterusnya.'
                  : 'Zero mandatory monthly billing just to keep using your app. Pay once and keep your personal app running.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-semibold text-sky-900">02.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'Kapasitas Seperti Tanpa Batas'
                  : 'Virtually Unlimited Capacity'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Tanpa biaya langganan penyimpanan bulanan. Jika kapasitas penuh, cukup sekali bayar Add-On Extra Storage untuk memperluas ruang simpan Anda.'
                  : 'No monthly storage fees. Whenever your storage fills up, simply add Extra Storage once to expand your space.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-semibold text-sky-900">03.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id' ? 'AI Seperti Tanpa Batas' : 'Virtually Unlimited AI'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Tanpa biaya langganan AI bulanan. Bila batas pemakaian AI mulai habis, cukup sekali bayar Add-On Extra AI Key untuk limit yang jauh lebih panjang.'
                  : 'No monthly AI subscription. If your AI usage limit runs low, a single Add-On Extra AI Key purchase extends your capacity.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-semibold text-sky-900">04.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id' ? 'Satu Pengguna, Satu Aplikasi' : 'One User, One Private App'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Setiap pengguna mendapat aplikasi jadi dengan database dan tempat penyimpanan milik masing-masing, sehingga aman dan terbebas dari risiko tercampur.'
                  : 'Every user receives a ready-to-use app with their own separate database and file storage, free from co-mingling risks.'}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive ROI Cost Calculator */}
        <div
          id="roi-calculator"
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-extrabold text-sky-900">
                {lang === 'id'
                  ? 'Perbandingan Biaya vs Aplikasi Berlangganan'
                  : 'Cost Comparison vs Monthly Subscription Apps'}
              </h3>
              <p className="text-sm text-slate-600">
                {lang === 'id'
                  ? 'Hitung berapa banyak biaya yang Anda hemat dengan sistem sekali bayar Xeenaps Pro.'
                  : 'See how much you save by switching from recurring monthly tools to a one-time Xeenaps Pro purchase.'}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Controls */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-slate-800">
                  {lang === 'id'
                    ? 'Pilih aplikasi berlangganan yang biasa Anda bayar per bulan:'
                    : 'Select monthly tools you currently pay for:'}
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
                        ? 'Tambahan Penyimpanan Referensi (seperti Zot**o / Men**ley)'
                        : 'Extra Reference Storage (e.g. Zot**o / Men**ley)'}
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

              <div className="border-t border-slate-800 pt-4 space-y-1">
                <p className="text-xs font-medium text-amber-400">
                  {lang === 'id'
                    ? 'Xeenaps PRO (Sekali Bayar)'
                    : 'Xeenaps PRO (One-Time Payment)'}
                </p>
                <p className="text-3xl font-extrabold font-mono tabular-nums text-white">
                  {currency === 'IDR'
                    ? formatIdr(xeenapsProLaunchIdr)
                    : formatUsd(xeenapsProLaunchUsd)}
                </p>
              </div>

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

              <button
                type="button"
                onClick={onSelectPro}
                className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-bold transition-colors cursor-pointer"
              >
                {lang === 'id' ? 'Ambil Xeenaps PRO Sekarang' : 'Get Xeenaps PRO Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
