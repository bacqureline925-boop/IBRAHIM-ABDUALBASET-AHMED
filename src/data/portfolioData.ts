export type RoutePath = '/' | '/work' | '/about' | '/contact';

export interface ProjectItem {
  slug: string;
  indexLabel: string;
  title: string;
  category: string;
  tab: 'showcase' | 'ai-lab' | 'behind-the-ops';
  year: string;
  location: string;
  role: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: { value: string; label: string }[];
  deliverables: string[];
  thumbnail: string;
  gallery: string[];
}

export interface SkillCardData {
  id: string;
  title: string;
  subtitle: string;
  targetImg: string;
  dragImg: string;
  media: string;
  imgSizePercent: number;
  detail: string;
  metric?: string;
}

export interface CareerStep {
  label: string;
  side: 'left' | 'right';
  groups: {
    text: string;
    muted?: boolean;
    large?: boolean;
    largeMuted?: boolean;
    href?: string;
    download?: boolean;
  }[][];
}

export const RESUME_URL =
  '/assets/aistudio/Ibrahim_Abdualbaset_Arabic_Speaking_Consultant_Resume_c629642b.pdf';

export const PORTRAIT_URL = '/assets/images/ibrahim_portrait.png';

export const CONTACT_INFO = {
  fullName: 'Ibrahim Abdualbaset Ahmed',
  brandName: 'Ibrahim',
  shortTitle: 'Financial Strategist & Business Consultant',
  location: 'Banyumas, Indonesia',
  nationality: 'Yemeni National',
  email: 'ibrahimalgabr167@gmail.com',
  phone: '+62 851 9590 2971',
  whatsappUrl: 'https://wa.me/6285195902971',
  languages: 'Arabic (Native) · English (Full Professional Fluency)',
};

export const HERO_LINES = [
  { text: 'FINANCE BY ROOTS.', spray: true },
  { text: 'CONSULTANT BY CHOICE.', spray: false },
  { text: 'BILINGUAL BY FORCE.', spray: true },
  { text: 'IBRAHIM', spray: true },
];

