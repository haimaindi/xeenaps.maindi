import { ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react';
import type { LanguageMode } from '../types/landing';
import { BrandLogoImage } from './BrandLogoImage';

interface AppTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageMode;
  xeenapsLogoUrl: string;
}

export function AppTourModal({
  isOpen,
  onClose,
  lang,
  xeenapsLogoUrl,
}: AppTourModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-tour-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs px-4 py-6 sm:px-6 sm:py-10"
    >
      <div className="w-full sm:max-w-lg max-h-full flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <BrandLogoImage
              src={xeenapsLogoUrl}
              alt="Xeenaps"
              brand="xeenaps"
              sizeClassName="h-7 w-auto"
            />
            <div>
              <h2
                id="app-tour-modal-title"
                className="text-lg font-bold text-slate-900 leading-snug"
              >
                {lang === 'id' ? 'Masuk ke Live App Tour' : 'Launch Live App Tour'}
              </h2>
              <p className="text-xs font-mono text-slate-500 truncate max-w-xs">
                demo-xeenaps.maindi.id/app-tour
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup' : 'Close'}
            className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5 space-y-4">
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-sky-900">
              <Monitor className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'id'
                  ? 'Optimal di Desktop & Laptop untuk Kerja Mendalam'
                  : 'Optimal on Desktop & Laptop for Deep Work'}
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {lang === 'id'
                ? 'App Tour dan aplikasi Xeenaps dirancang dengan ruang kerja layar lebar yang nyaman untuk Smart Library, Literature Review ala Ray*an, manajemen mengajar, hingga Question Bank.'
                : 'Both the App Tour and Xeenaps are built with a widescreen workspace ideal for Smart Library, Ray*an-style Literature Review, teaching logs, and Question Banks.'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-start gap-3">
            <Smartphone className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Bisa diakses lewat browser maupun langsung di-install di Desktop, Laptop, Tablet, dan Smartphone layaknya aplikasi ringan dengan data sinkron otomatis. Coba App Tour langsung tanpa daftar akun.'
                : 'Access via browser or install directly on Desktop, Laptop, Tablet, and Smartphone as a lightweight app with automatic sync. Explore the App Tour right now with zero sign-up.'}
            </p>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            {lang === 'id'
              ? 'Catatan: Mode tur aplikasi sudah diisi contoh data agar Anda dapat mencoba tampilan dan simulasi paket Basic, Plus, serta Pro secara langsung.'
              : 'Note: The App Tour comes preloaded with sample data so you can explore and preview Basic, Plus, and Pro features right away.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 px-5 py-4 sm:px-6 border-t border-slate-100 bg-slate-50/70 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
          >
            {lang === 'id' ? 'Kembali' : 'Cancel'}
          </button>

          <a
            href="https://demo-xeenaps.maindi.id/app-tour"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold transition-colors whitespace-nowrap"
          >
            <span>
              {lang === 'id' ? 'Lanjutkan ke App Tour' : 'Continue to App Tour'}
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}
