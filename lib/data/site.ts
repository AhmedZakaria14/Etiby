export const SITE_CONFIG = {
  companyName: 'العتيبي للحفلات والمناسبات والافتتاحات',
  brandShort: 'العتيبي للمناسبات',
  tagline: 'تخطيط وتنفيذ الفعاليات والافتتاحات في المملكة العربية السعودية',
  description:
    'شركة سعودية متخصصة في تنظيم الحفلات والمناسبات، افتتاح المحلات والشركات، تنظيم المؤتمرات والمعارض، تجهيز المسارح، أنظمة الصوت والإضاءة، شاشات LED، والديكورات والضيافة الفاخرة.',
  phoneDisplay: '0557399443',
  phoneHref: 'tel:+966557399443',
  whatsappHref: 'https://wa.me/966557399443',
  whatsappNumber: '966557399443',
  email: 'info@alotaibi-events.sa',
  location: 'الرياض، المملكة العربية السعودية',
  coverageAreas: ['الرياض', 'جدة', 'الدمام', 'الخبر', 'الدرعية', 'مختلف مناطق المملكة'],
  workingHours: 'السبت – الخميس: 9:00 صباحاً – 10:00 مساءً',
  logoPath: '/assets/brand/alotaibi-logo.jpg',
  logoPngPath: '/assets/brand/alotaibi-logo-512.png',
  logoAlt: 'شعار شركة العتيبي للحفلات والمناسبات والافتتاحات',
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage =
    'السلام عليكم، أرغب في الاستفسار وطلب عرض سعر من شركة العتيبي للحفلات والمناسبات والافتتاحات.';
  return `${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(
    message || defaultMessage
  )}`;
}

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'من نحن', href: '/about' },
  { label: 'خدماتنا', href: '/services' },
  { label: 'معرض الأعمال', href: '/portfolio' },
  { label: 'المدونة', href: '/blog' },
  { label: 'الأسئلة الشائعة', href: '/faq' },
];

export const ALL_NAV_ITEMS: NavItem[] = [
  { label: 'الرئيسية', href: '/' },
  ...PRIMARY_NAV_ITEMS,
  { label: 'تواصل معنا', href: '/contact' },
];
