/**
 * Invoke Tech - canonical site content.
 *
 * All copy is intentionally software-only and hardware-agnostic. Client
 * references are representative archetypes, not claimed official partnerships.
 */

/* -------------------------------------------------------------------------- */
/* Shared primitives                                                           */
/* -------------------------------------------------------------------------- */

export interface KpiStat {
  value: string;
  label: string;
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                        */
/* -------------------------------------------------------------------------- */

export interface HeroContent {
  badge: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  kpis: KpiStat[];
}

export const HERO_CONTENT: HeroContent = {
  badge: 'Software-Only Sports AI | Every Tier of the Game',
  headline: 'Software-Only Sports AI & IT. Built for Every Tier of the Game.',
  subheadline:
    'Invoke Tech bolts 24/7 fan chatbots, full AI-as-a-Service and matchday IT-as-a-Service onto the websites, video feeds, ticketing systems and CRMs you already run. Grassroots club or premier league: zero proprietary hardware, zero retrofit, zero lock-in.',
  primaryCta: 'Launch the Live AI Console',
  secondaryCta: 'Explore the Zero-Hardware Stack',
  kpis: [
    { value: '<40ms', label: 'Edge AI Latency' },
    { value: '99.99%', label: 'Matchday Uptime SLA' },
    { value: '0 Hardware', label: 'Cloud & API Integration' },
    { value: '-68%', label: 'Lighter Compute Footprint' },
  ],
};

/* -------------------------------------------------------------------------- */
/* Marquee                                                                     */
/* -------------------------------------------------------------------------- */

export const MARQUEE_ITEMS: string[] = [
  'Football & Premier Leagues',
  'Sports Agencies & Rights Holders',
  'Grassroots & Academy Clubs',
  '24/7 Fan Website Chatbots',
  'Zero-Hardware Video Tagging',
  'Sponsor EMV Valuation AI',
  'Automated Scouting Dossiers',
  'Matchday Edge ITaaS',
  'Dynamic Ticketing Intelligence',
  '20+ Matchday Languages',
  'CRM & Ticketing API Sync',
  'Low-Carbon Green Compute',
];

/* -------------------------------------------------------------------------- */
/* Service pillars                                                             */
/* -------------------------------------------------------------------------- */

export type ServicePillarId = 'ai-chatbots' | 'ai-as-a-service' | 'it-as-a-service';

export interface ChatChannelStat {
  channel: string;
  sessions: string;
  autoResolved: string;
}

export interface PillarChatDemo {
  kind: 'chat-telemetry';
  channels: ChatChannelStat[];
  telemetry: KpiStat[];
}

export interface PipelineStage {
  stage: string;
  status: 'Live' | 'Queued' | 'Complete';
  latency: string;
  detail: string;
}

export interface PillarPipelineDemo {
  kind: 'pipeline';
  stages: PipelineStage[];
  throughput: KpiStat[];
}

export interface PillarSurgeDemo {
  kind: 'surge';
  normalRps: number;
  surgeRps: number;
  peakWindow: string;
  normalSparkline: number[];
  surgeSparkline: number[];
  stats: KpiStat[];
}

export type ServicePillarDemo = PillarChatDemo | PillarPipelineDemo | PillarSurgeDemo;

export interface ServicePillar {
  id: ServicePillarId;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  capabilities: string[];
  proof: string;
  demo: ServicePillarDemo;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'ai-chatbots',
    title: 'Sports Website Chatbots & Fan Concierge',
    shortTitle: 'Fan Chatbots',
    badge: '24/7 Fan Concierge',
    tagline: 'Every matchday question answered before it reaches the ticket office.',
    description:
      'A sub-18KB widget that lives on your existing club or league website and answers fixture, ticket, hospitality, transit and accessibility questions in 20+ languages. It reads your ticketing and CRM data, hands warm leads to your commercial team, and gets sharper with every conversation.',
    capabilities: [
      'Fixture, kickoff and squad Q&A synced to your CMS',
      'Ticket and hospitality conversion with live inventory',
      'Matchday transit, parking and accessibility guidance',
      'Grassroots registration and parent FAQs',
      '20+ languages with automatic detection',
      'Deflection, sentiment and channel telemetry',
    ],
    proof: '92% of routine matchday questions resolved without a human handoff.',
    demo: {
      kind: 'chat-telemetry',
      channels: [
        { channel: 'Club website', sessions: '18,420', autoResolved: '94%' },
        { channel: 'Mobile web', sessions: '11,860', autoResolved: '91%' },
        { channel: 'WhatsApp', sessions: '4,210', autoResolved: '88%' },
        { channel: 'Stadium Wi-Fi portal', sessions: '2,940', autoResolved: '90%' },
      ],
      telemetry: [
        { value: '1.1s', label: 'Median first reply' },
        { value: '92%', label: 'Auto-resolution' },
        { value: '20+', label: 'Languages live' },
        { value: '<18KB', label: 'Widget weight' },
      ],
    },
  },
  {
    id: 'ai-as-a-service',
    title: 'Software-Only AI as a Service (AIaaS)',
    shortTitle: 'AIaaS',
    badge: 'Zero-Hardware AI',
    tagline: 'Any sports AI you need, running on the feeds and data you already own.',
    description:
      'Video and tactical vision on existing broadcast or smartphone feeds. Sponsor exposure and EMV on broadcast logs. Automated match content, scouting intelligence and predictive ticketing - delivered as modular APIs with no cameras, wearables or venue hardware.',
    capabilities: [
      'Zero-hardware video and tactical event tagging',
      'Sponsor exposure, share-of-voice and EMV valuation',
      'Automated multilingual match recaps and social copy',
      'Scouting shortlists and opposition tactical briefs',
      'Predictive ticketing, churn and attendance models',
      'Modular APIs that plug into your current stack',
    ],
    proof: 'Six production AI modules, one contract, no hardware line item.',
    demo: {
      kind: 'pipeline',
      stages: [
        {
          stage: 'Ingest existing feeds',
          status: 'Live',
          latency: '0 ms added',
          detail: 'HLS, RTMP, smartphone upload, broadcast log',
        },
        {
          stage: 'Normalise & enrich',
          status: 'Live',
          latency: '<40 ms',
          detail: 'Match clock, lineups, event taxonomy',
        },
        {
          stage: 'Run AI modules',
          status: 'Live',
          latency: '180-600 ms',
          detail: 'Vision, NLP, valuation, forecasting',
        },
        {
          stage: 'Deliver to surfaces',
          status: 'Complete',
          latency: 'cached',
          detail: 'Website, CRM, broadcast graphics, apps',
        },
      ],
      throughput: [
        { value: '1,240', label: 'Events tagged / match' },
        { value: '6', label: 'Feed types supported' },
        { value: '0', label: 'Hardware installed' },
        { value: '99.99%', label: 'Pipeline uptime' },
      ],
    },
  },
  {
    id: 'it-as-a-service',
    title: 'Managed Sports IT as a Service (ITaaS)',
    shortTitle: 'ITaaS',
    badge: 'Matchday Command Desk',
    tagline: 'Your matchday infrastructure, watched and scaled every second.',
    description:
      'We run the cloud edge behind your website, ticketing and CRM. Auto-scaling absorbs ticket-drop surges, zero-trust SSO protects club and agency staff, and a 24/7 matchday command desk owns the pager so your team can focus on the game.',
    capabilities: [
      'Zero-downtime matchday auto-scaling',
      'Ticket-drop surge shielding and queue management',
      'Club and agency SSO with zero-trust access',
      'CRM, CMS and ticketing API integration',
      '24/7 matchday command desk and incident comms',
      'Cost, carbon and performance observability',
    ],
    proof: '99.99% matchday uptime across every tier, from park pitches to 60,000-seat stadiums.',
    demo: {
      kind: 'surge',
      normalRps: 4200,
      surgeRps: 61000,
      peakWindow: 'T-60s to kickoff',
      normalSparkline: [12, 18, 15, 22, 19, 24, 21, 26, 23, 28, 25, 30],
      surgeSparkline: [22, 34, 48, 76, 118, 186, 294, 448, 682, 940, 1280, 1610],
      stats: [
        { value: '4.2k req/s', label: 'Normal matchday' },
        { value: '61k req/s', label: 'Ticket-drop peak' },
        { value: '38s', label: 'Scale-out time' },
        { value: '0', label: 'Dropped requests' },
      ],
    },
  },
];

