export interface KpiStat {
  value: string;
  label: string;
}

export const HERO_CONTENT = {
  badge: 'For clubs, agencies & leagues',
  headline: 'Custom Sports AI & Managed IT',
  subheadline:
    'We build fan chatbots, sports AI and matchday IT around your people and the systems they use.',
  primaryCta: 'Start a Project',
  secondaryCta: 'Explore our services',
  kpis: [
    { value: '24/7', label: 'Fan support' },
    { value: '20+', label: 'Fan languages' },
    { value: '6+', label: 'AI capabilities' },
    { value: '99.99%', label: 'Uptime target' },
  ],
};

export const MARQUEE_ITEMS = [
  'Club & Academy Websites',
  'Sports Agencies & Rights Holders',
  'League & Federation Services',
  'Matchday Fan Chatbots',
  'Automated Video Tagging',
  'Sponsorship Valuation',
  'Scouting Shortlists',
  'Managed Matchday IT',
  'Ticket Demand Forecasting',
  'Multilingual Match Reports',
  'Ticketing & CRM Integration',
  'Efficient Cloud Hosting',
];

export type ServicePillarDemo =
  | { kind: 'channels'; channels: { label: string; resolution: string }[] }
  | { kind: 'pipeline'; stages: { label: string; detail: string }[] }
  | { kind: 'surge'; scenarios: { label: string; requests: string; points: number[] }[] };

export interface ServicePillar {
  id: 'ai-chatbots' | 'ai-as-a-service' | 'it-as-a-service';
  title: string;
  description: string;
  metric: KpiStat;
  demo: ServicePillarDemo;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'ai-chatbots',
    title: 'Custom Sports Chatbots',
    description: 'Answer ticket, fixture and access questions wherever supporters reach your club.',
    metric: { value: '92%', label: 'Routine inquiries resolved' },
    demo: {
      kind: 'channels',
      channels: [
        { label: 'Club website', resolution: '94%' },
        { label: 'Mobile web', resolution: '91%' },
        { label: 'WhatsApp', resolution: '88%' },
      ],
    },
  },
  {
    id: 'ai-as-a-service',
    title: 'AI as a Service',
    description: 'Turn match footage and commercial data into clips, forecasts and sponsor reports.',
    metric: { value: '6+', label: 'Custom AI capabilities' },
    demo: {
      kind: 'pipeline',
      stages: [
        { label: 'Collect', detail: 'Start with the footage your team already records.' },
        { label: 'Tag', detail: 'Identify shots, duels and pressing sequences on the match clock.' },
        { label: 'Review', detail: 'Deliver tagged clips to coaches for the next team meeting.' },
      ],
    },
  },
  {
    id: 'it-as-a-service',
    title: 'Managed IT as a Service',
    description: 'Keep ticketing and club websites available when thousands of fans arrive together.',
    metric: { value: '99.99%', label: 'Matchday uptime target' },
    demo: {
      kind: 'surge',
      scenarios: [
        { label: 'Normal traffic', requests: '4,200', points: [12, 18, 15, 22, 19, 24, 21, 26, 23, 28] },
        { label: 'Ticket drop', requests: '61,000', points: [12, 16, 24, 36, 58, 84, 74, 67, 58, 52] },
      ],
    },
  },
];