export const SKILL_CARDS: SkillCardData[] = [
  {
    id: 'bilingual',
    title: 'Bilingual Advisory',
    subtitle: 'Arabic Native · English Fluent',
    targetImg: '/images/Target-PT.png',
    dragImg: '/images-ibrahim/fin-bilingual.png',
    media: '/images-ibrahim/fin-bilingual.png',
    imgSizePercent: 52,
    metric: 'AR / EN',
    detail: 'Explaining finance, budgets, and multi-step plans across Arabic and English with zero friction.',
  },
  {
    id: 'budgeting',
    title: 'Cash Budgeting',
    subtitle: 'Planning · Cost Reduction',
    targetImg: '/images/Target-IU.png',
    dragImg: '/images-ibrahim/fin-budgeting.png',
    media: '/images-ibrahim/fin-budgeting.png',
    imgSizePercent: 56,
    metric: 'CASH FLOW',
    detail: 'Structuring lean cash budgets and cost-reduction routines that protect business margins.',
  },
  {
    id: 'digital',
    title: 'Client Relations',
    subtitle: 'WhatsApp · Email · CRM Ready',
    targetImg: '/images/Target-AAD.png',
    dragImg: '/images-ibrahim/fin-clients.png',
    media: '/images-ibrahim/fin-clients.png',
    imgSizePercent: 56,
    metric: 'CRM READY',
    detail: 'Managing high-volume client enquiries, follow-ups, and clean financial outreach logs.',
  },
  {
    id: 'excel',
    title: 'Excel & Bookkeeping',
    subtitle: 'Expert Sheets · Clean Audits',
    targetImg: '/images/Target-PD.png',
    dragImg: '/images-ibrahim/fin-excel.png',
    media: '/images-ibrahim/fin-excel.png',
    imgSizePercent: 52,
    metric: 'AUDIT READY',
    detail: 'Daily cash flow tracking, structured ledgers, and audit-ready financial spreadsheets.',
  },
  {
    id: 'workshops',
    title: 'Finance Workshops',
    subtitle: 'Founders & Micro-Entrepreneurs',
    targetImg: '/images/TARGET-MD.png',
    dragImg: '/images-ibrahim/fin-workshops.png',
    media: '/images-ibrahim/fin-workshops.png',
    imgSizePercent: 56,
    metric: '1:1 + GROUP',
    detail: 'Translating practical budgeting and money control into clear bilingual sessions.',
  },
  {
    id: 'ops',
    title: 'Retail Ops & Audits',
    subtitle: '-20% Stock Discrepancies',
    targetImg: '/images/Target-Brand.png',
    dragImg: '/images-ibrahim/fin-audits.png',
    media: '/images-ibrahim/fin-audits.png',
    imgSizePercent: 52,
    metric: '-20% ERRORS',
    detail: 'Systematic inventory audits, cash handling protocols, and team mentoring that cut errors by 20%.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'financial-literacy-lab',
    indexLabel: 'My Proudest Win',
    title: 'Financial Literacy Lab',
    category: 'Workshop Facilitation',
    tab: 'showcase',
    year: '2022 – 2023',
    location: 'Indonesia · Community Programs',
    role: 'Community Volunteer · Instructor',
    tagline: 'Making budgeting click for youth & micro-entrepreneurs.',
    summary:
      'Designed and led bilingual financial literacy workshops in Arabic and Indonesian so everyday budgeting, cash flow, and saving actually felt doable—not textbook boring.',
    challenge:
      'Youth and small business owners were juggling daily cash with zero simple tools, and standard finance materials felt stiff, overly technical, or inaccessible across languages.',
    solution:
      'Built culturally grounded learning materials in Arabic and Indonesian, mixing interactive group workshops with calm one-on-one guidance to spark real participation.',
    outcomes: [
      { value: '2', label: 'Languages adapted (Arabic & Indonesian)' },
      { value: '1:1 + Group', label: 'Mentorship formats delivered' },
      { value: '100%', label: 'Practical budgeting & inclusion focus' },
    ],
    deliverables: [
      'Bilingual Workshop Decks',
      'Practical Budgeting Sheets',
      'Group Facilitation Flow',
      '1-on-1 Advisory Follow-ups',
    ],
    thumbnail: '/minswap-thumbnail.webm',
    gallery: [
      '/minswap-shot-1.webm',
      '/minswap-shot-2.webm',
      '/minswap-shot-3.png',
      '/minswap-shot-4.webm',
      '/minswap-shot-5.webp',
    ],
  },
  {
    slug: 'retail-ops-audit',
    indexLabel: 'The Numbers Flex',
    title: 'Retail Ops Audit',
    category: 'Finance & Operations',
    tab: 'showcase',
    year: '2019 – 2023',
    location: 'Indonesia · Retail Operations',
    role: 'Retail Operations & Finance Assistant',
    tagline: 'Cut stock discrepancies by 20% with zero drama.',
    summary:
      'Managed high-volume daily customer interactions while rebuilding cash documentation, sales training, and regular inventory audits from the ground up.',
    challenge:
      'Busy floor days led to stock mismatches, inconsistent onboarding for new hires, and messy daily cash reconciliation that slowed the whole team down.',
    solution:
      'Introduced systematic inventory check cycles, tighter daily cash flow records, and hands-on mentoring so new team members nailed service protocols and upselling naturally.',
    outcomes: [
      { value: '-20%', label: 'Stock discrepancies reduced via audits' },
      { value: '4 yrs', label: 'High-volume client & ops execution' },
      { value: 'Daily', label: 'Cash flow & financial logs maintained' },
    ],
    deliverables: [
      'Systematic Audit Checklist',
      'Daily Cash Flow Tracker',
      'New-Hire Service Playbook',
      'Tailored Upselling Framework',
    ],
    thumbnail: '/noodles-thumbnail.webm',
    gallery: [
      '/noodles-shot-1.webm',
      '/noodles-shot-2.webp',
      '/noodles-shot-4.webm',
      '/noodles-shot-4.webp',
    ],
  },
  {
    slug: 'small-biz-playbook',
    indexLabel: '03',
    title: 'Small Biz Playbook',
    category: 'Freelance Advisory',
    tab: 'showcase',
    year: '2021 – 2022',
    location: 'Remote · Advisory',
    role: 'Freelance Financial & Business Consultant',
    tagline: 'Turning messy spreadsheets into clear growth moves.',
    summary:
      'Provided one-on-one advisory support to small business owners on financial planning, cash budgeting, bookkeeping, and practical cost-reduction strategies.',
    challenge:
      'Solo founders had solid hustle but lacked clear cash visibility, leaking margin on avoidable expenses and guessing which outreach channels worked.',
    solution:
      'Delivered practical cash budgeting templates, resource-optimisation notes, and lightweight digital marketing tracking so founders could expand outreach cleanly.',
    outcomes: [
      { value: '1:1', label: 'Dedicated remote founder advisory' },
      { value: '3 Pillars', label: 'Budgeting, bookkeeping & outreach' },
      { value: 'Lean', label: 'Cost-reduction wins prioritized' },
    ],
    deliverables: [
      'Cash Budgeting Templates',
      'Cost-Reduction Audit Notes',
      'Bookkeeping Routine Setup',
      'Digital Outreach Tracking',
    ],
    thumbnail: '/adafun-thumbnail.webp',
    gallery: ['/adafun-thumbnail.webp'],
  },
  {
    slug: 'arabic-onboarding-kit',
    indexLabel: '04',
    title: 'Arabic Onboarding Kit',
    category: 'Client Relations',
    tab: 'showcase',
    year: '2023 – Present',
    location: 'International Education Readiness',
    role: 'Education Consultant · Materials Adapter',
    tagline: 'Smooth multi-step student journeys, AR to EN.',
    summary:
      'A structured enquiry-to-enrollment communication kit crafted for Arabic-speaking prospective students—built for fast WhatsApp replies, email clarity, and CRM hygiene.',
    challenge:
      'Prospective international students drop off fast when enrollment instructions feel vague, overly formal, or buried in English-only PDFs.',
    solution:
      'Mapped clear bilingual message scripts, step-by-step onboarding checklists, and disciplined follow-up cadences across WhatsApp, email, and online platforms.',
    outcomes: [
      { value: 'AR / EN', label: 'Native Arabic + fluent English copy' },
      { value: 'Multi-Step', label: 'Enquiry-to-enrolment flow mapped' },
      { value: 'CRM Ready', label: 'Structured follow-up & log habits' },
    ],
    deliverables: [
      'Bilingual FAQ & Response Bank',
      'WhatsApp Follow-up Cadence',
      'Student Onboarding Checklist',
      'Lead Status Tracking Sheet',
    ],
    thumbnail: '/reviewnha-thumbnail.webp',
    gallery: ['/reviewnha-thumbnail.webp'],
  },
  {
    slug: 'ump-finance-track',
    indexLabel: '05',
    title: 'UMP Finance Track',
    category: 'Academic & Workshops',
    tab: 'showcase',
    year: '2023 – Present',
    location: 'Purwokerto, Indonesia',
    role: 'B.Sc. Finance & Accounting Student',
    tagline: 'Leveling up financial rigor with campus hustle.',
    summary:
      'Currently earning a Bachelor of Finance & Accounting at Muhammadiyah University of Purwokerto while staying active in university finance and entrepreneurship workshops.',
    challenge:
      'Bridging classic accounting theory with fast-moving, cross-cultural real-world client advisory and community education.',
    solution:
      'Pairing coursework with hands-on entrepreneurship forums, Excel financial modeling, and peer learning across diverse international communities.',
    outcomes: [
      { value: '2023+', label: 'In-progress Finance & Accounting degree' },
      { value: 'Scholar', label: 'Partial high school academic scholarship' },
      { value: 'Active', label: 'University entrepreneurship workshops' },
    ],
    deliverables: [
      'Accounting & Cash Analysis',
      'Excel Financial Workbooks',
      'Workshop Peer Presentations',
      'Cross-Cultural Collaboration',
    ],
    thumbnail: '/vietnam-thumbnail.webp',
    gallery: ['/vietnam-thumbnail.webp'],
  },
  {
    slug: 'bilingual-growth-ops',
    indexLabel: '06',
    title: 'Bilingual Growth Ops',
    category: 'Digital Tools',
    tab: 'showcase',
    year: '2021 – Present',
    location: 'Cross-Channel · Digital',
    role: 'Client Engagement & Materials Lead',
    tagline: 'Promotional clarity built for Arabic audiences.',
    summary:
      'Developing and adapting promotional and instructional materials for Arabic-speaking audiences across WhatsApp, email, and digital outreach channels.',
    challenge:
      'Direct translations rarely resonate culturally—audiences want clarity, warmth, and trustworthy guidance right inside their everyday apps.',
    solution:
      'Adapted tone, structure, and visual hierarchy specifically for Arabic-speaking readers while tracking engagement to refine every follow-up.',
    outcomes: [
      { value: '3+', label: 'Core channels (WhatsApp, Email, Web)' },
      { value: 'Adapted', label: 'Culturally native Arabic messaging' },
      { value: 'Tracked', label: 'Engagement & follow-up analytics' },
    ],
    deliverables: [
      'Adapted Promo Collateral',
      'Instructional Micro-Guides',
      'Email & Chat Templates',
      'Engagement Tracking Sheet',
    ],
    thumbnail: '/mygu-thumbnail.webp',
    gallery: ['/mygu-thumbnail.webp'],
  },
];