/* -------------------------------------------------------------------------- */
/* AI catalogue                                                                */
/* -------------------------------------------------------------------------- */

export type AiCatalogModuleId =
  | 'fan-chatbots'
  | 'video-vision'
  | 'sponsor-valuation'
  | 'content-studio'
  | 'scouting-intel'
  | 'ticketing-retention';

export interface PreviewBar {
  label: string;
  value: number;
  display: string;
}

export interface ChatPreviewLine {
  role: 'fan' | 'bot';
  text: string;
}

export interface VideoPreviewEvent {
  minute: string;
  type: string;
  label: string;
  xgDelta: string;
}

export interface LanguageReach {
  language: string;
  code: string;
  reach: string;
  coverage: string;
}

export interface ShortlistCandidate {
  name: string;
  league: string;
  fitScore: string;
  trait: string;
}

export interface SparkPoint {
  label: string;
  value: number;
}

interface PreviewBase {
  title: string;
  meta: KpiStat[];
}

export type AiPreviewData =
  | (PreviewBase & { kind: 'chat'; lines: ChatPreviewLine[] })
  | (PreviewBase & { kind: 'timeline'; duration: string; events: VideoPreviewEvent[] })
  | (PreviewBase & { kind: 'bars'; unit: string; series: PreviewBar[] })
  | (PreviewBase & { kind: 'languages'; languages: LanguageReach[] })
  | (PreviewBase & { kind: 'shortlist'; candidates: ShortlistCandidate[] })
  | (PreviewBase & { kind: 'sparkline'; points: SparkPoint[] });

