import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/data/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.companyName,
    short_name: SITE_CONFIG.brandShort,
    description: SITE_CONFIG.description,
    start_url: '/',
    display: 'standalone',
    dir: 'rtl',
    lang: 'ar-SA',
    background_color: '#FFFFFF',
    theme_color: '#0F1021',
    icons: [
      {
        src: '/assets/brand/alotaibi-logo-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/assets/brand/alotaibi-logo-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
