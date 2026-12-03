import { Check } from 'lucide-react';
import type { AddOnOption, CurrencyMode, LanguageMode, TierId } from '../types/landing';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PricingSectionProps {
  lang: LanguageMode;
  currency: CurrencyMode;
  onChangeCurrency: (currency: CurrencyMode) => void;
  onSelectTier: (tier: TierId) => void;
}

export const ADDON_OPTIONS: AddOnOption[] = [
  {
    id: 'extra-storage',
    titleId: 'Add-On Extra Storage',
    titleEn: 'Add-On Extra Storage',
    priceIdr: 'Rp 150.000',
    priceUsd: '$15',
    descId:
      'Sekali bayar per upgrade saat ruang simpan Anda penuh. Tanpa biaya langganan, kapasitas terasa seperti tanpa batas.',
    descEn:
      'One-time payment per upgrade whenever your storage is full. No monthly storage fees for virtually unlimited space.',
  },
  {
    id: 'extra-ai-key',
    titleId: 'Add-On Extra AI Key for Longer Limit',
    titleEn: 'Add-On Extra AI Key for Longer Limit',
    priceIdr: 'Rp 150.000',
    priceUsd: '$15',
    descId:
      'Sekali bayar per upgrade saat batas pemakaian AI habis. Tanpa biaya langganan, pemakaian AI lebih panjang seperti tanpa batas.',
    descEn:
      'One-time payment per upgrade when your AI usage limit runs low. No monthly AI subscription for extended usage.',
  },
];

