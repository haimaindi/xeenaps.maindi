import { ArrowRight, Monitor } from 'lucide-react';
import type { LanguageMode } from '../types/landing';
import { BrandLogoImage } from './BrandLogoImage';

interface HeroSectionProps {
  lang: LanguageMode;
  xeenapsLogoUrl: string;
  maindiLogoUrl: string;
  onOpenAppTour: () => void;
}

export function HeroSection({
  lang,
  xeenapsLogoUrl,
  maindiLogoUrl,
  onOpenAppTour,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="pt-6 pb-10 sm:pt-10 sm:pb-12 lg:pt-10 lg:pb-14 border-b border-slate-200 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 lg:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Focused 5-Second Value Proposition & Primary CTA */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
              <BrandLogoImage
                src={xeenapsLogoUrl}
                alt="Xeenaps"
                brand="xeenaps"
                sizeClassName="h-6 w-auto"
              />
              <span aria-hidden="true">·</span>
              <span>Smart Personal Learning Platform</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-bold text-sky-900">
                {lang === 'id' ? 'Versi 2.0' : 'Version 2.0'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <BrandLogoImage
                  src={maindiLogoUrl}
                  alt="Maindi"
                  brand="maindi"
                  sizeClassName="w-4 h-4"
                />
                <span>{lang === 'id' ? 'oleh Maindi' : 'by Maindi'}</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight text-balance">
              {lang === 'id'
                ? 'Stop Kerepotan Pakai Banyak Aplikasi. Belajar, Riset & Mengajar Cukup di Satu Aplikasi.'
                : 'Stop Juggling Multiple Apps. Study, Research & Teaching in One Private App.'}
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {lang === 'id'
                ? 'Semua fitur belajar, riset, jadwal mengajar, bank soal, sampai cetak CV otomatis kini tersimpan rapi di satu tempat yang mudah dicari dan siap dipakai ulang. Bayar sekali tanpa langganan bulanan, lengkap dengan AI terintegrasi dan kapasitas besar.'
                : 'All your study, research, teaching, question banks, and automated CVs stay organized in one searchable, reusable private app. Pay once with zero monthly subscriptions, built-in AI, and generous storage.'}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenAppTour}
                className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 rounded-xl bg-sky-900 hover:bg-sky-950 active:scale-95 text-white text-sm font-bold shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{lang === 'id' ? 'Coba Live App Tour' : 'Try Live App Tour'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <a
                href="#pricing"
                className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'id' ? 'Lihat Harga Diskon (Sisa 7 Slot)' : 'View Discount Plans (7 Spots Left)'}
              </a>
            </div>

            {/* Risk-Reversal & Installable Cross-Device Micro-Copy */}
            <div className="flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed">
              <Monitor className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
              <p>
                {lang === 'id'
                  ? 'Bisa diakses dan di-install di Desktop, Laptop, Tablet, dan Smartphone layaknya aplikasi ringan dengan data sinkron otomatis. Coba App Tour sekarang tanpa daftar akun.'
                  : 'Access via browser or install directly on Desktop, Laptop, Tablet, and Smartphone as a lightweight app with automatic sync. Try the App Tour now with zero sign-up.'}
              </p>
            </div>
          </div>

          {/* Right Column: Desktop Monitor Mockup + Overlaid iPhone Mockup */}
          <div className="lg:col-span-6">
            <div className="relative pb-6 sm:pb-8 pr-3 sm:pr-8">
              {/* Desktop Monitor Frame */}
              <div className="w-full">
                <div className="rounded-2xl bg-slate-900 p-2 sm:p-3 shadow-xl border border-slate-800">
                  <div className="rounded-xl overflow-hidden bg-white">
                    <img
                      src="/assets/aistudio/image_16865596.png"
                      alt={
                        lang === 'id'
                          ? 'Tampilan Desktop Aplikasi Xeenaps'
                          : 'Xeenaps Desktop Application View'
                      }
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
                {/* Monitor Stand */}
                <div className="mx-auto w-14 sm:w-20 h-5 sm:h-8 bg-slate-300 border-x border-slate-400" />
                <div className="mx-auto w-32 sm:w-44 h-2 sm:h-2.5 rounded-full bg-slate-200 border border-slate-300 shadow-sm" />
              </div>

              {/* Overlaid iPhone Frame */}
              <div className="absolute right-0 bottom-0 w-24 sm:w-36 md:w-40 lg:w-36 xl:w-44 z-10">
                <div className="rounded-3xl bg-slate-900 p-1.5 sm:p-2 shadow-2xl border border-slate-700">
                  <div className="relative rounded-2xl overflow-hidden bg-sky-950">
                    <div
                      aria-hidden="true"
                      className="absolute top-1.5 left-1/2 -translate-x-1/2 w-9 sm:w-12 h-2 sm:h-2.5 rounded-full bg-slate-950 z-10"
                    />
                    <img
                      src="/assets/aistudio/image_41a7366c.png"
                      alt={
                        lang === 'id'
                          ? 'Tampilan Mobile iPhone Aplikasi Xeenaps'
                          : 'Xeenaps iPhone Mobile Application View'
                      }
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-0.5 rounded-full bg-white/50 z-10"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Proof & Audience Strip (Peeking Anchor into Value Sections) */}
        <div className="pt-6 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="space-y-0.5">
            <p className="text-sm sm:text-base font-extrabold text-sky-900 font-mono tabular-nums">
              {lang === 'id' ? '11 Modul Terhubung' : '11 Connected Modules'}
            </p>
            <p className="text-xs text-slate-600">
              {lang === 'id'
                ? 'Belajar, Riset, Mengajar & Auto-CV'
                : 'Study, Research, Teaching & Auto-CV'}
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-sm sm:text-base font-extrabold text-sky-900 font-mono tabular-nums">
              {lang === 'id' ? '1 Orang · 1 Aplikasi' : '1 User · 1 Private App'}
            </p>
            <p className="text-xs text-slate-600">
              {lang === 'id'
                ? 'Database & penyimpanan pribadi terpisah'
                : 'Isolated personal database & storage'}
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-sm sm:text-base font-extrabold text-sky-900 font-mono tabular-nums">
              {lang === 'id' ? 'Sekali Bayar · Versi 2.0' : 'One-Time Pay · Version 2.0'}
            </p>
            <p className="text-xs text-slate-600">
              {lang === 'id'
                ? 'Bebas biaya sewa aplikasi bulanan'
                : 'Zero monthly app subscription fees'}
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-sm sm:text-base font-extrabold text-sky-900">
              {lang === 'id' ? 'Dosen, Dokter & Mahasiswa' : 'Lecturers, Doctors & Scholars'}
            </p>
            <p className="text-xs text-slate-600">
              {lang === 'id'
                ? 'Dirancang untuk alur kerja S1-S3 & PPDS'
                : 'Built for undergrad, PhD & medical workflows'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
