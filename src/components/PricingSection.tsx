import { Check } from 'lucide-react';
import type { AddOnOption, CurrencyMode, LanguageMode, TierId } from '../types/landing';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PricingSectionProps {
  lang: LanguageMode;
  currency: CurrencyMode;
  onChangeCurrency: (currency: CurrencyMode) => void;
  onSelectTier: (tier: TierId) => void;
}

const TOTAL_DISCOUNT_SLOTS = 15;
const FILLED_DISCOUNT_SLOTS = 8;
const REMAINING_DISCOUNT_SLOTS = TOTAL_DISCOUNT_SLOTS - FILLED_DISCOUNT_SLOTS;

export const ADDON_OPTIONS: AddOnOption[] = [
  {
    id: 'extra-storage',
    titleId: 'Add-On Extra Storage',
    titleEn: 'Add-On Extra Storage',
    priceIdr: 'Rp 150.000',
    priceUsd: '$15',
    descId:
      'Biaya konfigurasi sekali bayar untuk menambah kapasitas penyimpanan baru saat ruang simpan 2.250 MB Anda penuh. Tanpa sewa bulanan.',
    descEn:
      'One-time configuration fee to add new storage capacity whenever your 2,250 MB space fills up. Zero monthly rent.',
  },
  {
    id: 'extra-ai-usage',
    titleId: 'Add-On Extra AI Usage',
    titleEn: 'Add-On Extra AI Usage',
    priceIdr: 'Rp 150.000',
    priceUsd: '$15',
    descId:
      'Biaya konfigurasi sekali bayar untuk menaikkan batas penggunaan AI saat kuota harian/bulanan terasa tidak cukup memenuhi kebutuhan Anda. Tanpa langganan bulanan.',
    descEn:
      'One-time configuration fee to raise your AI usage ceiling when daily or monthly AI limits feel insufficient for your needs. Zero monthly subscription.',
  },
];

