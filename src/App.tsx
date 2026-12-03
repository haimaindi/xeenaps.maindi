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
    if (!brandAssets.maindiLogoUrl) return;

    const iconRels = ['icon', 'apple-touch-icon'];
    iconRels.forEach((rel) => {
      let link = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = rel;
        document.head.appendChild(link);
      }
      link.href = brandAssets.maindiLogoUrl;
    });
  }, [brandAssets.maindiLogoUrl]);

  const handleSelectTier = (tier: TierId) => {
    setSelectedTier(tier);
    setIsOrderModalOpen(true);
  };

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
    </div>
  );
}
