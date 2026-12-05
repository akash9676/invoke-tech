export interface KpiStat {
  value: string;
  label: string;
}

export const MARQUEE_ITEMS: string[] = [
  'Clubs & Academies',
  'Sports Agencies & Rights Holders',
  'Leagues & Federations',
  'Chatbots',
  'Sponsor Valuation',
  'Match Content',
  'Scouting Plans',
  'Video Analysis',
  'Dynamic Ticketing',
  'Managed Matchday IT',
  'CRM & API Integration',
  'Multilingual Coverage',
];

export interface ServicePillar {
  id: 'ai-chatbots' | 'ai-as-a-service' | 'it-as-a-service';
  title: string;
  description: string;
  metric: KpiStat;
  highlights: string[];
  deepDive: {
    overview: string;
    capabilities: string[];
    integrations: string[];
  };
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'ai-chatbots',
    title: 'Chatbots',
    description:
      'Conversational assistants built into your website and messaging channels to automate support, ticket inquiries, and club workflows.',
    metric: { value: '92%', label: 'Routine inquiries resolved' },
    highlights: ['Website & WhatsApp', '20+ Languages', 'CRM Synced'],
    deepDive: {
      overview:
        'We engineer domain-trained assistants connected directly to your ticketing, fixture, membership, and hospitality feeds so every inquiry receives an accurate answer around the clock.',
      capabilities: [
        '24/7 ticket availability, seating, and hospitality guidance',
        'Multi-language supporter and media accreditation assistance',
        'Club registration, academy FAQs, and internal staff ops workflows',
        'Direct CRM lead capture with graceful handoff to human staff',
      ],
      integrations: ['Ticketing APIs', 'Club CMS', 'WhatsApp & Web', 'Supporter CRM'],
    },
  },
  {
    id: 'ai-as-a-service',
    title: 'AI as a Service',
    description:
      'Custom sports AI spanning video analysis, sponsor valuation, match content, scouting intelligence, and commercial forecasting.',
    metric: { value: '6+', label: 'Specialized AI disciplines' },
    highlights: ['Video & Scouting', 'Sponsor Valuation', 'Match Content'],
    deepDive: {
      overview:
        'Modular artificial intelligence services tailored around your existing footage, scouting datasets, and commercial archives — delivered cleanly as workflows your analysts and executives actually use.',
      capabilities: [
        'Automated video event tagging, pressing sequences, and clip delivery',
        'Sponsor logo detection and earned media valuation across broadcasts',
        'Multilingual match recaps, press notes, and social briefs in minutes',
        'Natural-language player scouting shortlists and ticketing demand forecasting',
      ],
      integrations: ['Broadcast & Match Feeds', 'Scouting Databases', 'Editorial CMS', 'BI Dashboards'],
    },
  },
  {
    id: 'it-as-a-service',
    title: 'IT as a Service',
    description:
      'Managed cloud infrastructure, security, and API orchestration engineered to stay steady through matchday and ticket-release spikes.',
    metric: { value: '99.99%', label: 'Matchday reliability target' },
    highlights: ['Surge Scaling', 'API Orchestration', 'Matchday Security'],
    deepDive: {
      overview:
        'End-to-end cloud engineering, systems integration, and live matchday reliability built specifically for the traffic patterns of ticket drops, transfer deadlines, and live matchdays.',
      capabilities: [
        'Auto-scaling cloud hosting tuned for high-concurrency ticket releases',
        'Unified API middleware connecting CMS, ticketing, merch, and data feeds',
        'Role-based access governance, SSO, and tenant data isolation',
        'Proactive observability and dedicated matchday engineering support',
      ],
      integrations: ['Multi-Region Cloud', 'Single Sign-On', 'Payment & Box Office', 'Data Warehouses'],
    },
  },
];