export const AI_LAB_ITEMS: ProjectItem[] = [
  {
    slug: 'arabic-deck-experiments',
    indexLabel: '01',
    title: 'Arabic Deck Systems',
    category: 'Workshop Visuals',
    tab: 'ai-lab',
    year: '2023',
    location: 'Community Programs',
    role: 'Instructional Adapter',
    tagline: 'Visual money basics adapted for Arabic learners.',
    summary: 'Quick-turn visual experiments making practical budgeting frameworks accessible and memorable for youth sessions.',
    challenge: 'Text-heavy finance guides lose attention fast.',
    solution: 'Clean visual pacing paired with bilingual micro-copy.',
    outcomes: [
      { value: 'AR / ID', label: 'Dual-language adaptation' },
      { value: 'Visual', label: 'High-engagement learning format' },
      { value: 'Live', label: 'Used in real sessions' },
    ],
    deliverables: ['Slide Templates', 'Printable Handouts'],
    thumbnail: '/ai-1.webm',
    gallery: ['/ai-1.webm'],
  },
  {
    slug: 'outreach-flow-motion',
    indexLabel: '02',
    title: 'Outreach Flow Concepts',
    category: 'Digital Marketing',
    tab: 'ai-lab',
    year: '2023',
    location: 'Digital Channels',
    role: 'Client Support Lead',
    tagline: 'Short-form promo ideas for student recruitment.',
    summary: 'Testing crisp visual hooks and bilingual CTAs tailored for WhatsApp broadcasts and social enquiries.',
    challenge: 'Standing out in crowded student messaging feeds.',
    solution: 'Direct, zero-fluff copy paired with eye-catching visuals.',
    outcomes: [
      { value: 'Fast', label: 'WhatsApp-first readability' },
      { value: 'Clear', label: 'Low-friction enquiry CTA' },
      { value: 'Bilingual', label: 'AR + EN tone consistency' },
    ],
    deliverables: ['Message Sequences', 'Promo Story Concepts'],
    thumbnail: '/ai-2.webm',
    gallery: ['/ai-2.webm'],
  },
  {
    slug: 'crm-sheet-prototype',
    indexLabel: '03',
    title: 'CRM Sheet Experiments',
    category: 'Excel & Ops',
    tab: 'ai-lab',
    year: '2024',
    location: 'Operations Lab',
    role: 'Finance & Ops Strategist',
    tagline: 'Turning raw enquiries into clean tracked pipelines.',
    summary: 'Lightweight Excel & tracking prototypes ensuring zero dropped student follow-ups and spotless audit trails.',
    challenge: 'Scattered messages across email and WhatsApp.',
    solution: 'Single-source pipeline logs built for fast daily updates.',
    outcomes: [
      { value: 'Excel', label: 'Zero heavy setup required' },
      { value: 'CRM Ready', label: 'Structured tags & follow-up dates' },
      { value: 'Reliable', label: 'Daily audit-clean hygiene' },
    ],
    deliverables: ['Tracker Prototypes', 'Follow-up SOP'],
    thumbnail: '/ai-3.webm',
    gallery: ['/ai-3.webm'],
  },
];