export function PricingSection({
  lang,
  currency,
  onChangeCurrency,
  onSelectTier,
}: PricingSectionProps) {
  const csWhatsappHref = `https://wa.me/6285743147338?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo Tim CS Xeenaps by Maindi, saya ingin konsultasi dan memesan aplikasi Xeenaps pribadi. Mohon informasi langkah pembayaran dan antrean setup-nya.'
      : 'Hello Xeenaps by Maindi CS Team, I would like to ask and order my private Xeenaps app. Please share the payment and setup queue steps.',
  )}`;

  return (
    <section id="pricing" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header & Currency Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-sky-900">
              {lang === 'id'
                ? 'Harga Peluncuran Batch 1 · Sekali Bayar Tanpa Langganan Aplikasi'
                : 'Batch 1 Launch Pricing · One-Time Payment, No App Subscription'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
              {lang === 'id'
                ? 'Pilih paket aplikasi pribadi sesuai kebutuhan belajar & riset Anda.'
                : 'Choose the personal app tier that fits your study and research needs.'}
            </h2>
          </div>

          <div
            role="group"
            aria-label={lang === 'id' ? 'Mata Uang Harga' : 'Pricing Currency'}
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 self-start md:self-auto shrink-0"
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

        {/* 3 Tier Decoy Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* BASIC */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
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
                  <span className="text-xs text-slate-500">
                    {lang === 'id' ? 'sekali bayar' : 'one-time'}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600">
                {lang === 'id'
                  ? 'Cocok untuk mahasiswa maupun pembelajar aktif yang fokus pada pustaka pintar & catatan.'
                  : 'Ideal for students and active learners focused on smart library & study notes.'}
              </p>

              <ul className="space-y-2.5 text-sm text-slate-700 pt-2 border-t border-slate-100">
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
                      ? 'Aplikasi pribadi dengan database & penyimpanan sendiri'
                      : 'Personal app with your own private database & storage'}
                  </span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTier('basic')}
              className="w-full min-h-11 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
            >
              {lang === 'id' ? 'Pilih Paket Basic' : 'Select Basic Plan'}
            </button>
          </div>

          {/* PLUS (Decoy) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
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
                  <span className="text-xs text-slate-500">
                    {lang === 'id' ? 'sekali bayar' : 'one-time'}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600">
                {lang === 'id'
                  ? 'Semua fitur Basic ditambah modul riset, brainstorming ide, dan data publikasi.'
                  : 'All Basic features plus systematic literature review, brainstorming, and publication tracking.'}
              </p>

              <ul className="space-y-2.5 text-sm text-slate-700 pt-2 border-t border-slate-100">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>{lang === 'id' ? 'Seluruh fitur Basic' : 'All Basic features'}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'id'
                      ? 'Tinjauan Literatur ala Ray**n'
                      : 'Ray**n-style Literature Review'}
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
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTier('plus')}
              className="w-full min-h-11 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
            >
              {lang === 'id' ? 'Pilih Paket Plus' : 'Select Plus Plan'}
            </button>
          </div>

          {/* PRO (Best Value Target) */}
          <div className="bg-white border-2 border-sky-900 rounded-2xl p-6 sm:p-7 shadow-md flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-sky-900">
                    {lang === 'id' ? 'Paket Akademik Lengkap' : 'Complete Academic App'}
                  </p>
                  <h3 className="text-xl font-extrabold text-sky-900">PRO</h3>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-amber-400 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0">
                  {lang === 'id' ? 'Nilai Terbaik' : 'Best Value'}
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
                  <span className="text-xs text-slate-500">
                    {lang === 'id' ? 'sekali bayar' : 'one-time'}
                  </span>
                </div>
                <p className="text-xs font-semibold text-emerald-700">
                  {lang === 'id'
                    ? currency === 'IDR'
                      ? 'Hanya selisih Rp 150.000 dari Plus — langsung dapat seluruh fitur lengkap!'
                      : 'Hanya selisih $20 dari Plus — langsung dapat seluruh fitur lengkap!'
                    : currency === 'IDR'
                      ? 'Only Rp 150,000 more than Plus — unlocks every feature in one complete package!'
                      : 'Only $20 more than Plus — unlocks every feature in one complete package!'}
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
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectTier('pro')}
              className="w-full min-h-12 px-4 py-3 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
            >
              {lang === 'id' ? 'Pilih Paket Pro (Rekomendasi)' : 'Select Pro Plan (Recommended)'}
            </button>
          </div>
        </div>

        {/* Add-Ons & Xeenaps Priority */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          {/* Add-On Ekspansi & Upgrade Tier */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="space-y-1 border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'id'
                  ? 'Add-On Sekali Bayar (Ekspansi & Upgrade Paket)'
                  : 'One-Time Add-Ons (Expansion & Tier Upgrades)'}
              </h3>
              <p className="text-sm text-slate-600">
                {lang === 'id'
                  ? 'Tetap tanpa biaya langganan bulanan — tambah kapasitas atau naik tingkat kapan pun Anda butuh.'
                  : 'Zero monthly subscriptions — expand your limits or upgrade your tier only when needed.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ADDON_OPTIONS.map((addon) => (
                <div
                  key={addon.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5"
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
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'id'
                  ? 'Biaya Upgrade Paket (Pindah Tier di Kemudian Hari)'
                  : 'Tier Upgrade Pricing (Switch Plans Anytime)'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700">
                <div className="rounded-lg bg-white border border-slate-200 p-2.5 space-y-0.5">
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
                <div className="rounded-lg bg-white border border-slate-200 p-2.5 space-y-0.5">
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
                <div className="rounded-lg bg-white border border-slate-200 p-2.5 space-y-0.5">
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
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="space-y-1 border-b border-slate-100 pb-4">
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
                    ? 'Keanggotaan prioritas opsional. Tanpa berlangganan pun, aplikasi Anda tetap bisa digunakan selamanya.'
                    : 'Optional priority membership. Even without subscribing, your app continues working forever.'}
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
                      ? 'Diskon 10% untuk semua Add-On (Upgrade Tier, Extra Storage, & Extra AI Key)'
                      : '10% Discount on all Add-Ons (Tier Upgrades, Extra Storage, & Extra AI Key)'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1">
              <p className="text-xs font-bold text-slate-900">
                {lang === 'id' ? 'Ketentuan Maintenance' : 'Maintenance Policy'}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Biaya maintenance menyesuaikan tingkat kesulitan kendala. Namun, jika kendala berasal dari kesalahan developer, perbaikan 100% GRATIS.'
                  : 'Maintenance fees depend on the complexity of the issue. However, if an issue is caused by a developer error, maintenance is 100% FREE.'}
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer & Alur Pembelian CS WhatsApp */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold text-sky-900">
                {lang === 'id'
                  ? 'Informasi Penting & Alur Pemesanan'
                  : 'Important Disclaimers & Order Flow'}
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                {lang === 'id'
                  ? 'Transparansi Kepemilikan Aplikasi & Proses Setup'
                  : 'App Ownership Transparency & Setup Process'}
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
                  ? 'Hubungi CS WhatsApp (+62 857-4314-7338)'
                  : 'Contact CS WhatsApp (+62 857-4314-7338)'}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">01.</p>
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'id'
                  ? 'Aplikasi Jadi Siap Pakai'
                  : 'Ready-to-Use Application'}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Anda akan menerima satu aplikasi jadi yang siap langsung digunakan tanpa perlu repot mengurus pengaturan teknis.'
                  : 'You receive a complete, ready-to-use application ready for immediate daily use with zero technical setup required.'}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">02.</p>
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'id'
                  ? 'Satu Pengguna, Satu Aplikasi & Data Terpisah'
                  : 'One User, One Private Database & Storage'}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Satu pengguna mendapatkan satu aplikasi pribadi lengkap dengan database dan penyimpanan milik masing-masing, terbebas dari risiko tercampur.'
                  : 'Each buyer receives a dedicated app instance with their own isolated database and storage, completely free from co-mingling risks.'}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">03.</p>
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'id'
                  ? 'Pembayaran, Antrean Setup & Akun Email Baru'
                  : 'Payment, Setup Queue & Dedicated Email'}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Hubungi CS di +62 857-4314-7338, lakukan pembayaran, lalu masuk antrean setup. Anda akan diminta membuat akun email baru (atau dibuatkan oleh tim kami) agar data tidak bercampur dan memudahkan maintenance.'
                  : 'Contact CS at +62 857-4314-7338, complete payment, and join the setup queue. You will create a new email (or have one created by our team) so data stays isolated and easy to maintain.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