export type AiPreviewData =
  | { kind: 'chat'; title: string; lines: { role: 'user' | 'assistant'; text: string }[] }
  | {
      kind: 'timeline';
      title: string;
      duration: string;
      events: { minute: string; type: string; label: string; xgDelta: string }[];
    }
  | { kind: 'bars'; title: string; unit: string; series: { label: string; value: number; display: string }[] }
  | {
      kind: 'languages';
      title: string;
      languages: { language: string; code: string; recap: string; lang: string }[];
    }
  | {
      kind: 'shortlist';
      title: string;
      candidates: { name: string; league: string; fitScore: string; trait: string }[];
    }
  | { kind: 'sparkline'; title: string; points: { label: string; value: number }[] };

export interface AiCatalogModule {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  integrationNote: string;
  metrics: [KpiStat, KpiStat];
  previewData: AiPreviewData;
}

export const AI_CATALOG_MODULES: AiCatalogModule[] = [
  {
    id: 'chatbots',
    title: 'Chatbots',
    shortTitle: 'Chatbots',
    description:
      'Bespoke conversational assistants for clubs, agencies, and leagues handling tickets, fixtures, hospitality, member registrations, and operations.',
    integrationNote: 'Integrates cleanly with your CMS, CRM, and ticketing providers.',
    metrics: [
      { value: '20+', label: 'Supported languages' },
      { value: '24/7', label: 'Instant response coverage' },
    ],
    previewData: {
      kind: 'chat',
      title: 'Conversation workflow',
      lines: [
        { role: 'user', text: 'Are executive lounge passes available for Saturday?' },
        { role: 'assistant', text: 'Yes — four seats remain in East Lounge Row B at £185 each.' },
        { role: 'user', text: 'Can I reserve two and transfer digital passes?' },
        { role: 'assistant', text: 'Reserved for 12 minutes. Digital pass links issue upon checkout.' },
      ],
    },
  },
  {
    id: 'video-analysis',
    title: 'Video & Tactical Analysis',
    shortTitle: 'Video Analysis',
    description:
      'Automated tagging of key phases, pressing triggers, set pieces, and shot sequences directly from broadcast or touchline match footage.',
    integrationNote: 'Compatible with existing MP4 archives and live stream feeds.',
    metrics: [
      { value: '12 min', label: 'Post-match turnaround' },
      { value: '45+', label: 'Tracked event categories' },
    ],
    previewData: {
      kind: 'timeline',
      title: 'Match event sequence',
      duration: '90:00 full match',
      events: [
        { minute: "24'", type: 'High Press Turnover', label: 'Half-space regain to central cutback', xgDelta: '+0.26' },
        { minute: "58'", type: 'Set Piece Routine', label: 'Near-post screen & late runner', xgDelta: '+0.34' },
        { minute: "81'", type: 'Counter Transition', label: 'Vertical release inside final third', xgDelta: '+0.41' },
      ],
    },
  },
  {
    id: 'sponsor-valuation',
    title: 'Sponsor Valuation & Exposure',
    shortTitle: 'Sponsor Valuation',
    description:
      'Measure on-screen brand visibility across broadcasts and digital highlights, translating placement duration into transparent commercial reporting.',
    integrationNote: 'Built for rights holders, clubs, and sports marketing agencies.',
    metrics: [
      { value: '3.4×', label: 'Faster partner reporting' },
      { value: '98.4%', label: 'Placement detection accuracy' },
    ],
    previewData: {
      kind: 'bars',
      title: 'Broadcast placement share',
      unit: '% share',
      series: [
        { label: 'LED Perimeter', value: 78, display: '78%' },
        { label: 'Shirt Front', value: 64, display: '64%' },
        { label: 'Interview Backdrop', value: 52, display: '52%' },
      ],
    },
  },
  {
    id: 'match-content',
    title: 'Match Content Automation',
    shortTitle: 'Match Content',
    description:
      'Turn verified match events and statistics into publish-ready post-match reports, press summaries, and localized social copy within minutes.',
    integrationNote: 'Editorial voice aligned to club and federation style guidelines.',
    metrics: [
      { value: '15 lang', label: 'Simultaneous editions' },
      { value: '90 sec', label: 'Draft generation after full-time' },
    ],
    previewData: {
      kind: 'languages',
      title: 'Multilingual dispatch',
      languages: [
        { language: 'English', code: 'EN', lang: 'en', recap: 'Disciplined second-half structure secures three points away from home.' },
        { language: 'Spanish', code: 'ES', lang: 'es', recap: 'Sólida segunda parte para asegurar tres puntos clave fuera de casa.' },
        { language: 'German', code: 'DE', lang: 'de', recap: 'Starke zweite Halbzeit sichert drei wichtige Auswärtspunkte.' },
      ],
    },
  },
  {
    id: 'scouting-intel',
    title: 'Scouting & Recruitment Plans',
    shortTitle: 'Scouting',
    description:
      'Search across performance metrics and tactical profiles using plain language to surface role-fit shortlists and structured opposition briefs.',
    integrationNote: 'Unifies internal scouting notes with external league datasets.',
    metrics: [
      { value: '60+ lgs', label: 'Cross-league normalization' },
      { value: '4×', label: 'Faster shortlist preparation' },
    ],
    previewData: {
      kind: 'shortlist',
      title: 'Sample shortlist output',
      candidates: [
        { name: 'Profile A · Holding #6', league: 'Tier 2 Europe', fitScore: '94%', trait: 'Press resistance' },
        { name: 'Profile B · Inverted Wing', league: 'EFL Championship', fitScore: '91%', trait: 'Final-third carry' },
        { name: 'Profile C · Ball-Playing CB', league: 'Eredivisie', fitScore: '89%', trait: 'Progressive pass' },
      ],
    },
  },
  {
    id: 'ticketing-ai',
    title: 'Ticketing & Retention Intelligence',
    shortTitle: 'Ticketing',
    description:
      'Forecast fixture demand curves, spot renewal risk early, and help commercial teams plan targeted campaigns well ahead of matchday.',
    integrationNote: 'Connects cleanly with existing box-office and supporter CRM systems.',
    metrics: [
      { value: '+18%', label: 'Target occupancy lift' },
      { value: '14 d', label: 'Early demand lead window' },
    ],
    previewData: {
      kind: 'sparkline',
      title: 'Fixture demand curve',
      points: [
        { label: '-14d', value: 22 },
        { label: '-10d', value: 38 },
        { label: '-7d', value: 54 },
        { label: '-3d', value: 78 },
        { label: 'Matchday', value: 96 },
      ],
    },
  },
];

