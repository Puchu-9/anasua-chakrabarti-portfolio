const withBase = (path: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
};

export type ProjectCategory = 'All' | 'Partner & Alliance' | 'Content & Editorial' | 'Events & Comms';

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  duration: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  metrics: ProjectMetric[];
  specs: {
    ecosystem: string;
    audience: string;
    channels: string;
    focus: string;
  };
  imagePath?: string;
  imageAlt: string;
  aspectRatio: '16:9' | '4:3';
  featured?: boolean;
  specimenType?: 'venuemonk' | 'aiprobably';
}

export interface Capability {
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  highlights: string[];
}

export interface ArchiveEntry {
  id: string;
  year: string;
  organization: string;
  initiative: string;
  discipline: Exclude<ProjectCategory, 'All'>;
  ecosystem: string;
  impact: string;
  notes: string;
}

export const PROFILE = {
  name: 'Anasua Chakrabarti',
  title: 'B2B Technology Marketing & Strategic Communications',
  location: 'Gurugram, India',
  email: 'chakrabartianasua.18@gmail.com',
  phone: '+91 9073825547',
  linkedin: 'https://www.linkedin.com/in/anasua-chakrabarti-9416551b6',
  linkedinLabel: 'linkedin.com/in/anasua-chakrabarti-9416551b6',
  photoUrl: withBase('assets/aistudio/file_000000006e2881fabed8ba73e77681aa_0dd55fac.png'),
  photoAlt: 'Portrait of Anasua Chakrabarti in a tailored black blazer',
  resumePdfUrl: withBase('assets/aistudio/Anasua_Chakrabarti_Resume_2026_83cc0da2.pdf'),
  headline: 'Building technology narratives that connect partner ecosystems and market impact.',
  bio: 'B2B technology marketing and communications professional with 5+ years of experience across technology alliances, partner marketing, strategic communications, content strategy, and digital amplification across Microsoft, Google Cloud, and AWS ecosystems.',
  education: {
    degree: 'B.A. (Honours), Sociology',
    institution: 'St. Xavier’s College, Kolkata',
    year: '2021',
  },
  certification: {
    name: 'Google Project Management Certificate',
    status: 'Ongoing',
  },
  ecosystems: ['Microsoft', 'Google Cloud', 'AWS', 'AI-led enterprise solutions'],
  coreSkills: [
    'B2B & Technology Marketing',
    'Partner & Alliance Marketing',
    'Strategic Communications',
    'Internal & External Communications',
    'Content Strategy & Thought Leadership',
    'Executive Communications',
    'Campaign Strategy & Execution',
    'Event Marketing & Management',
    'Digital & Social Amplification',
    'Stakeholder Management',
    'Case Studies & Whitepapers',
    'Marketing Analytics & Reporting',
  ],
};

export const HERO_PROOF_METRICS = [
  { value: '5+ Years', label: 'B2B & technology marketing experience' },
  { value: '25+ Assets', label: 'Case studies, whitepapers & solution content' },
  { value: '11,000+', label: 'Professionals reached via enablement & comms' },
  { value: '$600K → $6.5M', label: 'Projected partner funding growth supported' },
];