export interface AiCatalogModule {
  id: AiCatalogModuleId;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  zeroHardwareNote: string;
  inputs: string[];
  outputs: string[];
  metrics: KpiStat[];
  previewData: AiPreviewData;
}

export const AI_CATALOG_MODULES: AiCatalogModule[] = [
  {
    id: 'fan-chatbots',
    title: '24/7 Sports Website Chatbots',
    shortTitle: 'Fan Chatbots',
    badge: 'Fan Concierge',
    tagline: 'A 24/7 front office that never sleeps through a ticket drop.',
    description:
      "Invoke's fan chatbot answers fixture, ticket, hospitality, transit and accessibility questions on your existing website in 20+ languages. It reads live inventory, routes warm buyers to your commercial team, and logs every intent so marketing can see what fans actually want.",
    zeroHardwareNote:
      'Ships as a <18KB script tag on your current CMS - no kiosks, cameras, beacons or venue retrofit.',
    inputs: [
      'Club website / CMS content',
      'Ticketing inventory API',
      'Fixture and squad feed',
      'CRM contact records',
      'Transit and stadium status',
      'Brand tone and glossary',
    ],
    outputs: [
      '24/7 fixture and ticket answers',
      'Hospitality lead capture',
      'Multilingual fan routing',
      'Deflection and intent analytics',
      'Post-match CSAT surveys',
    ],
    metrics: [
      { value: '<18KB', label: 'Widget weight' },
      { value: '92%', label: 'Auto-resolution' },
      { value: '20+', label: 'Languages' },
      { value: '1.1s', label: 'First reply' },
    ],
    previewData: {
      kind: 'chat',
      title: 'Live fan session - Riverside Stand',
      lines: [
        { role: 'fan', text: "Is there still availability for Saturday's fixture?" },
        {
          role: 'bot',
          text: 'Yes - 1,240 seats across the Riverside and Family Stand. Want me to hold two?',
        },
        { role: 'fan', text: 'Two together under £60, please.' },
        {
          role: 'bot',
          text: 'Done. Family Stand Block F, £28 each, held for 10 minutes. Shall I open checkout?',
        },
      ],
      meta: [
        { value: '2m 14s', label: 'Session' },
        { value: 'Hospitality shown', label: 'Upsell' },
        { value: 'English', label: 'Language' },
      ],
    },
  },
  {
    id: 'video-vision',
    title: 'Zero-Hardware Video & Tactical AI',
    shortTitle: 'Video & Tactical AI',
    badge: 'Zero-Hardware Vision',
    tagline: 'Broadcast-grade tactical AI from the feed you already broadcast.',
    description:
      'Point Invoke at an existing broadcast, OTT or smartphone feed. We detect passes, presses, duels, shots and shape changes, then deliver tagged clips, xG deltas and tactical timelines - no cameras, no wearables, no stadium cabling.',
    zeroHardwareNote:
      'Consumes your existing HLS/RTMP feed or uploaded phone footage; installs zero cameras and zero sensors.',
    inputs: [
      'Broadcast or OTT feed (HLS/RTMP)',
      'Smartphone match uploads',
      'Match clock and lineup data',
      'Event and competition metadata',
      'Analyst tag templates',
    ],
    outputs: [
      'Timestamped event timeline',
      'Auto-cut tactical clips',
      'xG and momentum deltas',
      'Formation and pressing maps',
      'Opposition brief exports',
    ],
    metrics: [
      { value: '0', label: 'Cameras added' },
      { value: '94%', label: 'Event recall' },
      { value: '12x', label: 'Tagging speed' },
      { value: '3', label: 'Feeds per match' },
    ],
    previewData: {
      kind: 'timeline',
      title: 'Auto-tagged event timeline - Feed 1',
      duration: '90:00',
      events: [
        { minute: "12'", type: 'Press trigger', label: 'High press won in final third', xgDelta: '+0.08' },
        { minute: "27'", type: 'Shot', label: 'Cutback from right half-space', xgDelta: '+0.14' },
        { minute: "41'", type: 'Turnover', label: 'Rest-defence gap exposed', xgDelta: '-0.06' },
        { minute: "58'", type: 'Substitution', label: 'Shape shifts to 3-2-5', xgDelta: '+0.11' },
        { minute: "74'", type: 'Goal', label: 'Second-phase corner routine', xgDelta: '+0.31' },
      ],
      meta: [
        { value: '90:00', label: 'Duration' },
        { value: '1,240', label: 'Events tagged' },
        { value: '38', label: 'Clips cut' },
        { value: '0', label: 'Hardware' },
      ],
    },
  },
  {
    id: 'sponsor-valuation',
    title: 'Sponsor Exposure & EMV AI',
    shortTitle: 'Sponsor & EMV AI',
    badge: 'Commercial Intelligence',
    tagline: 'Every logo, every second, priced with evidence.',
    description:
      'Invoke reads broadcast logs, stream overlays, jersey placements and social cut-downs to calculate sponsor exposure seconds, share of voice and estimated media value. Agencies get renewal-ready evidence; rights holders get a live commercial dashboard.',
    zeroHardwareNote:
      'Works from broadcast logs, stream metadata and existing media files - no tracking hardware in venues or on kits.',
    inputs: [
      'Broadcast and OTT logs',
      'Jersey, LED and overlay placements',
      'Social and short-form cut-downs',
      'Sponsorship contract terms',
      'Campaign spend and objectives',
    ],
    outputs: [
      'EMV per brand and asset',
      'Exposure seconds and share of voice',
      'Channel-level ROI',
      'Contract clause evidence',
      'Renewal and pitch-deck exports',
    ],
    metrics: [
      { value: '±4%', label: 'EMV variance' },
      { value: '100%', label: 'Broadcast coverage' },
      { value: '6x', label: 'Reporting speed' },
      { value: '1', label: 'Dashboard' },
    ],
    previewData: {
      kind: 'bars',
      title: 'NordVolt - Q3 share of exposure',
      unit: '% share of voice',
      series: [
        { label: 'Shirt front', value: 42, display: '42%' },
        { label: 'LED perimeter', value: 24, display: '24%' },
        { label: 'Stream overlay', value: 18, display: '18%' },
        { label: 'Social cut-downs', value: 11, display: '11%' },
        { label: 'Press backdrop', value: 5, display: '5%' },
      ],
      meta: [
        { value: 'NordVolt', label: 'Brand' },
        { value: '£4.8m', label: 'Estimated EMV' },
        { value: '18,420s', label: 'Exposure' },
        { value: 'Broadcast', label: 'Top channel' },
      ],
    },
  },
  {
    id: 'content-studio',
    title: 'Multilingual Match Content Studio',
    shortTitle: 'Content Studio',
    badge: 'Content Engine',
    tagline: 'Twenty languages of matchday content in ninety seconds.',
    description:
      'Turn final-whistle events into on-brand recaps, social captions, newsletters, clip copy and SEO articles in 20+ languages. The studio follows your tone guide, credits partners correctly, and publishes to your CMS or queues posts for approval.',
    zeroHardwareNote:
      'Runs entirely on your match data and existing media library - no studio hardware, edit suites or extra cameras.',
    inputs: [
      'Match events and lineups',
      'Commentary and report feeds',
      'Club tone and style guide',
      'Player and sponsor data',
      'CMS and social destinations',
    ],
    outputs: [
      'Multilingual match recaps',
      'Social captions and thread copy',
      'Matchday newsletters',
      'Clip headlines and SEO articles',
      'Sponsor-safe approval queues',
    ],
    metrics: [
      { value: '20+', label: 'Languages' },
      { value: '90s', label: 'Recap turnaround' },
      { value: '8', label: 'Formats / match' },
      { value: '0', label: 'Extra headcount' },
    ],
    previewData: {
      kind: 'languages',
      title: 'Same recap, localised for every fanbase',
      languages: [
        { language: 'English', code: 'EN', reach: 'Global', coverage: 'Live' },
        { language: 'Spanish', code: 'ES', reach: '412M fans', coverage: 'Live' },
        { language: 'Portuguese', code: 'PT', reach: '268M fans', coverage: 'Live' },
        { language: 'French', code: 'FR', reach: '310M fans', coverage: 'Live' },
        { language: 'German', code: 'DE', reach: '134M fans', coverage: 'Live' },
        { language: 'Japanese', code: 'JA', reach: '125M fans', coverage: 'Queued' },
      ],
      meta: [
        { value: '1,120', label: 'Words drafted' },
        { value: '8', label: 'Formats' },
        { value: '2 clicks', label: 'Approval' },
        { value: '98%', label: 'Tone match' },
      ],
    },
  },
  {
    id: 'scouting-intel',
    title: 'Scouting & Recruitment Intelligence',
    shortTitle: 'Scouting Intel',
    badge: 'Recruitment AI',
    tagline: 'Shortlists from footage you already have, not a new camera budget.',
    description:
      'Invoke indexes broadcast and smartphone footage into searchable player profiles. Query by role, foot, age, league and trait, then get ranked shortlists, fit scores and clip-backed evidence your scouts can defend in a recruitment meeting.',
    zeroHardwareNote:
      'Uses existing broadcast, academy and phone footage - no GPS vests, tracking pods or hardware trials.',
    inputs: [
      'Broadcast and academy footage',
      'Event and competition data',
      'Contract and availability status',
      'Academy and scouting database',
      'Role and trait templates',
    ],
    outputs: [
      'Ranked recruitment shortlists',
      'Fit scores by role',
      'Clip-backed trait evidence',
      'Opposition tactical dossiers',
      'Scout-ready PDF memos',
    ],
    metrics: [
      { value: '40k+', label: 'Players indexed' },
      { value: '11', label: 'Traits / profile' },
      { value: '72h', label: 'Shortlist time' },
      { value: '0', label: 'Hardware' },
    ],
    previewData: {
      kind: 'shortlist',
      title: 'Recruitment shortlist - left-footed CBs under 23',
      candidates: [
        { name: 'L. Marchetti', league: 'Serie B', fitScore: '94', trait: 'Progressive carries' },
        { name: 'K. Osei', league: 'Eredivisie', fitScore: '91', trait: 'Aerial duels' },
        { name: 'T. Haldane', league: 'Championship', fitScore: '88', trait: 'Line-breaking passes' },
      ],
      meta: [
        { value: 'Left CB', label: 'Role query' },
        { value: 'U23', label: 'Age cap' },
        { value: '2,840', label: 'Pool scanned' },
        { value: '12', label: 'Shortlisted' },
      ],
    },
  },
  {
    id: 'ticketing-retention',
    title: 'Dynamic Ticketing & Retention AI',
    shortTitle: 'Ticketing & Retention',
    badge: 'Revenue AI',
    tagline: 'Fill seats, cut no-shows, keep the fans you already won.',
    description:
      'Invoke models demand, weather, transit, fixture congestion and purchase history to recommend price bands, hospitality bundles and win-back journeys. Every recommendation is explainable, capped by your pricing policy, and measured against a holdout group.',
    zeroHardwareNote:
      'Connects to your existing ticketing and CRM APIs - no scanners, turnstiles or venue hardware required.',
    inputs: [
      'Ticketing purchase history',
      'CRM and loyalty records',
      'Fixture demand and weather',
      'Transit and competitor events',
      'Pricing policy and guardrails',
    ],
    outputs: [
      'Dynamic price-band recommendations',
      'Churn-risk and win-back lists',
      'Hospitality upsell audiences',
      'Attendance and no-show forecasts',
      'Holdout-tested ROI reports',
    ],
    metrics: [
      { value: '+18%', label: 'Conversion lift' },
      { value: '-23%', label: 'No-show reduction' },
      { value: '91%', label: 'Forecast accuracy' },
      { value: 'Real-time', label: 'Refresh' },
    ],
    previewData: {
      kind: 'sparkline',
      title: 'Derby demand curve - next 14 days',
      points: [
        { label: 'T-14d', value: 22 },
        { label: 'T-10d', value: 42 },
        { label: 'T-7d', value: 58 },
        { label: 'T-3d', value: 74 },
        { label: 'T-1d', value: 88 },
        { label: 'Matchday', value: 96 },
      ],
      meta: [
        { value: 'Derby', label: 'Fixture' },
        { value: '96%', label: 'Forecast' },
        { value: '+18%', label: 'Uplift' },
        { value: '-23%', label: 'No-shows' },
      ],
    },
  },
];