export type AiPreviewData =
  | { kind: 'chat'; title: string; lines: { role: 'fan' | 'bot'; text: string }[] }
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
    id: 'fan-chatbots',
    title: 'A fan concierge for your club',
    shortTitle: 'Fan chatbots',
    description:
      'Give fans accurate answers about tickets, travel and accessibility in their own language. Pass complex requests to your supporter services team.',
    integrationNote: 'Connects with your ticketing, CMS and match feeds.',
    metrics: [
      { value: '92%', label: 'Routine inquiries resolved' },
      { value: '20+', label: 'Languages supported' },
    ],
    previewData: {
      kind: 'chat',
      title: 'A Saturday ticket inquiry',
      lines: [
        { role: 'fan', text: 'Are there two seats together for Saturday?' },
        { role: 'bot', text: 'Yes. Two seats in the Family Stand are available at £28 each.' },
        { role: 'fan', text: 'Which entrance is closest?' },
        { role: 'bot', text: 'Use the Riverside entrance. It has step-free access to the Family Stand.' },
      ],
    },
  },
  {
    id: 'video-vision',
    title: 'Match footage your coaches can search',
    shortTitle: 'Video analysis',
    description:
      'Find the press, turnover or chance that changed a match. Give analysts a timeline of tagged clips to take into the next coaching session.',
    integrationNote: 'Accepts broadcast feeds and academy video uploads.',
    metrics: [
      { value: '12×', label: 'Faster clip tagging' },
      { value: '94%', label: 'Match events identified' },
    ],
    previewData: {
      kind: 'timeline',
      title: 'Match review',
      duration: '90 minutes',
      events: [
        { minute: '12′', type: 'High press', label: 'Possession won in the final third', xgDelta: '+0.08' },
        { minute: '27′', type: 'Shot', label: 'Cutback from the right creates a chance', xgDelta: '+0.14' },
        { minute: '74′', type: 'Goal', label: 'Second ball from a corner', xgDelta: '+0.31' },
      ],
    },
  },
  {
    id: 'sponsor-valuation',
    title: 'Sponsorship value you can explain',
    shortTitle: 'Sponsor valuation',
    description:
      'Measure where brands appear and for how long. Bring comparable exposure figures to each partner review and renewal.',
    integrationNote: 'Uses broadcast logs, campaign records and social clips.',
    metrics: [
      { value: '6×', label: 'Faster renewal reporting' },
      { value: '±4%', label: 'Valuation variance' },
    ],
    previewData: {
      kind: 'bars',
      title: 'Sponsor exposure by placement',
      unit: '% of exposure',
      series: [
        { label: 'Shirt front', value: 42, display: '42%' },
        { label: 'Pitch perimeter', value: 24, display: '24%' },
        { label: 'Stream overlay', value: 18, display: '18%' },
        { label: 'Social clips', value: 11, display: '11%' },
        { label: 'Press backdrop', value: 5, display: '5%' },
      ],
    },
  },
  {
    id: 'content-studio',
    title: 'Match reports in your club’s voice',
    shortTitle: 'Match content',
    description:
      'Turn final-whistle data into a first draft for each audience. Your editors review every recap before it reaches fans.',
    integrationNote: 'Follows your style guide and publishes to your CMS.',
    metrics: [
      { value: '90s', label: 'Time to first draft' },
      { value: '20+', label: 'Languages supported' },
    ],
    previewData: {
      kind: 'languages',
      title: 'One match, three editions',
      languages: [
        {
          language: 'English',
          code: 'EN',
          lang: 'en',
          recap: 'A late header secured a 2–1 home win on Saturday.',
        },
        {
          language: 'Spanish',
          code: 'ES',
          lang: 'es',
          recap: 'Un cabezazo en los minutos finales selló la victoria en casa por 2–1 el sábado.',
        },
        {
          language: 'French',
          code: 'FR',
          lang: 'fr',
          recap: 'Samedi, une tête en fin de match a offert une victoire 2–1 à domicile.',
        },
      ],
    },
  },
  {
    id: 'scouting-intel',
    title: 'Recruitment shortlists backed by footage',
    shortTitle: 'Scouting',
    description:
      'Find players who fit a role and review the match evidence behind each recommendation. Your scouts set the criteria.',
    integrationNote: 'Connects match footage to your player database.',
    metrics: [
      { value: '11', label: 'Traits per profile' },
      { value: '72h', label: 'Shortlist turnaround' },
    ],
    previewData: {
      kind: 'shortlist',
      title: 'Under-23 centre-back shortlist',
      candidates: [
        { name: 'L. Marchetti', league: 'Serie B', fitScore: '94', trait: 'Progressive carries' },
        { name: 'K. Osei', league: 'Eredivisie', fitScore: '91', trait: 'Aerial duels' },
        { name: 'T. Haldane', league: 'Championship', fitScore: '88', trait: 'Line-breaking passes' },
      ],
    },
  },
  {
    id: 'ticketing-retention',
    title: 'A clearer picture of ticket demand',
    shortTitle: 'Ticket forecasting',
    description:
      'Estimate attendance by fixture and spot where seats may go unsold. Your ticketing team controls pricing and supporter offers.',
    integrationNote: 'Works with ticket purchase history, fixtures and CRM records.',
    metrics: [
      { value: '91%', label: 'Forecast accuracy' },
      { value: '23%', label: 'Fewer no-shows' },
    ],
    previewData: {
      kind: 'sparkline',
      title: 'Forecast demand before a derby',
      points: [
        { label: '14 days out', value: 22 },
        { label: '7 days out', value: 58 },
        { label: '1 day out', value: 88 },
        { label: 'Matchday', value: 96 },
      ],
    },
  },
];

