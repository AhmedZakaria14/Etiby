export type MediaKey =
  | 'heroRoyalReception'
  | 'aboutOutdoorMajlis'
  | 'grandOpeningCarpet'
  | 'grandOpeningStorefront'
  | 'conferenceSdaia'
  | 'conferenceLedHall'
  | 'conferenceVipAuditorium'
  | 'conferenceMarbleLobby'
  | 'conferenceIndoorLounge'
  | 'soundLightingLounge'
  | 'stageMarqueeHall'
  | 'stageStadiumEvent'
  | 'banquetNightCandelabra'
  | 'banquetRoyalIndoor'
  | 'banquetWoodTable'
  | 'banquetGardenCrystal'
  | 'banquetGlassEvening'
  | 'saduPalmNight'
  | 'saduWinterHeaters'
  | 'saduClassicCarpet'
  | 'saduTentNight'
  | 'saduTurfTent'
  | 'loungeModernFloral'
  | 'entertainmentTables'
  | 'entertainmentInflatable';

export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export const MEDIA_ASSETS: Record<MediaKey, MediaAsset> = {
  heroRoyalReception: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.21_AM__3__29d09229.jpeg',
    alt: 'تجهيز حفل استقبال رسمي خارجي بكراسي ملكية مذهبة وأعلام المملكة العربية السعودية وسجاد فاخر وإضاءة مسائية',
    caption: 'تجهيز حفل استقبال رسمي بالكراسي الملكية والسجاد الفاخر والإضاءة المسائية',
  },
  aboutOutdoorMajlis: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.19_AM__2__c7fcc513.jpeg',
    alt: 'تجهيز جلسات كنب استقبال خارجية فاخرة بطاولات ذهبية وقوس ورد أبيض وإضاءة معمارية دافئة',
    caption: 'جلسات استقبال خارجية فاخرة مع تنسيق زهور وطاولات ضيافة ذهبية',
  },
  grandOpeningCarpet: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.19_AM__1__8978d412.jpeg',
    alt: 'تجهيز ممر الافتتاح الرسمي بالسجاد البنفسجي السعودي والأعمدة النحاسية والحبال المخملية',
    caption: 'ممر استقبال وافتتاح رسمي بالسجاد البنفسجي والأعمدة النحاسية المذهبة',
  },
  grandOpeningStorefront: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.23_AM__7__cd757b0b.jpeg',
    alt: 'تجهيز واجهة افتتاح معرض تجاري بالسجاد الفاخر وطاولات الكوكتيل والحواجز التنظيمية',
    caption: 'تجهيز مدخل وواجهة افتتاح تجاري بالسجاد وطاولات الاستقبال',
  },
  conferenceSdaia: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.29_AM__4__127c0c3b.jpeg',
    alt: 'تنظيم وتجهيز كراسي كبار الشخصيات الفاخرة في قاعة مؤتمرات وملتقيات رسمية',
    caption: 'تجهيز صفوف كراسي كبار الشخصيات لملتقى ومؤتمر رسمي',
  },
  conferenceLedHall: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.29_AM_b5d5c92b.jpeg',
    alt: 'قاعة مؤتمرات كبرى مزودة بشاشة LED رئيسية وشاشات جانبية وإضاءة جدارية وتنسيق كراسي الحضور',
    caption: 'مسرح مؤتمر مجهز بشاشة LED رئيسية وإضاءة معمارية محيطية',
  },
  conferenceVipAuditorium: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.29_AM__1__85871f1d.jpeg',
    alt: 'قاعة مؤتمرات وفعاليات كبرى مجهزة بصفوف كراسي VIP أمامية ومئات الكراسي المنسقة وإضاءة جدارية',
    caption: 'تجهيز قاعة مؤتمرات كبرى بمقاعد VIP أمامية وإضاءة محيطية',
  },
  conferenceMarbleLobby: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.29_AM__2__9f877d10.jpeg',
    alt: 'تجهيز صالة استقبال مؤتمر تنفيذي بكراسي فاخرة وطاولات هندسية زجاجية على أرضية رخامية',
    caption: 'تنسيق صالة استقبال كبار الشخصيات بكراسي وطاولات ضيافة حديثة',
  },
  conferenceIndoorLounge: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.28_AM__4__defeb0a9.jpeg',
    alt: 'تجهيز صالة استقبال ومؤتمر داخلية بصفوف الكنب الملكي الفاخر وطاولات الضيافة الخشبية',
    caption: 'تأثيث صالة استقبال داخلية بكنب الضيافة الفاخر',
  },
  soundLightingLounge: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.26_AM__2__de60f00b.jpeg',
    alt: 'تجهيز فعالية مسائية خارجية بأنظمة صوت Line Array وإضاءة مسرحية وتراس وجلسات فاخرة ودفايات هرمية',
    caption: 'تشغيل أنظمة الصوت Line Array والإضاءة المسرحية والتراس مع جلسات VIP',
    objectPosition: 'object-top',
  },
  stageMarqueeHall: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.31_AM_9fabfe88.jpeg',
    alt: 'تجهيز خيمة أوروبية كبرى وموقع فعاليات بالسجاد الفاخر وكراسي الضيافة المذهبة والإضاءة الداخلية',
    caption: 'تجهيز خيمة أوروبية كبرى للمناسبات والاحتفالات الرسمية',
  },
  stageStadiumEvent: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.30_AM_57b63d83.jpeg',
    alt: 'تجهيز صفوف كراسي كبار الشخصيات ومئات مقاعد الحضور في ساحة مفتوحة لفعالية مسائية كبرى',
    caption: 'تجهيز مقاعد كبار الشخصيات والجمهور في فعالية مفتوحة كبرى',
  },
  banquetNightCandelabra: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.20_AM__4__44286521.jpeg',
    alt: 'تجهيز حفل عشاء مسائي خارجي تحت النخيل بطاولات زجاجية وكراسي خيزران وشمعدانات مضاءة',
    caption: 'تنسيق حفل عشاء مسائي فاخر بالشمعدانات والطاولات الزجاجية تحت النخيل',
  },
  banquetRoyalIndoor: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.25_AM__2__c87f4af1.jpeg',
    alt: 'تجهيز قاعة طعام رسمية فاخرة بطاولات زجاجية طويلة وكراسي شفافة وتنسيقات الورد الأبيض',
    caption: 'تجهيز مأدبة رسمية داخلية بطاولات زجاجية وكراسي شفافة وتنسيق زهور',
  },
  banquetWoodTable: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.19_AM_a552dc94.jpeg',
    alt: 'تجهيز طاولة ضيافة خشبية طويلة مع أطقم تقديم ذهبية وتنسيقات الورد الطبيعي وكراسي مريحة',
    caption: 'تنسيق طاولة ضيافة خشبية مع أطقم التقديم والزهور الطبيعية',
  },
  banquetGardenCrystal: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.21_AM__2__f2fced3d.jpeg',
    alt: 'تجهيز طاولة عشاء زجاجية في حديقة مفتوحة مع كراسي شفافة وتنسيق ورد أبيض وبنفسجي',
    caption: 'تنسيق طاولة استقبال زجاجية في الحديقة بكراسي شفافة وزهور طبيعية',
  },
  banquetGlassEvening: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.20_AM__3__430d9bcb.jpeg',
    alt: 'تفاصيل تنسيق طاولة العشاء المسائية بالشمعدانات والأطباق الفاخرة وكراسي الخيزران',
    caption: 'تفاصيل إعداد طاولات العشاء الرسمية بالشمعدانات والأدوات الفاخرة',
  },
  saduPalmNight: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.30_AM__2__c379601e.jpeg',
    alt: 'تجهيز جلسات سدو سعودية تراثية مسائية بين أشجار النخيل مع سجاد فاخر وعقود إضاءة دافئة',
    caption: 'مجلس سدو سعودي مسائي بين النخيل بإضاءة العقود الدافئة',
  },
  saduWinterHeaters: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.22_AM_087345c4.jpeg',
    alt: 'جلسة ضيافة سعودية شتوية بنقوش السدو مع دفايات هرمية وموقد نار وعقود إضاءة مسائية',
    caption: 'جلسات سدو شتوية مجهزة بالدفايات الهرمية وموقد النار والإضاءة',
  },
  saduClassicCarpet: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.19_AM__3__9aa42bfd.jpeg',
    alt: 'تجهيز مجلس ضيافة خارجي بنقوش السدو والسجاد الفاخر وطاولة الضيافة والتدفئة الخارجية',
    caption: 'مجلس استقبال خارجي بنقوش السدو والسجاد الكلاسيكي الفاخر',
  },
  saduTentNight: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.27_AM_939244ef.jpeg',
    alt: 'نصب وتجهيز بيت شعر وخيمة تراثية سعودية مسائية بالفرش والسجاد والمواقد وعقود الإضاءة',
    caption: 'تجهيز خيمة وبيت شعر تراثي متكامل للفعاليات الشتوية والمناسبات',
  },
  saduTurfTent: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.22_AM__1__0cecd91f.jpeg',
    alt: 'خيمة سدو مفتوحة مجهزة على المسطحات الخضراء بالسجاد الأحمر والجلسات التراثية والمباخر',
    caption: 'خيمة تراثية مفتوحة مجهزة بالسجاد الفاخر وأركان الضيافة السعودية',
  },
  loungeModernFloral: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.23_AM__4__5d7c17b7.jpeg',
    alt: 'جلسة استقبال خارجية عصرية بكنب بيج ومزهريات ذهبية وتنسيقات الزهور الحمراء والبيضاء',
    caption: 'جلسة استقبال خارجية عصرية بتنسيق زهور ومزهريات ذهبية',
  },
  entertainmentTables: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.22_AM__4__1b377555.jpeg',
    alt: 'تجهيز ركن ألعاب وترفيه للفعاليات العائلية والشبابية يشمل طاولات التنس والفرفيرة',
    caption: 'تجهيز أركان الألعاب الترفيهية (التنس والفرفيرة والبلياردو) للفعاليات',
  },
  entertainmentInflatable: {
    src: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.52.24_AM__6__4e83a40a.jpeg',
    alt: 'تجهيز الألعاب الهوائية والنطيطات لفعاليات الأطفال والمناسبات العائلية في الحدائق والاستراحات',
    caption: 'تجهيز الألعاب الهوائية لفعاليات الأطفال والمناسبات العائلية',
  },
};