/* -------------------------------------------------------------------------- */
/* Client tiers                                                                */
/* -------------------------------------------------------------------------- */

export type ClientTierId = 'grassroots' | 'agency' | 'premier-league';

export type DeliverableCategory = 'AI Chatbots' | 'AI as a Service' | 'IT as a Service';

export interface TierDeliverable {
  category: DeliverableCategory;
  detail: string;
}

export interface ClientTier {
  id: ClientTierId;
  label: string;
  audience: string;
  headline: string;
  summary: string;
  launchTime: string;
  startingPrice: string;
  sla: string;
  deliverables: TierDeliverable[];
  architectureStack: string[];
  highlightMetric: KpiStat;
}

export const CLIENT_TIERS: ClientTier[] = [
  {
    id: 'grassroots',
    label: 'Grassroots & Academy',
    audience: 'Community clubs, youth academies and regional leagues',
    headline: 'Enterprise-grade AI on a volunteer budget.',
    summary:
      'A done-for-you chatbot, registration automation and managed cloud IT that fits the way volunteer-run clubs actually work. Launch in days, pay monthly, cancel anytime - no hardware, no consultants, no six-month procurement.',
    launchTime: '5-10 business days',
    startingPrice: '£249/mo',
    sla: '99.9% uptime | business-hours command desk',
    deliverables: [
      {
        category: 'AI Chatbots',
        detail: 'Registration, parent FAQ and fixture chatbot on your existing club site',
      },
      {
        category: 'AI as a Service',
        detail: 'Zero-hardware smartphone match tagging and auto match recaps',
      },
      {
        category: 'IT as a Service',
        detail: 'Managed hosting, backups and matchday cloud health checks',
      },
    ],
    architectureStack: [
      'Existing club website (WordPress, Squarespace, Wix)',
      'Cloudflare edge and WAF',
      'Stripe / GoCardless payments',
      'League registration forms',
      'Google Workspace or Microsoft 365',
    ],
    highlightMetric: { value: '-72%', label: 'Admin hours saved per month' },
  },
  {
    id: 'agency',
    label: 'Agencies & Rights Holders',
    audience: 'Sponsorship agencies, media groups and rights holders',
    headline: 'Prove sponsorship value in every broadcast minute.',
    summary:
      'A commercial intelligence layer that turns broadcast logs, social cut-downs and contract terms into defensible EMV, share-of-voice and ROI reporting. Built for pitch decks, renewals and the awkward conversation about what a logo is actually worth.',
    launchTime: '2-4 weeks',
    startingPrice: '£1,450/mo',
    sla: '99.95% uptime | extended-hours command desk',
    deliverables: [
      {
        category: 'AI Chatbots',
        detail: 'Brand-safe commercial assistant for client portals and event microsites',
      },
      {
        category: 'AI as a Service',
        detail: 'Broadcast EMV, share-of-voice and campaign ROI intelligence',
      },
      {
        category: 'IT as a Service',
        detail: 'SSO, zero-trust access and API integration for agency stacks',
      },
    ],
    architectureStack: [
      'Broadcast and OTT feeds (HLS/RTMP)',
      'Sponsorship CRM and contract repository',
      'Looker / Power BI',
      'Salesforce or HubSpot',
      'SAML / OIDC single sign-on',
    ],
    highlightMetric: { value: '±4%', label: 'EMV valuation variance' },
  },
  {
    id: 'premier-league',
    label: 'Premier Leagues & Federations',
    audience: 'Top-tier clubs, leagues and national federations',
    headline: 'Matchday-grade AI and IT with zero hardware lock-in.',
    summary:
      'A matchday-grade platform for the moments that cannot fail: ticket drops, global broadcasts and 60,000 fans hitting your site at once. We plug into your existing ticketing, CRM and broadcast stack, then own the uptime, security and AI delivery behind it.',
    launchTime: '4-6 weeks',
    startingPrice: 'From £6,900/mo',
    sla: '99.99% uptime | 24/7 matchday command desk',
    deliverables: [
      {
        category: 'AI Chatbots',
        detail: 'Global fan concierge in 20+ languages with hospitality conversion',
      },
      {
        category: 'AI as a Service',
        detail: 'Tactical video, sponsor valuation, content and scouting modules',
      },
      {
        category: 'IT as a Service',
        detail: 'Surge shielding, zero-trust SSO and 24/7 matchday command desk',
      },
    ],
    architectureStack: [
      'Existing ticketing (Ticketmaster, SeatGeek)',
      'Salesforce / Microsoft Dynamics CRM',
      'Broadcast and venue feeds',
      'Zero-trust SSO and WAF',
      'Multi-region cloud edge',
    ],
    highlightMetric: { value: '99.99%', label: 'Matchday uptime delivered' },
  },
];