export const CAREER_STEPS: CareerStep[] = [
  {
    label: 'STEP 1',
    side: 'left',
    groups: [
      [
        { text: 'Joined', muted: true },
        { text: 'Retail Ops & Finance', large: true },
      ],
      [
        { text: 'as', muted: true },
        { text: 'Operations Assistant', largeMuted: true },
      ],
      [
        { text: 'from', muted: true },
        { text: '2019', largeMuted: true },
        { text: 'to', muted: true },
        { text: '2023', largeMuted: true },
      ],
    ],
  },
  {
    label: 'STEP 2',
    side: 'right',
    groups: [
      [
        { text: 'Freelanced', muted: true },
        { text: 'Remote Advisory', large: true },
      ],
      [
        { text: 'as', muted: true },
        { text: 'Financial Consultant', largeMuted: true },
      ],
      [
        { text: 'from', muted: true },
        { text: '2021', largeMuted: true },
        { text: 'to', muted: true },
        { text: '2022', largeMuted: true },
      ],
    ],
  },
  {
    label: 'STEP 3',
    side: 'left',
    groups: [
      [
        { text: 'Led', muted: true },
        { text: 'Community Programs', large: true },
      ],
      [
        { text: 'as', muted: true },
        { text: 'Literacy Instructor', largeMuted: true },
      ],
      [
        { text: 'from', muted: true },
        { text: '2022', largeMuted: true },
        { text: 'to', muted: true },
        { text: '2023', largeMuted: true },
      ],
    ],
  },
  {
    label: 'STEP 4',
    side: 'right',
    groups: [
      [
        { text: 'Studying at', muted: true },
        { text: 'UMP Purwokerto', large: true },
      ],
      [
        { text: 'in', muted: true },
        { text: 'Finance & Accounting', largeMuted: true },
      ],
      [
        { text: 'from', muted: true },
        { text: '2023', largeMuted: true },
        { text: 'to', muted: true },
        { text: 'Present', largeMuted: true },
      ],
    ],
  },
  {
    label: 'EXTRA STEP',
    side: 'left',
    groups: [
      [
        { text: 'Check', muted: true },
        {
          text: 'my full Resume PDF',
          large: true,
          href: RESUME_URL,
          download: true,
        },
      ],
    ],
  },
  {
    label: 'FUTURE STEP',
    side: 'right',
    groups: [
      [
        { text: 'It', muted: true },
        { text: 'Depends on you', large: true },
      ],
    ],
  },
];

