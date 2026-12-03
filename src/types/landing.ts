export type LanguageMode = 'id' | 'en';

export type CurrencyMode = 'IDR' | 'USD';

export type TierId = 'basic' | 'plus' | 'pro';

export type ModuleFilter = 'all' | 'basic' | 'plus' | 'pro';

export interface PublicBrandAssets {
  maindiLogoUrl: string;
  xeenapsLogoUrl: string;
}

export interface ModuleItem {
  id: string;
  tier: TierId;
  nameId: string;
  nameEn: string;
  summaryId: string;
  summaryEn: string;
  highlightId: string;
  highlightEn: string;
}

export interface AddOnOption {
  id: string;
  titleId: string;
  titleEn: string;
  priceIdr: string;
  priceUsd: string;
  descId: string;
  descEn: string;
}
