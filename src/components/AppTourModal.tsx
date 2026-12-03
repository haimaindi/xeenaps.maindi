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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
    >
      <div className="w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl border border-slate-200 shadow-xl p-5 sm:p-6 space-y-5 max-h-dvh overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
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
                xeenapsapptour.fakhriwildana-work.workers.dev/app-tour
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

        <div className="space-y-4">
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-sky-900">
              <Monitor className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'id'
                  ? 'Rekomendasi: Pengalaman Terbaik di Desktop'
                  : 'Recommendation: Best Experience on Desktop'}
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {lang === 'id'
                ? 'App Tour interaktif dirancang dengan ruang kerja lengkap layar lebar (Smart Library, Literature Review ala Ray**n, hingga Question Bank). Anda akan mendapatkan pengalaman terbaik menggunakan Desktop atau Laptop.'
                : 'The interactive App Tour is designed for a widescreen workspace (Smart Library, Ray**n-style Literature Review, and Question Bank). You will get the best experience on a Desktop or Laptop.'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-start gap-3">
            <Smartphone className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Sedang memakai Mobile atau Tablet? Tidak apa-apa, Anda tetap bisa langsung melanjutkan eksplorasi App Tour sekarang tanpa harus daftar akun.'
                : 'Currently using Mobile or Tablet? No problem at all—you are completely welcome to continue exploring the App Tour right now with zero sign-up.'}
            </p>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            {lang === 'id'
              ? 'Catatan: Mode tur aplikasi sudah diisi contoh data agar Anda dapat mencoba tampilan dan simulasi paket Basic, Plus, serta Pro secara langsung.'
              : 'Note: The App Tour comes preloaded with sample data so you can explore and preview Basic, Plus, and Pro features right away.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
          >
            {lang === 'id' ? 'Kembali' : 'Cancel'}
          </button>

          <a
            href="https://xeenapsapptour.fakhriwildana-work.workers.dev/app-tour"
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
