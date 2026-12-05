/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type { CurrencyMode, LanguageMode, PublicBrandAssets, TierId } from './types/landing';
import {
  DEFAULT_PUBLIC_BRAND_ASSETS,
  fetchPublicBrandAssets,
} from './services/publicAssetService';
import { TopNavHeader } from './components/TopNavHeader';
import { HeroSection } from './components/HeroSection';
import { WhyXeenapsSection } from './components/WhyXeenapsSection';
import { ModulesSection } from './components/ModulesSection';
import { RoiSection } from './components/RoiSection';
import { PricingSection } from './components/PricingSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { AppTourModal } from './components/AppTourModal';
import { OrderRequestModal } from './components/OrderRequestModal';

export default function App() {
  const [lang, setLang] = useState<LanguageMode>('id');
  const [currency, setCurrency] = useState<CurrencyMode>('IDR');
  const [brandAssets, setBrandAssets] = useState<PublicBrandAssets>(
    DEFAULT_PUBLIC_BRAND_ASSETS,
  );
  const [isAppTourOpen, setIsAppTourOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<TierId>('pro');

  const [isNotFoundRoute, setIsNotFoundRoute] = useState(false);
  const [showMobileSticky, setShowMobileSticky] = useState(false);

  useEffect(() => {
    let active = true;
    fetchPublicBrandAssets().then((assets) => {
      if (active) {
        setBrandAssets(assets);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleChangeLang = (nextLang: LanguageMode) => {
    setLang(nextLang);
    setCurrency(nextLang === 'id' ? 'IDR' : 'USD');
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (normalizedPath !== '/' && normalizedPath !== '/index.html') {
      setIsNotFoundRoute(true);
      let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.name = 'robots';
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.content = 'noindex, nofollow';
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileSticky(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectTier = (tier: TierId) => {
    setSelectedTier(tier);
    setIsOrderModalOpen(true);
  };

  if (isNotFoundRoute) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center bg-slate-50 text-slate-900 px-4 text-center">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-5">
          <p className="text-xs font-mono font-bold text-sky-900">ERROR 404</p>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {lang === 'id' ? 'Halaman Tidak Ditemukan' : 'Page Not Found'}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'id'
              ? 'Alamat yang Anda tuju tidak tersedia di Xeenaps. Silakan kembali ke halaman utama Xeenaps atau jelajahi ekosistem Maindi.'
              : 'The page you requested is not available on Xeenaps. Please return to the Xeenaps homepage or visit Maindi.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="/"
              className="flex-1 inline-flex items-center justify-center min-h-11 px-4 py-2.5 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold transition-colors"
            >
              {lang === 'id' ? 'Ke Beranda Xeenaps' : 'Back to Xeenaps'}
            </a>
            <a
              href="https://maindi.id"
              className="flex-1 inline-flex items-center justify-center min-h-11 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
            >
              maindi.id
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 text-slate-900">
      <TopNavHeader
        lang={lang}
        onChangeLang={handleChangeLang}
        xeenapsLogoUrl={brandAssets.xeenapsLogoUrl}
        onOpenAppTour={() => setIsAppTourOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          xeenapsLogoUrl={brandAssets.xeenapsLogoUrl}
          maindiLogoUrl={brandAssets.maindiLogoUrl}
          onOpenAppTour={() => setIsAppTourOpen(true)}
        />

        <WhyXeenapsSection lang={lang} />

        <ModulesSection
          lang={lang}
          onOpenAppTour={() => setIsAppTourOpen(true)}
        />

        <RoiSection
          lang={lang}
          currency={currency}
          onChangeCurrency={setCurrency}
          onSelectPro={() => handleSelectTier('pro')}
        />

        <PricingSection
          lang={lang}
          currency={currency}
          onChangeCurrency={setCurrency}
          onSelectTier={handleSelectTier}
        />

        <FaqAndFooter
          lang={lang}
          xeenapsLogoUrl={brandAssets.xeenapsLogoUrl}
          maindiLogoUrl={brandAssets.maindiLogoUrl}
          onOpenAppTour={() => setIsAppTourOpen(true)}
        />
      </main>

      <AppTourModal
        isOpen={isAppTourOpen}
        onClose={() => setIsAppTourOpen(false)}
        lang={lang}
        xeenapsLogoUrl={brandAssets.xeenapsLogoUrl}
      />

      <OrderRequestModal
        isOpen={isOrderModalOpen}
        initialTier={selectedTier}
        currency={currency}
        lang={lang}
        onClose={() => setIsOrderModalOpen(false)}
      />

      {/* Mobile Sticky CTA Bar (Appears only after Hero, hidden while modals are open) */}
      {showMobileSticky && !isAppTourOpen && !isOrderModalOpen && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-sm border-t border-slate-200 px-4 py-2.5 shadow-lg">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsAppTourOpen(true)}
              className="flex-1 min-h-12 px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              {lang === 'id' ? 'App Tour' : 'App Tour'}
            </button>
            <button
              type="button"
              onClick={() => handleSelectTier('pro')}
              className="flex-2 min-h-12 px-4 py-2 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              {lang === 'id' ? 'Amankan Slot (Sisa 7)' : 'Claim Spot (7 Left)'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
