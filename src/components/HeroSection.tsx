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
      className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-slate-200 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: UVP & Primary CTA */}
          <div className="lg:col-span-5 space-y-6">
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
              <a
                href="https://maindi.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-900 hover:underline rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-900"
              >
                <BrandLogoImage
                  src={maindiLogoUrl}
                  alt="Maindi"
                  brand="maindi"
                  sizeClassName="w-4 h-4"
                />
                <span>{lang === 'id' ? 'oleh Maindi' : 'by Maindi'}</span>
              </a>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight text-balance">
              {lang === 'id'
                ? 'Stop Pindah-Pindah Aplikasi. Satu Ruang Kerja Pribadi untuk Belajar, Riset & Mengajar.'
                : 'Stop Switching Between Apps. One Private Workspace for Learning, Research & Teaching.'}
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              {lang === 'id'
                ? 'Satukan seluruh alur belajar, riset, mengajar, hingga karier akademik dalam satu aplikasi pribadi yang terhubung otomatis. Sekali bayar seumur hidup tanpa langganan bulanan, dilengkapi AI terintegrasi dan ruang simpan awal 2.250 MB milik Anda sendiri.'
                : 'Unite your learning, research, teaching, and academic career in one automatically connected personal app. Pay once forever with zero monthly fees, built-in AI, and 2,250 MB of isolated private storage.'}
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

            {/* Flexible Cross-Device & App Tour Note */}
            <div className="pt-2 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed">
              <Monitor className="w-4 h-4 text-sky-900 shrink-0 mt-0.5" />
              <p>
                {lang === 'id'
                  ? 'Akses fleksibel kapan pun & di mana pun lewat Desktop, Laptop, Tablet, maupun Smartphone dengan data tersinkronisasi otomatis. Coba App Tour langsung tanpa daftar akun (layar Desktop paling optimal untuk kerja mendalam).'
                  : 'Flexible anytime, anywhere access across Desktop, Laptop, Tablet, and Smartphone with automatic sync. Try the App Tour sign-up free (Desktop offers the best widescreen deep-work experience).'}
              </p>
            </div>
          </div>

          {/* Right Column: Desktop Monitor Mockup + Overlaid iPhone Mockup */}
          <div className="lg:col-span-7">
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
              <div className="absolute right-0 bottom-0 w-28 sm:w-40 md:w-44 lg:w-40 xl:w-48 z-10">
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
      </div>
    </section>
  );
}
