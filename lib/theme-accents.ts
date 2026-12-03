export interface ServiceAccentTheme {
  topBar: string;
  iconBg: string;
  iconText: string;
  labelText: string;
  linkHover: string;
  borderHover: string;
}

export const SERVICE_ACCENTS: Record<string, ServiceAccentTheme> = {
  'event-management': {
    topBar: 'from-[#6D28D9] to-[#A855F7]',
    iconBg: 'bg-[#F5F3FF]',
    iconText: 'text-[#6D28D9]',
    labelText: 'text-[#6D28D9]',
    linkHover: 'hover:text-[#6D28D9]',
    borderHover: 'hover:border-[#6D28D9]/40',
  },
  'grand-openings': {
    topBar: 'from-[#E11D48] to-[#F43F5E]',
    iconBg: 'bg-[#FFF1F2]',
    iconText: 'text-[#E11D48]',
    labelText: 'text-[#E11D48]',
    linkHover: 'hover:text-[#E11D48]',
    borderHover: 'hover:border-[#E11D48]/40',
  },
  'conferences-exhibitions': {
    topBar: 'from-[#2563EB] to-[#0EA5E9]',
    iconBg: 'bg-[#EFF6FF]',
    iconText: 'text-[#2563EB]',
    labelText: 'text-[#2563EB]',
    linkHover: 'hover:text-[#2563EB]',
    borderHover: 'hover:border-[#2563EB]/40',
  },
  'stage-setup': {
    topBar: 'from-[#059669] to-[#14B8A6]',
    iconBg: 'bg-[#ECFDF5]',
    iconText: 'text-[#059669]',
    labelText: 'text-[#059669]',
    linkHover: 'hover:text-[#059669]',
    borderHover: 'hover:border-[#059669]/40',
  },
  'sound-lighting': {
    topBar: 'from-[#D97706] to-[#F59E0B]',
    iconBg: 'bg-[#FFFBEB]',
    iconText: 'text-[#D97706]',
    labelText: 'text-[#D97706]',
    linkHover: 'hover:text-[#D97706]',
    borderHover: 'hover:border-[#D97706]/40',
  },
  'led-screens': {
    topBar: 'from-[#4F46E5] to-[#7C3AED]',
    iconBg: 'bg-[#EEF2FF]',
    iconText: 'text-[#4F46E5]',
    labelText: 'text-[#4F46E5]',
    linkHover: 'hover:text-[#4F46E5]',
    borderHover: 'hover:border-[#4F46E5]/40',
  },
  'decor-hospitality': {
    topBar: 'from-[#0D9488] to-[#059669]',
    iconBg: 'bg-[#F0FDFA]',
    iconText: 'text-[#0D9488]',
    labelText: 'text-[#0D9488]',
    linkHover: 'hover:text-[#0D9488]',
    borderHover: 'hover:border-[#0D9488]/40',
  },
};

export function getServiceAccent(slug: string): ServiceAccentTheme {
  return SERVICE_ACCENTS[slug] ?? SERVICE_ACCENTS['event-management'];
}
