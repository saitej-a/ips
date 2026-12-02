export type ProductCategorySlug =
  | 'online-ups'
  | 'stabilizers'
  | 'cvt'
  | 'inverters'
  | 'batteries'
  | 'solar';

export type AspectRatio = '1:1' | '4:3' | '3:4' | '4:5' | '16:9';

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  shortName: string;
  summary: string;
  brands: string[];
  ctaLabel: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  bestFor: string;
  description: string;
  highlights: string[];
  imageKey: string | null;
  fallbackLabel: string;
  dimensionsLabel: string;
  aspectRatio: AspectRatio;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  whatsIncluded: string[];
  whoItsFor: string;
  ctaLabel: string;
  whatsappTopic: string;
  imageKey?: string | null;
}

export interface InstallationItem {
  id: string;
  facilityName: string;
  location: string;
  systemInstalled: string;
  installationDate?: string;
  impact: string;
  imageKey: string;
  aspectRatio: AspectRatio;
}

export interface TestimonialQuote {
  id: string;
  quote: string;
  author: string;
  location: string;
  systemTag: string;
}

export type PropertyType = 'home' | 'shop' | 'hospital' | 'industrial';

export type PowerProblem =
  | 'outages'
  | 'voltage'
  | 'zero-transfer'
  | 'battery'
  | 'solar';

export type LoadOptionId =
  | 'lights-fans'
  | 'wifi-tv-fridge'
  | 'billing-cctv'
  | 'ac-motors'
  | 'medical-icu';

export interface SelectorRecommendation {
  categorySlug: ProductCategorySlug;
  recommendedCategory: string;
  recommendedBrands: string[];
  headline: string;
  reason: string;
  capacityNote: string;
}
