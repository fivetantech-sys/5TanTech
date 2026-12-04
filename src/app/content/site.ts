/**
 * Facts that appear in more than one place. Edit them here.
 * Check every number in this file before each release.
 */
export const SITE = {
  name: '5Tan Solutions',
  url: 'https://5tansolution.com',
  email: 'info@5tansolution.com',
  whatsapp: '+92 335 2227626',
  whatsappLink: 'https://wa.me/923352227626?text=' + encodeURIComponent('Hi 5Tan Solutions, I found you on your website.'),
} as const;

export const STATS = [
  { value: '50+', label: 'Projects delivered' },
  { value: '30+', label: 'Global clients' },
  { value: '13+', label: 'Years of experience' },
  { value: '7-day', label: 'Discovery package' },
] as const;

/** The services, by category, in the order they are shown across the site. */
export const SERVICE_GROUPS = [
  {
    id: 'ai-data',
    label: 'AI & Data',
    services: [
      'AI Chatbots & AI Agents',
      'AI Integration',
      'AI Business Automation',
      'Power BI & Business Intelligence',
    ],
  },
  {
    id: 'software',
    label: 'Software & Design',
    services: [
      'Custom Software Development',
      'Mobile App Development',
      'Website & E-commerce Development',
      'UI/UX Design',
    ],
  },
  {
    id: 'cloud-security',
    label: 'Cloud, Security & QA',
    services: [
      'Cloud & API Integration',
      'DevOps & CI/CD',
      'Application Security',
      'QA & Software Testing',
    ],
  },
  {
    id: 'support-growth',
    label: 'Support & Growth',
    services: [
      'Maintenance & Support',
      'Dedicated Development Teams',
      'Digital Marketing & AI Ads',
      'IT & Digital Transformation Consulting',
    ],
  },
] as const;

export type ServiceGroupId = (typeof SERVICE_GROUPS)[number]['id'];
export type ServiceName = (typeof SERVICE_GROUPS)[number]['services'][number];

export const SERVICE_NAMES: readonly ServiceName[] = SERVICE_GROUPS.flatMap(
  (group): readonly ServiceName[] => group.services,
);