export type ClientTierId = 'grassroots' | 'agency' | 'premier-league';

export interface ClientTier {
  id: ClientTierId;
  label: string;
  engagementModel: string;
  launchTime: string;
  headline: string;
  summary: string;
  deliverables: { category: 'Chatbots' | 'AI Services' | 'Managed IT'; detail: string }[];
}

export const CLIENT_TIERS: ClientTier[] = [
  {
    id: 'grassroots',
    label: 'Grassroots & Clubs',
    engagementModel: 'Flexible Club Scope',
    launchTime: '5–10 days',
    headline: 'Give volunteers their evenings back.',
    summary:
      'Start with the job that takes the most time, from parent inquiries to weekly match reports. We build around your club website and volunteers.',
    deliverables: [
      { category: 'Chatbots', detail: 'Help families find fixtures and register for the season.' },
      { category: 'AI Services', detail: 'Turn phone footage into coaching clips and match recaps.' },
      { category: 'Managed IT', detail: 'Look after hosting, backups and registration weekends.' },
    ],
  },
  {
    id: 'agency',
    label: 'Sports Agencies',
    engagementModel: 'Bespoke Agency Retainer',
    launchTime: '2–4 weeks',
    headline: 'Bring evidence to every renewal.',
    summary:
      'Give account teams a consistent way to report sponsor value. We tailor reporting and client access to the rights you manage.',
    deliverables: [
      { category: 'Chatbots', detail: 'Answer partner questions within your branded client portal.' },
      { category: 'AI Services', detail: 'Measure exposure and media value across campaigns.' },
      { category: 'Managed IT', detail: 'Connect reporting tools and manage secure client access.' },
    ],
  },
  {
    id: 'premier-league',
    label: 'Leagues & Federations',
    engagementModel: 'Enterprise Programme',
    launchTime: 'Dedicated SLA',
    headline: 'Keep every club ready for matchday.',
    summary:
      'Coordinate fan services, broadcasts and ticketing across competitions. We agree service levels with your operations team and support each rollout.',
    deliverables: [
      { category: 'Chatbots', detail: 'Support fans across languages, fixtures and venues.' },
      { category: 'AI Services', detail: 'Unify match analysis and sponsor reporting across clubs.' },
      { category: 'Managed IT', detail: 'Scale ticket releases with round-the-clock matchday support.' },
    ],
  },
];

export type CaseStudyCategory = 'Chatbots' | 'AIaaS' | 'ITaaS';

export interface CaseStudy {
  id: string;
  title: string;
  clientArchetype: string;
  category: CaseStudyCategory;
  summary: string;
  brief: string;
  metric: KpiStat;
}