export type ClientTierId = 'grassroots' | 'agency' | 'premier-league';

export interface ClientTier {
  id: ClientTierId;
  label: string;
  audience: string;
  headline: string;
  summary: string;
  engagementModel: string;
  launchTime: string;
  deliverables: { category: 'Chatbots' | 'AI Services' | 'Managed IT'; detail: string }[];
}

export const CLIENT_TIERS: ClientTier[] = [
  {
    id: 'grassroots',
    label: 'Clubs & Academies',
    audience: 'Grassroots & Regional',
    headline: 'Modern digital operations without enterprise overhead.',
    summary:
      'Designed for ambitious clubs, academies, and community organizations that want reliable automation, coaching clips, and steady IT.',
    engagementModel: 'Focused Build Scope',
    launchTime: '2–3 weeks',
    deliverables: [
      { category: 'Chatbots', detail: 'Website & messaging assistant for fixtures, registration, and supporter FAQs.' },
      { category: 'AI Services', detail: 'Automated match clip tagging and concise post-match editorial recaps.' },
      { category: 'Managed IT', detail: 'Reliable cloud hosting, backups, and matchday traffic protection.' },
    ],
  },
  {
    id: 'agency',
    label: 'Sports Agencies',
    audience: 'Agencies & Rights Holders',
    headline: 'Commercial intelligence built around rights and talent.',
    summary:
      'Custom valuation, scouting intelligence, and client-ready portals tailored for global sports agencies and commercial partners.',
    engagementModel: 'Bespoke Agency Partnership',
    launchTime: '3–5 weeks',
    deliverables: [
      { category: 'Chatbots', detail: 'Branded conversational experiences for partner activations and hospitality inquiries.' },
      { category: 'AI Services', detail: 'Sponsor exposure valuation, talent scouting briefs, and automated campaign digests.' },
      { category: 'Managed IT', detail: 'Unified data pipelines, identity governance, and dedicated multi-client infrastructure.' },
    ],
  },
  {
    id: 'premier-league',
    label: 'Leagues & Federations',
    audience: 'Premier & Governing Bodies',
    headline: 'High-concurrency infrastructure engineered for the spotlight.',
    summary:
      'Bespoke multi-language digital platforms, enterprise AI pipelines, and round-the-clock matchday engineering for top-flight competitions.',
    engagementModel: 'Dedicated Programme',
    launchTime: 'Tailored roadmap',
    deliverables: [
      { category: 'Chatbots', detail: 'Multi-language supporter and accreditation concierges across web and event portals.' },
      { category: 'AI Services', detail: 'Custom league-wide video analysis, commercial exposure tracking, and automated media feeds.' },
      { category: 'Managed IT', detail: 'Multi-region failover architecture, security compliance, and live matchday command support.' },
    ],
  },
];

