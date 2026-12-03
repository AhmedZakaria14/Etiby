import type { Metadata } from 'next';
import { Cairo, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import JsonLd from '@/components/JsonLd';
import { SITE_CONFIG } from '@/lib/data/site';
import { MEDIA_ASSETS } from '@/lib/media';
import {
  absoluteUrl,
  buildGlobalOrganizationGraph,
  getBaseUrl,
} from '@/lib/seo';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-arabic',
  display: 'swap',
});

const baseUrl = getBaseUrl();
const defaultOgImage = absoluteUrl(MEDIA_ASSETS.heroRoyalReception.src);

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${SITE_CONFIG.companyName} | تنظيم فعاليات ومؤتمرات في السعودية`,
    template: `%s | ${SITE_CONFIG.brandShort}`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.companyName,
  authors: [{ name: SITE_CONFIG.companyName, url: baseUrl }],
  creator: SITE_CONFIG.companyName,
  publisher: SITE_CONFIG.companyName,
  category: 'تنظيم الفعاليات والمناسبات',
  keywords: [
    'العتيبي للحفلات والمناسبات والافتتاحات',
    'تنظيم حفلات الرياض',
    'تنظيم مؤتمرات السعودية',
    'تنظيم افتتاح المحلات والشركات',
    'تأجير شاشات LED الرياض',
    'أنظمة صوت وإضاءة للحفلات',
    'تجهيز مسارح وخيام أوروبية',
    'تجهيز جلسات سدو وضيافة سعودية',
    'كراسي ملكية وطاولات حفلات الرياض',
    'العتيبي للمناسبات',
  ],
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  alternates: {
    canonical: baseUrl,
    languages: {
      'ar-SA': baseUrl,
      'x-default': baseUrl,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: baseUrl,
    siteName: SITE_CONFIG.companyName,
    title: `${SITE_CONFIG.companyName} | تنظيم فعاليات ومؤتمرات في السعودية`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 800,
        alt: MEDIA_ASSETS.heroRoyalReception.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.companyName} | تنظيم فعاليات ومؤتمرات في السعودية`,
    description: SITE_CONFIG.description,
    images: [defaultOgImage],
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
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
      { url: SITE_CONFIG.logoPngPath, type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification
            ? { other: { 'msvalidate.01': bingVerification } }
            : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationGraph = buildGlobalOrganizationGraph();

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${ibmPlexArabic.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-white font-sans text-[#111827] antialiased"
      >
        <JsonLd data={organizationGraph} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