// Representative engagements, with illustrative outcomes.
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'matchday-concierge-surge',
    category: 'Chatbots',
    clientArchetype: 'European football club',
    title: 'A shorter queue on ticket release day',
    metric: { value: '92%', label: 'Routine inquiries resolved' },
    summary:
      'Supporters found seats and access details online. The ticket office had more time for complex requests.',
    brief:
      'A four-person team served a 58,000-seat ground. Connecting a multilingual concierge to ticket inventory and the club CRM let staff handle exceptions as tickets went on sale.',
  },
  {
    id: 'sponsor-emv-rights-agency',
    category: 'AIaaS',
    clientArchetype: 'Sports rights agency',
    title: 'Sponsor evidence ready for renewal',
    metric: { value: '6×', label: 'Faster renewal reporting' },
    summary:
      'Account teams traced sponsor exposure to broadcast footage and prepared renewal reports in less time.',
    brief:
      'The agency tracked 34 brands across football and motorsport. A common valuation method linked each placement to its broadcast record and contract terms.',
  },
  {
    id: 'grassroots-registration-cloud',
    category: 'ITaaS',
    clientArchetype: 'Regional grassroots league',
    title: 'A simpler registration weekend',
    metric: { value: '72%', label: 'Fewer volunteer admin hours' },
    summary:
      'Families completed forms and payments in one visit. Volunteers could see which registrations needed attention.',
    brief:
      'The league processed 9,000 registrations across 62 clubs. Linking payments, consent forms and managed hosting gave organisers a single record for each family.',
  },
  {
    id: 'academy-video-analysis',
    category: 'AIaaS',
    clientArchetype: 'Multi-club academy network',
    title: 'From final whistle to coaching clips',
    metric: { value: '12×', label: 'Faster clip tagging' },
    summary: 'Academy coaches reviewed pressing sequences and chances within minutes of the final whistle.',
    brief:
      'Fourteen academies used a mix of broadcast footage and phone recordings. A shared tagging vocabulary gave coaches comparable clips across age groups.',
  },
];

export const SUSTAINABILITY_COMPARISON = {
  headline: 'Sustainable cloud & fast fan experiences.',
  subheadline:
    'A lighter website gives supporters faster access to fixtures and tickets. Shared cloud services use less energy for each visit.',
  traditionalLabel: 'Conventional Multi-Vendor Stack',
  invokeLabel: 'Invoke Tech Streamlined Cloud',
  metrics: [
    { label: 'Page download', traditional: '1.8 MB of scripts', invoke: '112 KB of scripts' },
    { label: 'Cross-device responsiveness', traditional: '38 ms per frame', invoke: '6 ms per frame' },
    { label: 'Cloud energy per 1,000 requests', traditional: '3.2 kWh', invoke: '1.0 kWh' },
    {
      label: 'Service architecture',
      traditional: 'Separate hosting and integrations',
      invoke: 'Shared cloud services and regional caching',
    },
  ],
  footnote:
    'Illustrative comparison. Smaller downloads help fans on slower connections. Energy savings can lower emissions depending on regional electricity sources.',
};

export const COMPANY_PRINCIPLES = [
  {
    id: 'integration',
    title: 'Start with existing tools',
    description: 'Connect the ticketing, content and match systems your staff already know.',
  },
  {
    id: 'ownership',
    title: 'Keep decisions with the club',
    description: 'Editors approve copy, scouts assess players and staff handle sensitive fan requests.',
  },
  {
    id: 'scale',
    title: 'Scope to the organisation',
    description: 'Set delivery and support around your calendar, staff and matchday demand.',
  },
  {
    id: 'governance',
    title: 'Protect supporter data',
    description: 'Agree who can access records, where they are stored and when they are deleted.',
  },
  {
    id: 'compute',
    title: 'Use compute carefully',
    description: 'Match model size to the task and cache frequent requests close to fans.',
  },
  {
    id: 'delivery',
    title: 'Work with the team',
    description: 'Review examples with the people who will use the service before it goes live.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Can we keep our current website?',
    answer:
      'Yes. We connect to your CMS, ticketing provider and CRM so staff can keep working in familiar tools.',
  },
  {
    question: 'How do you scope a project?',
    answer:
      'We agree the audience, integrations, delivery milestones and support needs with your team, then prepare a tailored proposal.',
  },
  {
    question: 'How long does a first build take?',
    answer:
      'A focused club chatbot can launch in 5–10 business days once access is ready. Allow 2–4 weeks for an agency build. League programmes follow an agreed rollout schedule.',
  },
  {
    question: 'Who controls fan and player data?',
    answer:
      'Your organisation retains ownership. We agree processing terms, regional storage, retention and access controls before integration.',
  },
  {
    question: 'Can our academy use phone footage?',
    answer:
      'Yes. Coaches can upload existing recordings for event tagging and clip review. We review a sample together to check coverage and picture quality.',
  },
  {
    question: 'Which languages can fans use?',
    answer:
      'We support more than 20 languages, including English, Spanish, French, Arabic and Japanese. We confirm terminology and tone with your team.',
  },
];