export const ORIGIN_MEDIA_ITEMS = [
  { label: '01', image: '/origin-images/photo_1_2026-12-27_15-26-12.jpg' },
  { label: '02', image: '/origin-images/photo_2_2026-12-27_15-26-12.jpg' },
  { label: '03', image: '/origin-images/photo_3_2026-12-27_15-26-12.jpg' },
  { label: '04', image: '/origin-images/photo_4_2026-12-27_15-26-12.jpg' },
  { label: '05', image: '/origin-images/photo_5_2026-12-27_15-26-12.jpg' },
  { label: '06', image: '/origin-images/photo_6_2026-12-27_15-26-12.jpg' },
  { label: '07', image: '/origin-images/photo_7_2026-12-27_15-26-12.jpg' },
  { label: '08', image: '/origin-images/photo_8_2026-12-27_15-26-12.jpg' },
  { label: '09', image: '/origin-images/photo_9_2026-12-27_15-26-12.jpg' },
  { label: '10', image: '/origin-images/photo_2026-12-26_11-38-24.jpg' },
  { label: '11', image: '/origin-images/Creating_double_exposure_portrait_24d2ad7a.jpg' },
];

export const EMOTION_STICKERS = [
  { src: '/images-ibrahim/angry.png', caption: 'When spreadsheets mismatch by $0.01', kind: 'face' as const },
  { src: '/images-ibrahim/hopeless.png', caption: 'Me trying to read unorganized receipts', kind: 'face' as const },
  { src: '/images-ibrahim/sad.png', caption: 'When prospects ghost after step 2', kind: 'face' as const },
  { src: '/images-ibrahim/why.png', caption: 'Wait why is there no inventory log?', kind: 'face' as const },
  { src: '/play.webp', caption: 'Workshop room energy hitting peak', kind: 'play' as const },
  { src: '/end.webp', caption: 'Stock discrepancy finally down 20%', kind: 'end' as const },
];