export function PricingSection({
  lang,
  currency,
  onChangeCurrency,
  onSelectTier,
}: PricingSectionProps) {
  const formattedUpdateDate = new Date().toLocaleDateString(
    lang === 'id' ? 'id-ID' : 'en-US',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  );

  const csWhatsappHref = `https://wa.me/6285743147338?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo Tim CS Xeenaps by Maindi, saya ingin mengamankan salah satu dari 7 slot tersisa harga diskon Batch 1 untuk aplikasi Xeenaps pribadi sebelum harga berubah.'
      : 'Hello Xeenaps by Maindi CS Team, I would like to claim one of the 7 remaining Batch 1 discount spots for my private Xeenaps app before prices change.',
  )}`;

  const slotSegments = Array.from({ length: TOTAL_DISCOUNT_SLOTS }, (_, index) => ({
    index,
    isFilled: index < FILLED_DISCOUNT_SLOTS,
  }));

  return (
    <section id="pricing" className="py-14 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Currency Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p suppressHydrationWarning className="text-xs font-semibold text-sky-900">
              {lang === 'id'
                ? `Xeenaps Versi 2.0 · Harga Update per ${formattedUpdateDate} · Sekali Bayar Tanpa Langganan Aplikasi`
                : `Xeenaps Version 2.0 · Pricing Updated as of ${formattedUpdateDate} · One-Time Payment, No App Subscription`}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
              {lang === 'id'
                ? 'Daripada habis jutaan per tahun untuk langganan banyak aplikasi terpisah, amankan aplikasi pribadi Anda sebelum slot diskon Batch 1 habis.'
                : 'Instead of spending hundreds every year across separate subscriptions, secure your private app before Batch 1 discount pricing ends.'}
            </h2>
          </div>

          <div
            role="group"
            aria-label={lang === 'id' ? 'Mata Uang Harga' : 'Pricing Currency'}
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeCurrency('IDR')}
              className={`min-h-11 px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                currency === 'IDR'
                  ? 'bg-sky-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Indonesia (IDR)
            </button>
            <button
              type="button"
              onClick={() => onChangeCurrency('USD')}
              className={`min-h-11 px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                currency === 'USD'
                  ? 'bg-sky-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Global (USD)
            </button>
          </div>
        </div>

        {/* Batch 1 Live Quota & Urgency Notice */}
        <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
              <span className="text-sky-900 font-bold">
                {lang === 'id' ? 'Kuota Harga Diskon Batch 1' : 'Batch 1 Discount Quota'}
              </span>
              <span aria-hidden="true">·</span>
              <span suppressHydrationWarning>
                {lang === 'id'
                  ? `Update per ${formattedUpdateDate}`
                  : `As of ${formattedUpdateDate}`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-bold text-amber-900">
                {lang === 'id'
                  ? `${FILLED_DISCOUNT_SLOTS}/${TOTAL_DISCOUNT_SLOTS} Terisi · Sisa ${REMAINING_DISCOUNT_SLOTS} Slot`
                  : `${FILLED_DISCOUNT_SLOTS}/${TOTAL_DISCOUNT_SLOTS} Claimed · ${REMAINING_DISCOUNT_SLOTS} Spots Left`}
              </span>
            </div>

            <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
              {lang === 'id'
                ? `Hanya tersedia untuk 15 pengguna pertama: 8 slot sudah terisi, tinggal ${REMAINING_DISCOUNT_SLOTS} slot lagi sebelum harga kembali ke tarif normal.`
                : `Strictly limited to the first 15 users: 8 spots are already claimed, with only ${REMAINING_DISCOUNT_SLOTS} discount spots remaining before prices increase.`}
            </p>

            {/* 15-Slot Segmented Meter using pure Tailwind rem utilities */}
            <div
              aria-label={
                lang === 'id'
                  ? `${FILLED_DISCOUNT_SLOTS} dari ${TOTAL_DISCOUNT_SLOTS} slot terisi`
                  : `${FILLED_DISCOUNT_SLOTS} of ${TOTAL_DISCOUNT_SLOTS} spots claimed`
              }
              className="flex items-center gap-1 pt-1"
            >
              {slotSegments.map((segment) => (
                <span
                  key={segment.index}
                  className={`flex-1 h-2 rounded-full ${
                    segment.isFilled ? 'bg-sky-900' : 'bg-amber-200'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectTier('pro')}
            className="inline-flex items-center justify-center min-h-12 px-5 py-3 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'id'
              ? 'Order Sekarang Sebelum Harga Berubah'
              : 'Order Now Before Prices Change'}
          </button>
        </div>

        {/* 3 Tier Decoy Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* BASIC */}
          <div className="bg-slate-50/50 border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500">
                  {lang === 'id' ? 'Paket Belajar Inti' : 'Core Study App'}
                </p>
                <h3 className="text-xl font-extrabold text-slate-900">BASIC</h3>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-400 line-through font-mono tabular-nums">
                  {currency === 'IDR' ? 'Rp 499.000' : '$59'}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
                    {currency === 'IDR' ? 'Rp 399.000' : '$49'}
                  </span>
                  <span suppressHydrationWarning className="text-xs text-slate-500">
                    {lang === 'id'
                      ? `sekali bayar · per ${formattedUpdateDate}`
                      : `one-time · as of ${formattedUpdateDate}`}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600">
                {lang === 'id'
                  ? 'Cocok untuk mahasiswa maupun pembelajar aktif yang fokus pada pustaka pintar & catatan.'
                  : 'Ideal for students and active learners focused on smart library & study notes.'}
              </p>

              <ul className="space-y-2.5 text-sm text-slate-700 pt-2 border-t border-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Smart Library (Autofill, Spaced Repetition, MindMap/Visual/Audio/Video, PPT, Soal, AI Consultation)'
                      : 'Smart Library (Autofill, Spaced Repetition, MindMap/Visual/Audio/Video, PPT, Quiz, AI Consultation)'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Pencarian Literatur (Mode Umum, PICO, PEO & SPIDER)'
                      : 'Find Literature (General, PICO, PEO & SPIDER modes)'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Beranda Ringkas, Folder & Buku Catatan'
                      : 'Dashboard, Folders & Notebook'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Storage awal 2.250 MB (±1.100–1.500+ PDF jurnal) + database terpisah'
                      : '2,250 MB initial storage (~1,100–1,500+ PDFs) + isolated private database'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Akses fleksibel Desktop, Laptop, Tablet & Smartphone'
                      : 'Flexible access across Desktop, Laptop, Tablet & Smartphone'}
                  </span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTier('basic')}
              className="w-full min-h-11 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
            >
              {lang === 'id' ? 'Order Basic (Sisa 7 Slot)' : 'Order Basic (7 Spots Left)'}
            </button>
          </div>

          {/* PLUS (Decoy) */}
          <div className="bg-slate-50/50 border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500">
                  {lang === 'id' ? 'Paket Riset & Publikasi' : 'Researcher Suite'}
                </p>
                <h3 className="text-xl font-extrabold text-slate-900">PLUS</h3>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-400 line-through font-mono tabular-nums">
                  {currency === 'IDR' ? 'Rp 1.099.000' : '$129'}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
                    {currency === 'IDR' ? 'Rp 849.000' : '$109'}
                  </span>
                  <span suppressHydrationWarning className="text-xs text-slate-500">
                    {lang === 'id'
                      ? `sekali bayar · per ${formattedUpdateDate}`
                      : `one-time · as of ${formattedUpdateDate}`}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600">
                {lang === 'id'
                  ? 'Semua fitur Basic ditambah modul riset, brainstorming ide, dan data publikasi.'
                  : 'All Basic features plus systematic literature review, brainstorming, and publication tracking.'}
              </p>

              <ul className="space-y-2.5 text-sm text-slate-700 pt-2 border-t border-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>{lang === 'id' ? 'Seluruh fitur Basic' : 'All Basic features'}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Tinjauan Literatur ala Ray*an'
                      : 'Ray*an-style Literature Review'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Brainstorming Ide Riset Berbantuan AI'
                      : 'AI-Assisted Brainstorming for Research Idea'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Manajemen Data Riset & Data Publikasi'
                      : 'Research Data Management & Publication Data'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Storage awal 2.250 MB (±1.100–1.500+ PDF) + akses lintas perangkat'
                      : '2,250 MB initial storage (~1,100–1,500+ PDFs) + cross-device access'}
                  </span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTier('plus')}
              className="w-full min-h-11 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
            >
              {lang === 'id' ? 'Order Plus (Sisa 7 Slot)' : 'Order Plus (7 Spots Left)'}
            </button>
          </div>

          {/* PRO (Best Value Target) */}
          <div className="bg-white border-2 border-sky-900 rounded-2xl p-6 sm:p-7 shadow-md flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-sky-900">
                    {lang === 'id'
                      ? 'Paket Akademik Lengkap · Nilai Terbaik'
                      : 'Complete Academic App · Best Value'}
                  </p>
                  <h3 className="text-xl font-extrabold text-sky-900">PRO</h3>
                </div>
                <span className="text-xs font-mono font-bold text-amber-800 whitespace-nowrap shrink-0">
                  {lang === 'id' ? '7/15 Slot Tersisa' : '7/15 Spots Left'}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-400 line-through font-mono tabular-nums">
                  {currency === 'IDR' ? 'Rp 1.490.000' : '$199'}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-sky-900 font-mono tabular-nums">
                    {currency === 'IDR' ? 'Rp 999.000' : '$129'}
                  </span>
                  <span suppressHydrationWarning className="text-xs text-slate-500">
                    {lang === 'id'
                      ? `sekali bayar · per ${formattedUpdateDate}`
                      : `one-time · as of ${formattedUpdateDate}`}
                  </span>
                </div>
                <p className="text-xs font-semibold text-emerald-700">
                  {lang === 'id'
                    ? currency === 'IDR'
                      ? 'Hanya selisih Rp 150.000 dari Plus, langsung dapat seluruh fitur lengkap!'
                      : 'Hanya selisih $20 dari Plus, langsung dapat seluruh fitur lengkap!'
                    : currency === 'IDR'
                      ? 'Only Rp 150,000 more than Plus, unlocking every feature in one complete package!'
                      : 'Only $20 more than Plus, unlocking every feature in one complete package!'}
                </p>
              </div>

              <p className="text-sm text-slate-600">
                {lang === 'id'
                  ? 'Solusi lengkap untuk dosen, peneliti, dan mahasiswa pascasarjana agar kerja jauh lebih pintar.'
                  : 'The complete workspace for lecturers, researchers, and graduate scholars.'}
              </p>

              <ul className="space-y-2.5 text-sm text-slate-700 pt-2 border-t border-slate-100">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id' ? 'Seluruh fitur Basic & Plus' : 'All Basic & Plus features'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Manajemen Pengajaran Lengkap'
                      : 'Comprehensive Teaching Management'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Bank Soal & Mode Latihan Ujian'
                      : 'Question Bank & Focused Exam Mode'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Rekam Aktivitas Akademik (Publikasi, Hibah, Seminar, Penghargaan, dll.)'
                      : 'Activities Record (Publications, Grants, Seminars, Awards)'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id' ? 'Pembuat CV Otomatis' : 'Automated CV Generator'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Storage awal 2.250 MB (±1.100–1.500+ PDF) + akses semua perangkat'
                      : '2,250 MB initial storage (~1,100–1,500+ PDFs) + all-device access'}
                  </span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTier('pro')}
              className="w-full min-h-12 px-4 py-3 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
            >
              {lang === 'id'
                ? 'Order Pro Sekarang Sebelum Harga Berubah'
                : 'Order Pro Now Before Prices Change'}
            </button>
          </div>
        </div>

        {/* Supported Payment Methods Micro-Strip */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
          <p className="font-semibold text-slate-800">
            {lang === 'id'
              ? 'Metode Pembayaran yang Didukung (via Konfirmasi CS WhatsApp):'
              : 'Supported Payment Methods (Confirmed via WhatsApp CS):'}
          </p>
          <p className="font-mono text-slate-700">
            {lang === 'id'
              ? 'QRIS · Transfer Bank / Virtual Account · E-Wallet · Global Payment'
              : 'QRIS · Bank Transfer / Virtual Account · E-Wallet · Global Payment'}
          </p>
        </div>

        {/* Add-Ons & Xeenaps Priority */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          {/* Add-On Ekspansi & Upgrade Tier */}
          <div className="lg:col-span-7 bg-slate-50/60 border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900">
                  {lang === 'id'
                    ? 'Add-On Sekali Bayar (Ekspansi & Upgrade Paket)'
                    : 'One-Time Add-Ons (Expansion & Tier Upgrades)'}
                </h3>
                <span suppressHydrationWarning className="text-xs font-mono text-slate-500">
                  {lang === 'id'
                    ? `Update per ${formattedUpdateDate}`
                    : `As of ${formattedUpdateDate}`}
                </span>
              </div>
              <p className="text-sm text-slate-600">
                {lang === 'id'
                  ? 'Tetap tanpa biaya sewa bulanan. Tambah kapasitas atau naik tingkat hanya saat Anda butuh.'
                  : 'Zero monthly rent. Expand your limits or upgrade your tier only when needed.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ADDON_OPTIONS.map((addon) => (
                <div
                  key={addon.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900 leading-snug">
                      {lang === 'id' ? addon.titleId : addon.titleEn}
                    </h4>
                    <span className="text-sm font-mono font-bold text-sky-900 whitespace-nowrap shrink-0 tabular-nums">
                      {currency === 'IDR' ? addon.priceIdr : addon.priceUsd}{' '}
                      <span className="text-xs font-normal text-slate-500">
                        {lang === 'id' ? '/ Upgrade' : '/ Upgrade'}
                      </span>
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'id' ? addon.descId : addon.descEn}
                  </p>
                </div>
              ))}
            </div>

            {/* Tier Upgrade Pricing Table */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'id'
                  ? 'Biaya Upgrade Paket (Pindah Tier di Kemudian Hari)'
                  : 'Tier Upgrade Pricing (Switch Plans Anytime)'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700">
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 space-y-0.5">
                  <p className="font-semibold text-slate-900">Basic → Plus</p>
                  <p className="font-mono text-sky-900">
                    {lang === 'id'
                      ? currency === 'IDR'
                        ? 'Selisih harga + Rp 150.000'
                        : 'Selisih harga + $15'
                      : currency === 'IDR'
                        ? 'Price diff + Rp 150,000'
                        : 'Price diff + $15'}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 space-y-0.5">
                  <p className="font-semibold text-slate-900">Plus → Pro</p>
                  <p className="font-mono text-sky-900">
                    {lang === 'id'
                      ? currency === 'IDR'
                        ? 'Selisih harga + Rp 150.000'
                        : 'Selisih harga + $15'
                      : currency === 'IDR'
                        ? 'Price diff + Rp 150,000'
                        : 'Price diff + $15'}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 space-y-0.5">
                  <p className="font-semibold text-slate-900">Basic → Pro</p>
                  <p className="font-mono text-sky-900">
                    {lang === 'id'
                      ? currency === 'IDR'
                        ? 'Selisih harga + Rp 150.000'
                        : 'Selisih harga + $15'
                      : currency === 'IDR'
                        ? 'Price diff + Rp 150,000'
                        : 'Price diff + $15'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Xeenaps Priority & Maintenance Policy */}
          <div className="lg:col-span-5 bg-slate-50/60 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="space-y-1 border-b border-slate-200 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">Xeenaps Priority</h3>
                  <span className="text-base font-mono font-extrabold text-sky-900 tabular-nums">
                    {currency === 'IDR'
                      ? lang === 'id'
                        ? 'Rp 25.000/bln'
                        : 'Rp 25,000/mo'
                      : lang === 'id'
                        ? '$3/bln'
                        : '$3/mo'}
                  </span>
                </div>
                <p className="text-sm text-slate-600">
                  {lang === 'id'
                    ? 'Keanggotaan prioritas opsional. Tanpa berlangganan pun, aplikasi versi Anda tetap bisa digunakan untuk jangka panjang.'
                    : 'Optional priority membership. Even without subscribing, your purchased app version continues working long-term.'}
                </p>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Prioritas Maintenance saat membutuhkan bantuan'
                      : 'Priority Maintenance whenever assistance is needed'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Free Konsultasi penggunaan & optimalisasi alur kerja'
                      : 'Free Consultation for usage & workflow optimization'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Diskon 10% untuk semua Add-On (Upgrade Tier, Extra Storage, & Extra AI Usage)'
                      : '10% Discount on all Add-Ons (Tier Upgrades, Extra Storage, & Extra AI Usage)'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <p className="text-xs font-bold text-slate-900">
                {lang === 'id' ? 'Ketentuan Maintenance' : 'Maintenance Policy'}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Perbaikan gratis 100% berlaku khusus apabila murni terjadi bug atau kesalahan sistem dari sisi developer. Apabila kendala disebabkan oleh kesalahan penggunaan atau perubahan dari sisi pengguna, serta permintaan penyesuaian khusus di luar cakupan aplikasi, maka penanganannya dikenakan biaya layanan.'
                  : '100% free fixes apply strictly when a bug or system error originates purely from the developer side. Issues caused by user-side mistakes, user modifications, or custom requests outside standard app scope carry a service fee.'}
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer & Alur Pembelian CS WhatsApp */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-200 pb-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold text-sky-900">
                {lang === 'id'
                  ? `Xeenaps Versi 2.0 · Sisa ${REMAINING_DISCOUNT_SLOTS} dari ${TOTAL_DISCOUNT_SLOTS} Slot Diskon`
                  : `Xeenaps Version 2.0 · ${REMAINING_DISCOUNT_SLOTS} of ${TOTAL_DISCOUNT_SLOTS} Discount Spots Left`}
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                {lang === 'id'
                  ? 'Transparansi Aplikasi & Ketentuan Penting'
                  : 'App Transparency & Important Disclaimers'}
              </h3>
            </div>

            <a
              href={csWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-12 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>
                {lang === 'id'
                  ? 'Amankan Slot via WhatsApp CS'
                  : 'Claim Spot via WhatsApp CS'}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">01.</p>
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'id'
                  ? 'Aplikasi Siap Pakai Versi Terkini (Versi 2.0)'
                  : 'Ready-to-Use Latest Release (Version 2.0)'}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Anda langsung menerima aplikasi siap pakai versi rilis terkini yang tercantum di web ini saat pembelian (saat ini Versi 2.0). Aplikasi bisa diakses dan di-install di Desktop, Laptop, Tablet, dan Smartphone layaknya aplikasi ringan.'
                  : 'You receive a ready-to-use app at the latest release version displayed on this site at purchase (currently Version 2.0). Access and install it directly on Desktop, Laptop, Tablet, and Smartphone like a lightweight app.'}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">02.</p>
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'id'
                  ? 'Tanpa Update Otomatis, Bisa Order Upgrade Request'
                  : 'No Automatic Updates, Upgrade Requests Available'}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Karena sistemnya sekali bayar dan tiap pengguna memiliki infrastruktur aplikasi masing-masing, fitur baru di versi berikutnya tidak tersedia secara otomatis. Jika suatu saat tertarik dengan versi lebih baru, Anda bisa order upgrade request kapan saja.'
                  : 'Because this is a one-time purchase and every user owns separate app infrastructure, future feature updates are not pushed automatically. Whenever you want a newer release, you can order an upgrade request anytime.'}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">03.</p>
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'id'
                  ? 'Infrastruktur Mapan & Risiko Pihak Ketiga'
                  : 'Established Providers & Third-Party Risk'}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Komponen infrastruktur aplikasi menggunakan service provider besar yang sudah mapan, serta telah dioptimasi agar awet untuk jangka panjang dan mampu menampung kebutuhan data besar. Meski memakai provider besar cenderung lebih aman dan stabil, risiko perubahan kebijakan dari penyedia pihak ketiga tetap berada di luar kendali dan tanggung jawab kami. Apabila suatu saat diperlukan penyesuaian teknis, tim kami tetap siap membantu melalui layanan maintenance.'
                  : 'The app infrastructure runs on major, well-established service providers and is optimized for long-term durability and large data needs. While major providers offer stronger stability and security, any changes to third-party provider policies remain outside our control and liability. Whenever technical adjustments are needed, our team remains ready to assist via maintenance service.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