export interface CompanyPrinciple {
  id: string;
  title: string;
  description: string;
}

export const COMPANY_PRINCIPLES: CompanyPrinciple[] = [
  {
    id: 'bespoke',
    title: 'Engineered to fit, not forced into templates',
    description:
      'Every organization runs a distinct mix of ticketing, CRM, and video workflows. We tailor every build around how your staff already operates.',
  },
  {
    id: 'clarity',
    title: 'Clear deliverables without black-box hype',
    description:
      'Every chatbot, AI pipeline, and cloud architecture comes with transparent documentation, ownership clarity, and measurable service targets.',
  },
  {
    id: 'all-tiers',
    title: 'Built for every level of sport',
    description:
      'Whether supporting a regional academy or a premier federation, we scale engineering scope sensibly around your real matchday demands.',
  },
  {
    id: 'performance',
    title: 'Fast for every visitor and device',
    description:
      'From flagship stadiums to fans checking updates on older phones over mobile data, our digital builds remain light, smooth, and resilient.',
  },
  {
    id: 'governance',
    title: 'Responsible sports data stewardship',
    description:
      'Strict tenant isolation, role-based access control, and compliant data handling keep supporter, commercial, and sporting records protected.',
  },
  {
    id: 'partnership',
    title: 'Long-term engineering partnership',
    description:
      'Beyond initial launch, we monitor, refine, and evolve your chatbots, AI tools, and IT systems across consecutive seasons.',
  },
];

export interface EngagementStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  outcome: string;
}

export const ENGAGEMENT_STEPS: EngagementStep[] = [
  {
    step: '01',
    title: 'Discovery & Alignment',
    duration: 'Week 1',
    description:
      'We audit your existing website, data sources, matchday workflows, and commercial goals to define a focused, high-impact build plan.',
    outcome: 'Clear architecture specification & scope',
  },
  {
    step: '02',
    title: 'Bespoke Build & Integration',
    duration: 'Weeks 2–4',
    description:
      'Our engineers develop your custom chatbots, AI modules, and cloud integrations cleanly alongside your ticketing, CMS, and video providers.',
    outcome: 'Staging environment tested with your team',
  },
  {
    step: '03',
    title: 'Launch & Matchday Support',
    duration: 'Ongoing',
    description:
      'We deploy with zero disruption, train your staff, and remain on call for matchday reliability, tuning, and seasonal expansions.',
    outcome: 'Continuous evolution across seasons',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do we have to replace our existing website or ticketing system?',
    answer:
      'No. Invoke Tech integrates directly with the website, CMS, CRM, ticketing, and video workflows you already use, minimizing disruption to your staff.',
  },
  {
    question: 'Do you only build chatbots, or other sports AI services as well?',
    answer:
      'Chatbots are just one capability. We build bespoke video analysis workflows, sponsor valuation tracking, automated multilingual match content, scouting intelligence, dynamic ticketing tools, and managed IT.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'We partner across the entire sporting ecosystem — from grassroots and community clubs to sports marketing agencies, rights holders, and premier leagues.',
  },
  {
    question: 'How do we get started on a custom build?',
    answer:
      'Visit our Contact page and tell us briefly about your club, agency, or league and what you want to build. We reply within one business day with practical next steps.',
  },
];