/* -------------------------------------------------------------------------- */
/* Case studies                                                                */
/* -------------------------------------------------------------------------- */

export type CaseStudyCategory = 'Chatbots' | 'AIaaS' | 'ITaaS';

export interface CaseStudy {
  id: string;
  title: string;
  clientArchetype: string;
  tier: string;
  category: CaseStudyCategory;
  challenge: string;
  solution: string;
  stack: string[];
  kpis: KpiStat[];
  quote: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'matchday-concierge-surge',
    title: 'Matchday Concierge Meets a 61k req/s Ticket Drop',
    clientArchetype: 'Tier-1 European Football Club',
    tier: 'Premier Leagues & Federations',
    category: 'Chatbots',
    challenge:
      'A 58,000-seat club ran ticketing, hospitality and fixture FAQs through a four-person supporter-services team. Ticket drops produced 40-minute queues, 31% cart abandonment and a website that buckled under 61,000 requests per second.',
    solution:
      'Invoke deployed a 20-language fan concierge on the existing club site, wired to live ticket inventory and CRM. The same engagement added ITaaS surge shielding, queue-based checkout and a 24/7 matchday command desk. Chat deflection absorbed routine questions before they hit the queue.',
    stack: [
      'Existing club CMS',
      'Ticketing inventory API',
      'Salesforce CRM',
      'Cloudflare edge + queue',
      'Invoke chat widget (<18KB)',
    ],
    kpis: [
      { value: '92%', label: 'Routine queries deflected' },
      { value: '+27%', label: 'Hospitality conversions' },
      { value: '0', label: 'Dropped requests at peak' },
      { value: '99.99%', label: 'Matchday uptime' },
    ],
    quote:
      '"We added a global front office without adding headcount - and the site stayed up when it mattered." - Head of Digital, Tier-1 European Football Club',
  },
  {
    id: 'sponsor-emv-rights-agency',
    title: 'Pricing Every Logo Across 1,400 Broadcast Hours',
    clientArchetype: 'Global Football & Motorsport Rights Agency',
    tier: 'Agencies & Rights Holders',
    category: 'AIaaS',
    challenge:
      'The agency managed 34 sponsor brands across football and motorsport but valued exposure with spreadsheets and manual clip reviews. Renewal decks took three weeks, methodology varied by account, and clients challenged the numbers.',
    solution:
      'Invoke ingested broadcast logs, stream overlays and social cut-downs into a single EMV engine. The commercial AI now reports exposure seconds, share of voice and channel ROI per brand, and retrieves contract clauses to justify every valuation. Pitch decks export directly from the dashboard.',
    stack: [
      'Broadcast and OTT logs',
      'Contract repository',
      'Sponsorship CRM',
      'Invoke EMV engine',
      'Looker dashboard',
    ],
    kpis: [
      { value: '6x', label: 'Faster renewal reporting' },
      { value: '±4%', label: 'Valuation variance' },
      { value: '34', label: 'Brands monitored live' },
      { value: '100%', label: 'Broadcast coverage' },
    ],
    quote:
      '"The conversation moved from \'we think\' to \'here is the evidence\' in a single renewal cycle." - Commercial Director, Global Rights Agency',
  },
  {
    id: 'academy-zero-hardware-video',
    title: 'Zero-Hardware Tactical Video Across Three Continents',
    clientArchetype: 'Multi-Club Academy Network',
    tier: 'Grassroots & Academy',
    category: 'AIaaS',
    challenge:
      'An academy network spanning 14 clubs had broadcast footage for first teams but only smartphones for U16-U21 squads. Camera and wearable quotes exceeded £400k, and coaches still tagged clips by hand late into the night.',
    solution:
      "Invoke's vision module consumed existing broadcast feeds and phone uploads, then auto-tagged presses, duels, shots and shape changes. Coaches received clip reels and opposition briefs within minutes of full time, with no hardware installed at any academy site.",
    stack: [
      'Existing broadcast feeds',
      'Smartphone match uploads',
      'Academy player database',
      'Invoke vision API',
      'Coach mobile web app',
    ],
    kpis: [
      { value: '0', label: 'Cameras or wearables bought' },
      { value: '12x', label: 'Faster clip tagging' },
      { value: '14', label: 'Academies onboarded' },
      { value: '94%', label: 'Event recall' },
    ],
    quote:
      '"We finally have one tactical language from the U16s to the first team - without a hardware budget." - Academy Technical Director, Multi-Club Network',
  },
  {
    id: 'grassroots-registration-cloud',
    title: 'Registration Weekend Without the Spreadsheet Chaos',
    clientArchetype: 'Regional Multi-Sport Grassroots League',
    tier: 'Grassroots & Academy',
    category: 'ITaaS',
    challenge:
      'A 62-club regional league handled 9,000 youth registrations through PDFs, spreadsheets and volunteer inboxes. Every season opened with duplicate payments, missing consent forms and a website that fell over on registration weekend.',
    solution:
      "Invoke launched a registration chatbot on the league site, connected to Stripe and the league's form stack, plus managed cloud IT with pre-season surge scaling. Volunteers get automated fixture and pitch reminders; parents get instant answers in their own language; the league gets a clean registration dashboard.",
    stack: [
      'League website (WordPress)',
      'Stripe payments',
      'League registration forms',
      'Cloudflare edge',
      'Invoke managed cloud IT',
    ],
    kpis: [
      { value: '-72%', label: 'Volunteer admin hours' },
      { value: '9,000', label: 'Registrations processed' },
      { value: '99.9%', label: 'Registration-week uptime' },
      { value: '3', label: 'Languages at launch' },
    ],
    quote:
      '"Registration weekend used to be our worst week. Now it is mostly quiet." - League Operations Lead, Regional Grassroots League',
  },
];

