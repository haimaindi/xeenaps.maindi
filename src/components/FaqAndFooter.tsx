import { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import type { LanguageMode } from '../types/landing';
import { BrandLogoImage } from './BrandLogoImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FaqAndFooterProps {
  lang: LanguageMode;
  xeenapsLogoUrl: string;
  maindiLogoUrl: string;
  onOpenAppTour: () => void;
}

interface FaqEntry {
  qId: string;
  qEn: string;
  aId: string;
  aEn: string;
}

const FAQS: FaqEntry[] = [
  {
    qId: 'Bukankah fitur-fitur ini bisa didapat gratis dengan menggabungkan GDr*ve, Zot*ro/Mend*ley, Notebo*kLM, Cha*GPT, Gem*ni, Cla*de, dan Not*on?',
    qEn: 'Can I not get similar features for free by combining GDr*ve, Zot*ro/Mend*ley, Notebo*kLM, Cha*GPT, Gem*ni, Cla*de, and Not*on?',
    aId: 'Masing-masing alat gratis tersebut memang bagus di fungsinya sendiri, tetapi terpisah-pisah. Anda harus download dan upload ulang PDF berkali-kali, menghadapi batas 300 MB di Zot*ro gratis, limit pesan dan upload harian AI saat deadline, serta tidak memiliki fitur akademik terhubung seperti pencarian PICO/PEO/SPIDER, Spaced Repetition, Bank Soal, Manajemen Pengajaran, Rekam Aktivitas, dan Auto-CV yang tersinkronisasi dari tempat yang sama. Xeenaps menyatukan semuanya dalam satu aplikasi pribadi sekali bayar yang tertata rapi dan mudah dicari ulang.',
    aEn: 'Each free tool works well in isolation, but they do not connect. You end up re-uploading PDFs repeatedly, hitting the 300 MB free Zot*ro limit, running into daily free AI message and upload caps during deadlines, and still lacking connected PICO/PEO/SPIDER search, Spaced Repetition, Question Banks, Teaching Management, Activity Records, and Auto-CV. Xeenaps unites everything in one well-organized, searchable private app with a one-time payment.',
  },
  {
    qId: 'Apa yang saya terima saat membeli Xeenaps dan perangkat apa saja yang didukung?',
    qEn: 'What do I receive when purchasing Xeenaps and which devices are supported?',
    aId: 'Anda menerima satu aplikasi pribadi Versi 2.0 yang sudah jadi dan siap langsung digunakan. Semua disiapkan tim kami hingga Anda tinggal login lewat browser maupun langsung meng-install-nya di Desktop, Laptop, Tablet, dan Smartphone layaknya aplikasi ringan dengan data sinkron otomatis.',
    aEn: 'You receive a complete, ready-to-use Version 2.0 personal application prepared by our team so you can sign in right away. Xeenaps works via browser and can also be installed directly on Desktop, Laptop, Tablet, and Smartphone as a lightweight app with automatic sync.',
  },
  {
    qId: 'Mengapa saya akan dibuatkan akun email baru khusus untuk aplikasi ini?',
    qEn: 'Why will a dedicated new email account be created for this app?',
    aId: 'Email pribadi sering bercampur dengan foto dan dokumen non-kerja, sedangkan email kampus berisiko dinonaktifkan setelah Anda lulus atau pindah instansi. Dengan dibuatkan akun email khusus aplikasi oleh tim kami, aplikasi pribadi Anda memiliki database dan penyimpanan terpisah yang rapi, aman lintas institusi, serta mudah dirawat bila dibutuhkan.',
    aEn: 'Personal emails mix academic work with private files, while university emails risk deactivation after graduation or job changes. By having our team create a dedicated app email for you, your isolated database and storage stay clean, institution-independent, and straightforward to maintain.',
  },
  {
    qId: 'Berapa kapasitas penyimpanan awal dan bagaimana jika penyimpanan atau batas AI terasa kurang?',
    qEn: 'How much initial storage is included and what if storage or AI limits feel insufficient?',
    aId: 'Setiap paket sudah termasuk ruang simpan awal 2.250 MB (±1.100-1.500+ PDF jurnal, 7,5x lebih lega dari kuota gratis Zot*ro 300 MB), ditambah kemampuan membaca referensi langsung lewat tautan GDr*ve mana pun tanpa memakan kuota upload. Data teks catatan, soal, dan CV juga hampir tidak memakan ruang. Jika suatu saat tetap butuh kapasitas lebih besar atau kuota AI harian/bulanan terasa kurang, cukup order Add-On Extra Storage atau Extra AI Usage Rp 150.000 ($15) biaya konfigurasi sekali bayar tanpa sewa bulanan.',
    aEn: 'Every plan includes 2,250 MB initial storage (~1,100-1,500+ journal PDFs, 7.5x larger than free 300 MB Zot*ro), plus direct reference reading from any GDr*ve link without consuming upload quota. Text notes, quizzes, and CVs barely use space. Whenever you need extra capacity or higher daily/monthly AI limits, simply order a one-time Rp 150,000 ($15) Extra Storage or Extra AI Usage configuration Add-On with zero monthly fees.',
  },
  {
    qId: 'Apa keuntungan Xeenaps Priority dan bagaimana ketentuan maintenance-nya?',
    qEn: 'What are the benefits of Xeenaps Priority and how does maintenance work?',
    aId: 'Dengan berlangganan opsional Xeenaps Priority Rp 25.000/bulan ($3/bln), Anda mendapat Prioritas Maintenance, Free Konsultasi, dan Diskon 10% untuk semua Add-On. Tanpa berlangganan pun aplikasi versi Anda tetap bisa digunakan untuk jangka panjang. Perbaikan gratis 100% berlaku khusus apabila murni terjadi bug atau kesalahan sistem dari sisi developer; kendala akibat kesalahan atau perubahan dari sisi pengguna maupun permintaan penyesuaian khusus dikenakan biaya layanan.',
    aEn: 'With optional Xeenaps Priority at Rp 25,000/mo ($3/mo), you receive Priority Maintenance, Free Consultation, and 10% off all Add-Ons. Even without subscribing, your purchased app version continues working long-term. 100% free fixes apply strictly to purely developer-side bugs; user-caused issues, user changes, or custom requests carry a service fee.',
  },
  {
    qId: 'Apakah bisa naik paket dari Basic ke Plus atau Pro di kemudian hari?',
    qEn: 'Can I upgrade from Basic to Plus or Pro later on?',
    aId: 'Bisa. Perpindahan dari Basic ke Plus, Plus ke Pro, maupun Basic ke Pro dikenakan biaya selisih harga paket ditambah Rp 150.000 ($15). Member Xeenaps Priority mendapat diskon 10% untuk biaya ini.',
    aEn: 'Yes. Upgrading from Basic to Plus, Plus to Pro, or Basic to Pro simply costs the tier price difference plus Rp 150,000 ($15). Xeenaps Priority members receive 10% off this upgrade fee.',
  },
];

