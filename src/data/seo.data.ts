export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: {
    email?: string;
    telephone?: string;
    address?: string;
  };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: {
    handle?: string;
    card?: 'summary' | 'summary_large_image';
  };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Yansıt',
  title: 'Yansıt — Async retrospektifler, daha az toplantı',
  titleTemplate: '%s · Yansıt',
  description:
    'Ekipler için async retrospektif aracı. Geri bildirimleri yapay zekâ ile özetle, aksiyonları takip et, sync toplantılara veda et.',
  keywords: [
    'retrospektif',
    'async retro',
    'takım geri bildirimi',
    'çevik retro',
    'sprint retrospektifi',
    'uzaktan ekip',
  ],
  siteUrl: 'https://yansit.tapy.dev',
  locale: 'tr_TR',
  author: 'Yansıt',
  themeColor: '#9FD4BA',
  twitter: { card: 'summary_large_image' },
  organization: {
    name: 'Yansıt',
    logo: '/icon',
    description: 'Async retrospektif ve takım geri bildirim platformu.',
    sameAs: [],
  },
  routes: ['/'],
};