/* -------------------------------------------------------------------------- */
/* Sustainability                                                              */
/* -------------------------------------------------------------------------- */

export interface SustainabilityMetric {
  label: string;
  traditional: string;
  invoke: string;
  improvement: string;
  note: string;
}

export interface SustainabilityComparison {
  headline: string;
  subheadline: string;
  metrics: SustainabilityMetric[];
  footnote: string;
}

export const SUSTAINABILITY_COMPARISON: SustainabilityComparison = {
  headline: 'Same outcomes. A fraction of the footprint.',
  subheadline:
    'Zero-hardware architecture is not just faster to deploy - it is dramatically lighter to run. These are representative benchmarks from Invoke deployments versus traditional hardware-plus-heavy-agency builds.',
  metrics: [
    {
      label: 'Bundle JS weight',
      traditional: '1.8 MB',
      invoke: '112 KB',
      improvement: '-94%',
      note: 'Chat widget plus page payload',
    },
    {
      label: 'Frame budget on 4-core / 4GB devices',
      traditional: '38 ms per frame',
      invoke: '6 ms per frame',
      improvement: '6.3x headroom',
      note: 'Measured on low-end Android and shared school laptops',
    },
    {
      label: 'Hardware e-waste avoided',
      traditional: '14 devices per venue',
      invoke: '0 devices',
      improvement: '100% avoided',
      note: 'Cameras, sensors, encoders and kiosks not purchased',
    },
    {
      label: 'Cloud AI efficiency',
      traditional: '3.2 kWh / 1k requests',
      invoke: '1.0 kWh / 1k requests',
      improvement: '-68%',
      note: 'Right-sized models and regional edge routing',
    },
    {
      label: 'Time to first insight',
      traditional: '6-9 months',
      invoke: '5-10 days',
      improvement: '18x faster',
      note: 'Procurement, install and calibration removed',
    },
  ],
  footnote:
    'Illustrative benchmarks modelled on Invoke Tech deployments and published sports-technology sustainability research. Actual results vary by traffic, feed quality and integration scope.',
};