export const PROJECTS: Project[] = [
  {
    id: 'google-cloud-ecosystem',
    index: '01',
    title: 'Google Cloud Ecosystem & Partner Positioning',
    client: 'Tech Mahindra Limited',
    category: 'Partner & Alliance',
    year: '2023–2026',
    role: 'Senior Marketing & Business Associate',
    duration: 'Multi-year alliance program',
    summary:
      'Partner marketing, ecosystem strategy, and joint positioning across Google Cloud, Microsoft, and AWS to align technical capabilities with business priorities.',
    challenge:
      'Enterprise cloud partnerships require clear business-outcome framing so alliance leads, sales teams, and hyperscaler stakeholders can co-fund and scale joint solutions.',
    approach:
      'Structured joint partner positioning narratives, solution-led collateral, and executive stakeholder alignment supporting Google Cloud ecosystem strategy and alliance funding expansion.',
    deliverables: [
      'Google Cloud ecosystem strategy support',
      'Joint partner positioning narratives',
      'Co-marketing solution collateral',
      'Alliance stakeholder reporting',
    ],
    metrics: [
      {
        label: 'Projected Funding Growth',
        value: '$600K → $6.5M',
        context: 'Google Cloud ecosystem growth supported',
      },
      {
        label: 'Hyperscaler Ecosystems',
        value: '3 Alliances',
        context: 'Microsoft, Google Cloud & AWS',
      },
      {
        label: 'Marketing Assets',
        value: '25+ Coordinated',
        context: 'Case studies, whitepapers & blogs',
      },
    ],
    specs: {
      ecosystem: 'Google Cloud · Microsoft · AWS',
      audience: 'Alliance directors, enterprise buyers & cloud leads',
      channels: 'Co-marketing collateral · Partner portals · Executive decks',
      focus: 'Partner positioning & co-funded GTM narratives',
    },
    imagePath: withBase('src/assets/images/campaign_cloud_ecosystem_1797247366924.jpg'),
    imageAlt: 'Enterprise strategy leaders reviewing cloud partner growth charts in a glass-walled strategy room',
    aspectRatio: '16:9',
    featured: true,
  },
  {
    id: 'global-flagship-events',
    index: '02',
    title: 'Google Cloud Next & AWS re:Invent Campaigns',
    client: 'Tech Mahindra Limited',
    category: 'Events & Comms',
    year: '2023–2026',
    role: 'Senior Marketing & Business Associate',
    duration: 'Global annual event cycles',
    summary:
      'End-to-end event strategy, cross-functional stakeholder engagement, and digital amplification for global hyperscaler flagship summits.',
    challenge:
      'Standing out at flagship global cloud conferences demands tight coordination between alliance leads, executive speakers, solution teams, and real-time digital channels.',
    approach:
      'Drove pre-event, on-site, and post-event communication rhythms—aligning executive briefings, partner showcase messaging, and digital amplification.',
    deliverables: [
      'Global summit campaign strategy',
      'Stakeholder engagement & alignment',
      'Executive event communications',
      'Pre & post-event digital amplification',
    ],
    metrics: [
      {
        label: 'Flagship Summits',
        value: 'Cloud Next & re:Invent',
        context: 'Global technology event execution',
      },
      {
        label: 'Ecosystem Alignment',
        value: 'Cross-Alliance',
        context: 'Google Cloud, AWS & Microsoft tracks',
      },
      {
        label: 'Campaign Cadence',
        value: 'End-to-End',
        context: 'Pre-event positioning through follow-up',
      },
    ],
    specs: {
      ecosystem: 'Google Cloud Next · AWS re:Invent',
      audience: 'Global enterprise delegates & hyperscaler partners',
      channels: 'Summit activations · Social amplification · Briefing kits',
      focus: 'Event marketing, stakeholder orchestration & visibility',
    },
    imagePath: withBase('src/assets/images/campaign_global_events_1797247367956.jpg'),
    imageAlt: 'International enterprise technology summit keynote stage and executive audience',
    aspectRatio: '4:3',
  },
  {
    id: 'thought-leadership-editorial',
    index: '03',
    title: 'Case Studies, Whitepapers & Editorial Bylines',
    client: 'Tech Mahindra · PwC · The Times of India',
    category: 'Content & Editorial',
    year: '2021–2026',
    role: 'Content Strategist & Editorial Contributor',
    duration: 'Continuous editorial portfolio',
    summary:
      '25+ B2B solution assets alongside published articles for The Times of India and executive ghostwriting and thought leadership for PwC.',
    challenge:
      'Complex AI-led enterprise solutions and advisory viewpoints often read as dense technical jargon unless distilled for executive decision-makers.',
    approach:
      'Combined journalistic editorial discipline with B2B technology fluency to produce authoritative whitepapers, customer case studies, leadership blogs, and op-ed contributions.',
    deliverables: [
      'Enterprise case studies & whitepapers',
      'Executive ghostwriting (PwC)',
      'Published articles (The Times of India)',
      'Leadership blogs & solution briefs',
    ],
    metrics: [
      {
        label: 'Assets Coordinated',
        value: '25+ Assets',
        context: 'Whitepapers, case studies & blogs',
      },
      {
        label: 'Editorial Bylines',
        value: 'Times of India',
        context: 'Published national print/digital articles',
      },
      {
        label: 'Advisory Writing',
        value: 'PwC Leadership',
        context: 'Executive ghostwriting & viewpoints',
      },
    ],
    specs: {
      ecosystem: 'AI-led enterprise solutions · Cloud & Advisory',
      audience: 'C-suite readers, analysts & enterprise buyers',
      channels: 'Long-form whitepapers · News media · Executive LinkedIn',
      focus: 'Translating technical depth into business clarity',
    },
    imagePath: withBase('src/assets/images/campaign_thought_leadership_1797247367249.jpg'),
    imageAlt: 'Printed B2B technology whitepapers, broadsheet editorial articles, and strategy notebook on stone desk',
    aspectRatio: '4:3',
  },
  {
    id: 'partner-enablement-comms',
    index: '04',
    title: 'Partner Enablement & Internal Communications',
    client: 'Tech Mahindra Limited',
    category: 'Events & Comms',
    year: '2023–2026',
    role: 'Senior Marketing & Business Associate',
    duration: 'Organization-wide enablement',
    summary:
      'Cross-functional partner enablement toolkits and internal communication initiatives reaching more than 11,000 technology professionals.',
    challenge:
      'Rapidly evolving partner offerings across Microsoft, Google Cloud, and AWS require consistent internal narrative alignment across thousands of practitioners.',
    approach:
      'Built structured enablement briefs, internal milestone broadcasts, and leadership communications that turned partner priorities into actionable field messaging.',
    deliverables: [
      'Internal communications campaigns',
      'Partner enablement playbooks',
      'Executive alignment newsletters',
      'Cross-team adoption metrics',
    ],
    metrics: [
      {
        label: 'Workforce Reach',
        value: '11,000+',
        context: 'Professionals reached globally',
      },
      {
        label: 'Practice Scope',
        value: 'Internal & Partner',
        context: 'Unified alliance narrative delivery',
      },
      {
        label: 'Stakeholder Groups',
        value: 'Multi-Unit',
        context: 'Sales, delivery & partner leadership',
      },
    ],
    specs: {
      ecosystem: 'Microsoft · Google Cloud · AWS · AI Practice',
      audience: '11,000+ internal practitioners & partner managers',
      channels: 'Internal broadcasts · Enablement hubs · Townhalls',
      focus: 'Consistent voice & scalable field readiness',
    },
    imagePath: withBase('src/assets/images/campaign_partner_enablement_1797247368546.jpg'),
    imageAlt: 'Alliance leaders collaborating around an oak table with printed campaign playbooks',
    aspectRatio: '4:3',
  },
  {
    id: 'venuemonk-content-engine',
    index: '05',
    title: 'Brand Positioning & Multi-Channel Content Engine',
    client: 'VenueMonk Technologies',
    category: 'Content & Editorial',
    year: '2022–2023',
    role: 'Associate Content Manager',
    duration: '14 months',
    summary:
      'Structured content plans, editorial calendars, and cross-channel messaging governance to strengthen brand positioning and digital visibility.',
    challenge:
      'Scaling digital content output across multiple channels risked fragmented tone of voice and inconsistent audience positioning.',
    approach:
      'Established centralized editorial calendars, channel-specific copy frameworks, and end-to-end content coordination across digital touchpoints.',
    deliverables: [
      'Multi-channel content plans',
      'Monthly editorial calendars',
      'Brand voice guidelines',
      'Cross-channel campaign copy',
    ],
    metrics: [
      {
        label: 'Role Tenure',
        value: 'Apr 2022 – May 2023',
        context: 'Associate Content Manager',
      },
      {
        label: 'Governance',
        value: 'Unified Voice',
        context: 'Consistent audience messaging',
      },
      {
        label: 'Scope',
        value: 'Multi-Channel',
        context: 'Web, editorial & digital visibility',
      },
    ],
    specs: {
      ecosystem: 'Consumer & B2B Marketplace Content',
      audience: 'Digital discovery & brand search audiences',
      channels: 'Editorial web · Brand campaigns · Digital media',
      focus: 'Editorial planning & brand voice consistency',
    },
    imageAlt: 'Editorial calendar and multi-channel brand messaging matrix diagram',
    aspectRatio: '4:3',
    specimenType: 'venuemonk',
  },
  {
    id: 'ai-probably-digital',
    index: '06',
    title: 'Digital Campaign Strategy & Social Amplification',
    client: 'AI Probably (Beard & Binary)',
    category: 'Partner & Alliance',
    year: '2021–2022',
    role: 'Digital Marketing Executive',
    duration: '8 months',
    summary:
      'Campaign planning, creative content production, and social media amplification building early-stage digital audience engagement.',
    challenge:
      'Establishing consistent online visibility and audience engagement for emerging AI-focused digital initiatives.',
    approach:
      'Executed cohesive social media calendars, creative campaign concepts, and analytics-backed digital engagement across core online platforms.',
    deliverables: [
      'Digital campaign planning',
      'Social media management',
      'Creative content production',
      'Audience engagement tracking',
    ],
    metrics: [
      {
        label: 'Role Tenure',
        value: 'Sep 2021 – Apr 2022',
        context: 'Digital Marketing Executive',
      },
      {
        label: 'Focus Area',
        value: 'AI & Digital',
        context: 'Campaign planning & creative execution',
      },
      {
        label: 'Channels',
        value: 'Multi-Platform',
        context: 'Social media & online engagement',
      },
    ],
    specs: {
      ecosystem: 'AI-Focused Digital Initiatives',
      audience: 'Online technology & digital communities',
      channels: 'Social platforms · Digital campaigns · Creative assets',
      focus: 'Audience engagement & campaign execution',
    },
    imageAlt: 'Digital campaign amplification cadence and analytics specimen diagram',
    aspectRatio: '4:3',
    specimenType: 'aiprobably',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    number: '01',
    title: 'Partner & Alliance Marketing',
    description:
      'Co-marketing strategy, joint value propositions, and ecosystem positioning tailored for Microsoft, Google Cloud, and AWS partner programs.',
    deliverables: 'Joint GTM narratives · Co-funded campaign briefs · Partner enablement',
  },
  {
    number: '02',
    title: 'Strategic & Executive Communications',
    description:
      'Internal and external communications aligning cross-functional leadership, practice heads, and global delivery teams around shared priorities.',
    deliverables: 'Executive ghostwriting · Internal broadcasts · Stakeholder communications',
  },
  {
    number: '03',
    title: 'Content Strategy & Thought Leadership',
    description:
      'Translating complex AI-led enterprise solutions into authoritative whitepapers, case studies, leadership blogs, and editorial publications.',
    deliverables: 'Case studies & whitepapers · Editorial calendars · Media articles',
  },
  {
    number: '04',
    title: 'Global Event & Digital Amplification',
    description:
      'End-to-end event marketing, stakeholder engagement, and social amplification for flagship industry conferences and digital launches.',
    deliverables: 'Google Cloud Next & AWS re:Invent · Campaign analytics · Social amplification',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-techm',
    period: 'Jun 2023 – Jul 2026',
    role: 'Senior Marketing & Business Associate',
    company: 'Tech Mahindra Limited',
    highlights: [
      'Supported partner marketing and communications across Microsoft, Google Cloud, and AWS, aligning technology narratives with business priorities.',
      'Contributed to Google Cloud ecosystem strategy and partner positioning, supporting projected funding growth from $600K to $6.5M.',
      'Developed and coordinated 25+ marketing assets, including case studies, whitepapers, leadership blogs, and solution-led content.',
      'Supported global technology events, including Google Cloud Next and AWS re:Invent, through event strategy, stakeholder engagement, and digital amplification.',
      'Contributed to partner enablement and internal communications initiatives reaching 11,000+ professionals.',
    ],
  },
  {
    id: 'exp-venuemonk',
    period: 'Apr 2022 – May 2023',
    role: 'Associate Content Manager',
    company: 'VenueMonk Technologies',
    highlights: [
      'Developed content plans and editorial calendars to strengthen brand positioning and digital visibility.',
      'Coordinated content development across digital channels, maintaining consistency in brand voice and audience messaging.',
    ],
  },
  {
    id: 'exp-aiprobably',
    period: 'Sep 2021 – Apr 2022',
    role: 'Digital Marketing Executive',
    company: 'AI Probably (Beard & Binary)',
    highlights: [
      'Supported digital marketing, social media management, and content initiatives across online platforms.',
      'Contributed to campaign planning, creative content, and digital audience engagement.',
    ],
  },
];

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'arch-gcloud-funding',
    year: '2023–26',
    organization: 'Tech Mahindra · Google Cloud',
    initiative: 'Google Cloud Ecosystem & Partner Positioning',
    discipline: 'Partner & Alliance',
    ecosystem: 'Google Cloud',
    impact: '$600K → $6.5M projected growth',
    notes: 'Contributed to Google Cloud ecosystem strategy and partner positioning supporting projected alliance funding expansion.',
  },
  {
    id: 'arch-global-events',
    year: '2023–26',
    organization: 'Tech Mahindra · Global Alliances',
    initiative: 'Google Cloud Next & AWS re:Invent',
    discipline: 'Events & Comms',
    ecosystem: 'Google Cloud & AWS',
    impact: 'Global flagship presence',
    notes: 'Supported global technology summits through event strategy, cross-functional stakeholder engagement, and digital amplification.',
  },
  {
    id: 'arch-25-assets',
    year: '2023–26',
    organization: 'Tech Mahindra Limited',
    initiative: '25+ Enterprise Solution Marketing Assets',
    discipline: 'Content & Editorial',
    ecosystem: 'Microsoft · Google Cloud · AWS',
    impact: '25+ assets coordinated',
    notes: 'Developed and coordinated case studies, whitepapers, leadership blogs, and solution-led content across hyperscaler practices.',
  },
  {
    id: 'arch-enablement',
    year: '2023–26',
    organization: 'Tech Mahindra Limited',
    initiative: 'Partner Enablement & Internal Comms',
    discipline: 'Events & Comms',
    ecosystem: 'Enterprise Alliances',
    impact: '11,000+ professionals reached',
    notes: 'Contributed to partner enablement and internal communications programs scaling narrative consistency across teams.',
  },
  {
    id: 'arch-pwc',
    year: 'Editorial',
    organization: 'PwC',
    initiative: 'Executive Ghostwriting & Thought Leadership',
    discipline: 'Content & Editorial',
    ecosystem: 'Enterprise Advisory',
    impact: 'Executive bylined content',
    notes: 'Authored ghostwritten perspectives and thought leadership content translating advisory viewpoints for executive audiences.',
  },
  {
    id: 'arch-toi',
    year: 'Editorial',
    organization: 'The Times of India',
    initiative: 'Published Editorial Articles',
    discipline: 'Content & Editorial',
    ecosystem: 'National Media',
    impact: 'Published contributions',
    notes: 'Contributed editorial articles combining clear storytelling with cultural and technology literacy.',
  },
  {
    id: 'arch-venuemonk',
    year: '2022–23',
    organization: 'VenueMonk Technologies',
    initiative: 'Brand Positioning & Editorial Calendars',
    discipline: 'Content & Editorial',
    ecosystem: 'Digital Brand',
    impact: 'Multi-channel voice alignment',
    notes: 'Developed content plans and editorial calendars strengthening brand positioning and digital visibility.',
  },
  {
    id: 'arch-aiprobably',
    year: '2021–22',
    organization: 'AI Probably (Beard & Binary)',
    initiative: 'Digital & Social Campaign Execution',
    discipline: 'Partner & Alliance',
    ecosystem: 'AI Digital Media',
    impact: 'Online audience engagement',
    notes: 'Supported digital marketing, social media management, creative content, and campaign planning.',
  },
];
