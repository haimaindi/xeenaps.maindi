import { useState } from 'react';
import { ArrowLeft, Menu, X } from 'lucide-react';
import type { LanguageMode } from '../types/landing';
import { BrandLogoImage } from './BrandLogoImage';

interface TopNavHeaderProps {
  lang: LanguageMode;
  onChangeLang: (lang: LanguageMode) => void;
  xeenapsLogoUrl: string;
  onOpenAppTour: () => void;
}

export function TopNavHeader({
  lang,
  onChangeLang,
  xeenapsLogoUrl,
  onOpenAppTour,
}: TopNavHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark Logo */}
        <a
          href="#top"
          aria-label="Xeenaps"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-900 rounded-lg"
        >
          <BrandLogoImage
            src={xeenapsLogoUrl}
            alt="Xeenaps"
            brand="xeenaps"
            sizeClassName="h-8 w-auto"
          />
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label={lang === 'id' ? 'Navigasi Utama' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#why-xeenaps"
            className="hover:text-sky-900 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {lang === 'id' ? 'Keunggulan' : 'Overview'}
          </a>
          <a
            href="#modules"
            className="hover:text-sky-900 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {lang === 'id' ? 'Modul' : 'Modules'}
          </a>
          <a
            href="#roi-calculator"
            className="hover:text-sky-900 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {lang === 'id' ? 'Kalkulator ROI' : 'ROI Calculator'}
          </a>
          <a
            href="#pricing"
            className="hover:text-sky-900 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {lang === 'id' ? 'Harga' : 'Pricing'}
          </a>
          <a
            href="#faq"
            className="hover:text-sky-900 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            FAQ
          </a>
        </nav>

        {/* Zone 3: Language Switch & Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'id' ? 'Pilih Bahasa' : 'Select Language'}
            className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 border border-slate-200 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              className={`min-h-11 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'id'
                  ? 'bg-white text-sky-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-11 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-sky-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAppTour}
            className="hidden sm:inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-xl bg-sky-900 hover:bg-sky-950 active:scale-95 text-white text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'id' ? 'Coba App Tour' : 'Try App Tour'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={lang === 'id' ? 'Buka Menu' : 'Toggle Menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <div className="grid grid-cols-1 gap-1">
            <a
              href="#why-xeenaps"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 px-3 flex items-center rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-sky-900"
            >
              {lang === 'id' ? 'Keunggulan' : 'Overview'}
            </a>
            <a
              href="#modules"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 px-3 flex items-center rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-sky-900"
            >
              {lang === 'id' ? 'Modul' : 'Modules'}
            </a>
            <a
              href="#roi-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 px-3 flex items-center rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-sky-900"
            >
              {lang === 'id' ? 'Kalkulator ROI' : 'ROI Calculator'}
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 px-3 flex items-center rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-sky-900"
            >
              {lang === 'id' ? 'Harga' : 'Pricing'}
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 px-3 flex items-center rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-sky-900"
            >
              FAQ
            </a>
          </div>
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAppTour();
              }}
              className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold cursor-pointer"
            >
              {lang === 'id' ? 'Coba Live App Tour' : 'Try Live App Tour'}
            </button>
            <a
              href="https://maindi.id"
              className="w-full min-h-11 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{lang === 'id' ? 'Kembali ke maindi.id' : 'Back to maindi.id'}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