/* -------------------------------------------------------------------------- */
/* Principles & FAQ                                                            */
/* -------------------------------------------------------------------------- */

export interface CompanyPrinciple {
  id: string;
  title: string;
  description: string;
}

export const COMPANY_PRINCIPLES: CompanyPrinciple[] = [
  {
    id: 'zero-hardware',
    title: 'Zero hardware lock-in',
    description:
      'No cameras, wearables, beacons or venue retrofits. If you already have a website, a video feed or an API, you have everything Invoke needs.',
  },
  {
    id: 'software-only',
    title: 'Software-only by design',
    description:
      'Every module ships as a lightweight API or script. Upgrade, swap or remove a capability without ripping out infrastructure.',
  },
  {
    id: 'every-tier',
    title: 'Built for every tier',
    description:
      'The same platform serves a volunteer-run U11 club and a 60,000-seat stadium, with pricing and SLAs that match the stakes.',
  },
  {
    id: 'data-governance',
    title: 'Data governance first',
    description:
      'GDPR-aligned processing, regional data residency, role-based access and full audit trails. Your fan and commercial data stays yours.',
  },
  {
    id: 'green-compute',
    title: 'Lower-carbon compute',
    description:
      'Right-sized models, edge caching and regional routing cut energy per request by up to 68% versus heavy agency stacks.',
  },
  {
    id: 'human-in-loop',
    title: 'Human in the loop',
    description:
      'AI drafts, humans decide. Approval queues, confidence thresholds and escalation paths keep your brand and your people in control.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do we need to install any hardware?',
    answer:
      'No. Invoke is software-only. We connect to the website, video feeds, ticketing, CRM and cloud services you already run. There are no cameras, wearables, beacons or venue retrofits - and nothing to remove if you leave.',
  },
  {
    question: 'How do you handle GDPR and sports data?',
    answer:
      'We process data under a GDPR-aligned DPA with regional residency options (UK/EU/US), role-based access, encryption in transit and at rest, configurable retention, and full audit logs. Fan, player and commercial data remain yours; we do not resell it or train shared models on it.',
  },
  {
    question: 'What does it cost across tiers?',
    answer:
      'Grassroots plans start at £249/mo, agency and rights-holder deployments at £1,450/mo, and premier league or federation programmes from £6,900/mo. Every plan is monthly, scoped to your traffic and modules, with no hardware line item.',
  },
  {
    question: 'How long does integration take?',
    answer:
      'Grassroots chatbots typically go live in 5-10 business days. Agency commercial intelligence takes 2-4 weeks. Premier league and federation programmes, including surge shielding and SSO, take 4-6 weeks. Timelines assume API access to your existing ticketing, CRM and CMS.',
  },
  {
    question: 'Which languages are supported?',
    answer:
      "20+ languages out of the box, including English, Spanish, Portuguese, French, German, Italian, Arabic, Japanese, Korean and Mandarin. Language is auto-detected from the fan's message and can be pinned per region or campaign.",
  },
  {
    question: 'Can we keep our current website and vendors?',
    answer:
      'Yes. Invoke sits alongside your existing CMS, ticketing provider, CRM and broadcast stack. We integrate through APIs and script tags rather than replacing your systems, so your team keeps the tools it already knows.',
  },
  {
    question: 'Our academy only has smartphone footage - can you still help?',
    answer:
      'Yes. The vision module accepts phone uploads alongside broadcast and OTT feeds. Quality thresholds are applied automatically, and coaches get tagged clips and tactical timelines without buying a single camera.',
  },
];