export function FaqAndFooter({
  lang,
  xeenapsLogoUrl,
  maindiLogoUrl,
  onOpenAppTour,
}: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const footerWaHref = `https://wa.me/6285743147338?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo CS Xeenaps by Maindi, saya ingin bertanya tentang aplikasi Xeenaps dan ketersediaan slot harga diskon Batch 1.'
      : 'Hello Xeenaps by Maindi CS, I have a question about Xeenaps and the remaining Batch 1 discount spots.',
  )}`;

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 text-center">
            <p className="text-xs font-semibold text-sky-900">
              {lang === 'id' ? 'Pertanyaan Umum' : 'Frequently Asked Questions'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900">
              {lang === 'id'
                ? 'Perbandingan Tools Gratis, Kapasitas & Kepemilikan'
                : 'Free Tools Comparison, Storage & Ownership'}
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.qEn}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-14 px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                      {lang === 'id' ? item.qId : item.qEn}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-sky-900' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">
                      {lang === 'id' ? item.aId : item.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="py-12 sm:py-16 bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-xs font-mono font-semibold text-amber-400">
              {lang === 'id'
                ? 'Xeenaps Versi 2.0 · Sisa 7 dari 15 Slot Diskon Batch 1'
                : 'Xeenaps Version 2.0 · 7 of 15 Batch 1 Discount Spots Left'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance">
              {lang === 'id'
                ? 'Stop Kerepotan Pakai Banyak Aplikasi. Mulai Pakai Aplikasi Pribadi Anda Hari Ini.'
                : 'Stop Juggling Multiple Apps. Start Using Your Private Workspace Today.'}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {lang === 'id'
                ? 'Tim kami bantu siapkan dari awal hingga Anda tinggal login dan langsung install di perangkat Anda. Tanya dulu atau amankan slot sekarang lewat WhatsApp CS.'
                : 'Our team handles the full setup until you sign in and install across your devices. Ask questions or claim your spot now via WhatsApp CS.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href={footerWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-12 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>
                {lang === 'id'
                  ? 'Amankan Slot via WhatsApp CS'
                  : 'Claim Spot via WhatsApp CS'}
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenAppTour}
              className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              {lang === 'id' ? 'Coba Live App Tour Dulu' : 'Try Live App Tour First'}
            </button>
          </div>

          <p className="text-xs text-slate-400">
            {lang === 'id'
              ? 'CS WhatsApp Resmi: +62 857-4314-7338 · Konsultasi gratis sebelum order'
              : 'Official WhatsApp CS: +62 857-4314-7338 · Free pre-order consultation'}
          </p>
        </div>
      </section>

      {/* Quiet Footer with Dynamic Maindi & Xeenaps Logos */}
      <footer className="bg-white pt-10 pb-24 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <BrandLogoImage
                  src={xeenapsLogoUrl}
                  alt="Xeenaps"
                  brand="xeenaps"
                  sizeClassName="h-8 w-auto"
                />
                <p className="text-xs text-slate-500">Smart Personal Learning Platform</p>
              </div>

              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>

              <a
                href="https://maindi.id"
                className="flex items-center gap-2 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-900"
              >
                <BrandLogoImage
                  src={maindiLogoUrl}
                  alt="Maindi Logo"
                  brand="maindi"
                  sizeClassName="w-7 h-7"
                />
                <div>
                  <p className="text-sm font-bold text-slate-800 group-hover:text-sky-900 transition-colors">
                    Maindi
                  </p>
                  <p className="text-xs text-slate-500">
                    {lang === 'id' ? 'Produk Resmi dari Maindi' : 'A Product by Maindi'}
                  </p>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600">
              <a href="#why-xeenaps" className="hover:text-sky-900 transition-colors">
                {lang === 'id' ? 'Keunggulan' : 'Overview'}
              </a>
              <a href="#modules" className="hover:text-sky-900 transition-colors">
                {lang === 'id' ? 'Modul' : 'Modules'}
              </a>
              <a href="#roi-calculator" className="hover:text-sky-900 transition-colors">
                {lang === 'id' ? 'ROI' : 'ROI'}
              </a>
              <a href="#pricing" className="hover:text-sky-900 transition-colors">
                {lang === 'id' ? 'Harga' : 'Pricing'}
              </a>
              <button
                type="button"
                onClick={onOpenAppTour}
                className="text-sky-900 font-semibold hover:underline cursor-pointer"
              >
                App Tour
              </button>
              <a
                href={footerWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold hover:text-emerald-800"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>CS +62 857-4314-7338</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p suppressHydrationWarning>
              © {new Date().getFullYear()} Xeenaps by Maindi.{' '}
              {lang === 'id' ? 'Semua hak cipta dilindungi.' : 'All rights reserved.'}
            </p>

            <a
              href="https://maindi.id"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-sky-900 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'id' ? 'Kembali ke maindi.id' : 'Back to maindi.id'}
              </span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
