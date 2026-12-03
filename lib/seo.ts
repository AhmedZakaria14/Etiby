import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/data/site';
import { SERVICES } from '@/lib/data/services';
import { MEDIA_ASSETS, type MediaKey } from '@/lib/media';

export function getBaseUrl(): string {
  if (process.env.APP_URL && process.env.APP_URL.startsWith('http')) {
    return process.env.APP_URL.replace(/\/$/, '');
  }
  return 'https://alotaibi-events.sa';
}

export function absoluteUrl(path: string): string {
  const base = getBaseUrl();
  if (!path || path === '/') return base;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  mediaKey?: MediaKey;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noTitleTemplate?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  mediaKey = 'heroRoyalReception',
  type = 'website',
  publishedTime,
  modifiedTime,
  noTitleTemplate = false,
}: PageSeoInput): Metadata {
  const url = absoluteUrl(path);
  const media = MEDIA_ASSETS[mediaKey];
  const imageUrl = absoluteUrl(media.src);

  const defaultKeywords = [
    'العتيبي للحفلات والمناسبات',
    'تنظيم حفلات الرياض',
    'تنظيم فعاليات السعودية',
    'تجهيز افتتاحات المحلات والشركات',
    'تنظيم المؤتمرات والمعارض',
    'تأجير شاشات LED الرياض',
    'تأجير أنظمة صوت وإضاءة',
    'تجهيز جلسات سدو وخيام أوروبية',
    'تأجير كراسي وطاولات حفلات الرياض',
    'ضيافة سعودية فاخرة للمناسبات',
  ];

  const mergedKeywords = Array.from(new Set([...keywords, ...defaultKeywords]));

  return {
    title: noTitleTemplate ? { absolute: title } : title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: url,
      languages: {
        'ar-SA': url,
        'x-default': url,
      },
    },
    openGraph: {
      type,
      locale: 'ar_SA',
      url,
      siteName: SITE_CONFIG.companyName,
      title,
      description,
      ...(type === 'article' && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime || publishedTime,
          }
        : {}),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 800,
          alt: media.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function buildGlobalOrganizationGraph() {
  const baseUrl = getBaseUrl();
  const heroImage = absoluteUrl(MEDIA_ASSETS.heroRoyalReception.src);
  const logoUrl = absoluteUrl(SITE_CONFIG.logoPngPath);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': `${baseUrl}/#organization`,
        name: SITE_CONFIG.companyName,
        alternateName: SITE_CONFIG.brandShort,
        description: SITE_CONFIG.description,
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          '@id': `${baseUrl}/#logo`,
          url: logoUrl,
          contentUrl: logoUrl,
          width: 512,
          height: 512,
          caption: SITE_CONFIG.companyName,
          inLanguage: 'ar-SA',
        },
        image: [
          logoUrl,
          heroImage,
          absoluteUrl(MEDIA_ASSETS.grandOpeningCarpet.src),
          absoluteUrl(MEDIA_ASSETS.conferenceLedHall.src),
          absoluteUrl(MEDIA_ASSETS.saduPalmNight.src),
        ],
        telephone: '+966557399443',
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'الرياض',
          addressRegion: 'منطقة الرياض',
          addressCountry: 'SA',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 24.7136,
          longitude: 46.6753,
        },
        areaServed: [
          { '@type': 'City', name: 'الرياض' },
          { '@type': 'City', name: 'جدة' },
          { '@type': 'City', name: 'الدمام' },
          { '@type': 'City', name: 'الخبر' },
          { '@type': 'City', name: 'الدرعية' },
          { '@type': 'City', name: 'مكة المكرمة' },
          { '@type': 'City', name: 'المدينة المنورة' },
          { '@type': 'Country', name: 'المملكة العربية السعودية' },
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+966557399443',
            contactType: 'sales',
            areaServed: 'SA',
            availableLanguage: ['ar'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+966557399443',
            contactType: 'customer service',
            areaServed: 'SA',
            availableLanguage: ['ar'],
          },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Saturday',
              'Sunday',
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
            ],
            opens: '09:00',
            closes: '22:00',
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'خدمات تنظيم الحفلات والمناسبات والافتتاحات',
          itemListElement: SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.summary,
              url: absoluteUrl(`/services/${service.slug}`),
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: SITE_CONFIG.companyName,
        alternateName: SITE_CONFIG.brandShort,
        description: SITE_CONFIG.description,
        inLanguage: 'ar-SA',
        publisher: {
          '@id': `${baseUrl}/#organization`,
        },
      },
    ],
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
