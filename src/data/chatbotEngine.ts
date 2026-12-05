/**
 * Invoke Live AI Console - a deterministic, zero-network chat engine.
 *
 * Four personas share one keyword router. Every starter prompt, common
 * cross-cutting question (pricing, hardware, integration, security) and
 * fallback returns a structured card plus clickable follow-ups so the demo
 * always feels alive without calling a model or the network.
 */

/* -------------------------------------------------------------------------- */
/* Public types                                                                */
/* -------------------------------------------------------------------------- */

export type PersonaId = 'fan-chatbot' | 'agency-ai' | 'scouting-vision' | 'grassroots-club';

export type RichChatCard =
  | {
      type: 'tickets';
      title: string;
      fixture: string;
      availability: string;
      priceRange: string;
      sections: { name: string; status: string; price: string }[];
    }
  | {
      type: 'sponsor-roi';
      title: string;
      brand: string;
      emv: string;
      exposureSec: string;
      shareOfVoice: string;
      topChannel: string;
    }
  | {
      type: 'video-analysis';
      title: string;
      sourceFeed: string;
      hardwareRequired: string;
      eventsTagged: number;
      clips: { minute: string; event: string; xgDelta: string }[];
    }
  | {
      type: 'scouting';
      title: string;
      roleQuery: string;
      poolScanned: string;
      candidates: { name: string; league: string; fitScore: string; trait: string }[];
    }
  | {
      type: 'it-status';
      title: string;
      uptime: string;
      edgeLatency: string;
      activeUsers: string;
      regions: { name: string; load: string; status: 'Optimal' | 'Scaled' }[];
    }
  | {
      type: 'registration';
      title: string;
      program: string;
      spotsLeft: number;
      fee: string;
      requirements: string[];
    };

export interface ChatReply {
  text: string;
  latencyMs: number;
  intentTag: string;
  card?: RichChatCard;
  followUps: string[];
}

export interface PersonaConfig {
  id: PersonaId;
  label: string;
  shortLabel: string;
  badge: string;
  welcomeMessage: string;
  placeholder: string;
  starterPrompts: string[];
}

/* -------------------------------------------------------------------------- */
/* Internal helpers                                                            */
/* -------------------------------------------------------------------------- */

type TicketsCard = Extract<RichChatCard, { type: 'tickets' }>;
type SponsorRoiCard = Extract<RichChatCard, { type: 'sponsor-roi' }>;
type VideoAnalysisCard = Extract<RichChatCard, { type: 'video-analysis' }>;
type ScoutingCard = Extract<RichChatCard, { type: 'scouting' }>;
type ItStatusCard = Extract<RichChatCard, { type: 'it-status' }>;
type RegistrationCard = Extract<RichChatCard, { type: 'registration' }>;

interface IntentResult {
  text: string;
  intentTag: string;
  card?: RichChatCard;
  followUps: string[];
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasAny(text: string, terms: readonly string[]): boolean {
  return terms.some((term) => {
    if (term.includes(' ')) {
      return text.includes(term);
    }
    return new RegExp(`\\b${escapeRegExp(term)}\\b`).test(text);
  });
}

function hashMessage(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function latencyFor(message: string, base: number): number {
  return base + (hashMessage(message) % 220);
}

/* -------------------------------------------------------------------------- */
/* Cards                                                                       */
/* -------------------------------------------------------------------------- */

const TICKETS_CARD: TicketsCard = {
  type: 'tickets',
  title: 'Saturday 14:00 - Riverside Stadium',
  fixture: 'Northbridge FC vs Vale Athletic',
  availability: '1,240 seats available',
  priceRange: '£18 - £64',
  sections: [
    { name: 'Family Stand', status: 'Good availability', price: '£28' },
    { name: 'Riverside', status: 'Limited', price: '£46' },
    { name: 'Hospitality Suite', status: '12 packages', price: '£145' },
  ],
};

const HOSPITALITY_CARD: TicketsCard = {
  type: 'tickets',
  title: 'Hospitality - Saturday 14:00',
  fixture: 'Northbridge FC vs Vale Athletic',
  availability: '12 packages remaining',
  priceRange: '£145 - £290 per person',
  sections: [
    { name: 'Riverside Suite', status: '6 tables', price: '£145' },
    { name: "Chairman's Club", status: '4 seats', price: '£220' },
    { name: 'Family Box', status: '2 boxes', price: '£290' },
  ],
};

const SPONSOR_CARD: SponsorRoiCard = {
  type: 'sponsor-roi',
  title: 'NordVolt - Q3 Broadcast Exposure',
  brand: 'NordVolt',
  emv: '£4.8m',
  exposureSec: '18,420s',
  shareOfVoice: '42%',
  topChannel: 'Broadcast + stream overlay',
};

const VIDEO_CARD: VideoAnalysisCard = {
  type: 'video-analysis',
  title: 'Matchday Event Timeline - Existing Broadcast Feed',
  sourceFeed: 'HLS broadcast feed (no new camera)',
  hardwareRequired: '0 cameras / 0 wearables',
  eventsTagged: 1240,
  clips: [
    { minute: "12'", event: 'High press won in final third', xgDelta: '+0.08' },
    { minute: "27'", event: 'Cutback shot from right half-space', xgDelta: '+0.14' },
    { minute: "58'", event: 'Shape shift to 3-2-5 after substitution', xgDelta: '+0.11' },
    { minute: "74'", event: 'Second-phase corner goal', xgDelta: '+0.31' },
  ],
};

const SCOUTING_CARD: ScoutingCard = {
  type: 'scouting',
  title: 'Recruitment Shortlist - Left-Footed CBs U23',
  roleQuery: 'Left-footed centre-back, under 23',
  poolScanned: '2,840 players',
  candidates: [
    { name: 'L. Marchetti', league: 'Serie B', fitScore: '94', trait: 'Progressive carries' },
    { name: 'K. Osei', league: 'Eredivisie', fitScore: '91', trait: 'Aerial duels' },
    { name: 'T. Haldane', league: 'Championship', fitScore: '88', trait: 'Line-breaking passes' },
  ],
};

const IT_STATUS_CARD: ItStatusCard = {
  type: 'it-status',
  title: 'Matchday Cloud Health - Live',
  uptime: '99.99% (30-day)',
  edgeLatency: '38 ms p95',
  activeUsers: '3,240 concurrent',
  regions: [
    { name: 'UK South (London)', load: '62%', status: 'Optimal' },
    { name: 'UK North (Manchester)', load: '78%', status: 'Scaled' },
    { name: 'EU West (Dublin)', load: '41%', status: 'Optimal' },
  ],
};

const REGISTRATION_CARD: RegistrationCard = {
  type: 'registration',
  title: 'U11 Development Programme - Autumn Intake',
  program: 'U11 Development Programme',
  spotsLeft: 7,
  fee: '£120 per season',
  requirements: [
    'Proof of age (birth certificate or passport)',
    'Parent/guardian consent form',
    'FA safeguarding acknowledgement',
    'Payment via Stripe or GoCardless',
  ],
};

const RECAP_CARD: VideoAnalysisCard = {
  type: 'video-analysis',
  title: 'Auto-Recap - Last Weekend',
  sourceFeed: 'Smartphone uploads + club photo library',
  hardwareRequired: '0 cameras / 0 editing suites',
  eventsTagged: 312,
  clips: [
    { minute: "U14 78'", event: 'Winning header from the far post', xgDelta: '+0.22' },
    { minute: "U11 FT", event: 'Six-goal thriller ends level', xgDelta: '+0.04' },
    { minute: "U16 FT", event: 'Clean sheet away from home', xgDelta: '+0.09' },
  ],
};

/* -------------------------------------------------------------------------- */
/* Follow-up sets                                                              */
/* -------------------------------------------------------------------------- */

const FAN_TICKET_FOLLOW_UPS = [
  'Find two seats together',
  'Show hospitality packages',
  'How do I get to the stadium?',
];

const FAN_HOSPITALITY_FOLLOW_UPS = [
  'Compare hospitality suites',
  'Reserve a table for four',
  "What's included in the £145 package?",
];

const FAN_TRANSIT_FOLLOW_UPS = [
  'Parking options near the stadium',
  'Accessible entrance and drop-off',
  'What time should I arrive?',
];

const FAN_SUPPORT_FOLLOW_UPS = [
  'Start a refund request',
  'Exchange my ticket',
  'Talk to a human',
];

const AGENCY_EMV_FOLLOW_UPS = [
  'Break down EMV by fixture',
  'Compare share of voice by brand',
  'Export the renewal evidence pack',
];

const AGENCY_CONTRACT_FOLLOW_UPS = [
  'Show the exposure floor clause',
  'Build a renewal timeline',
  'Flag any termination rights',
];

const AGENCY_ROI_FOLLOW_UPS = [
  'Model next campaign budget split',
  'Show brand-level ROI',
  'Which fixture over-performed?',
];

const AGENCY_STATS_FOLLOW_UPS = [
  'Build a branded stats slide',
  'Export the evidence pack',
  'Add a competitor benchmark',
];

const SCOUTING_VIDEO_FOLLOW_UPS = [
  'Show the pressing clips',
  'Export the opposition brief',
  'Compare first-half shape',
];

const SCOUTING_SHORTLIST_FOLLOW_UPS = [
  'Weight for recovery pace',
  'Build a scout-ready PDF',
  'Add contract availability',
];

const SCOUTING_OPPOSITION_FOLLOW_UPS = [
  'Build a pressing plan',
  'Show the rest-defence clips',
  'Summarise set-piece routines',
];

const GRASSROOTS_REGISTRATION_FOLLOW_UPS = [
  'Reserve a U11 spot',
  'What safeguarding checks are needed?',
  'Can I pay in instalments?',
];

const GRASSROOTS_ALERTS_FOLLOW_UPS = [
  'Add a car-share prompt',
  'Escalate unconfirmed volunteers',
  "Show this weekend's fixture list",
];

const GRASSROOTS_HEALTH_FOLLOW_UPS = [
  'Run a ticket-drop load test',
  'Check backup and TLS status',
  'Show the incident history',
];

const GRASSROOTS_RECAP_FOLLOW_UPS = [
  'Publish to the club website',
  'Shorten for social',
  'Add photo captions',
];

const HARDWARE_FOLLOW_UPS = [
  'How does integration work?',
  'How long is setup?',
  'Is our data secure?',
];

const INTEGRATION_FOLLOW_UPS = [
  'Do we need new hardware?',
  'How fast can we go live?',
  'Which APIs do you support?',
];

const LANGUAGE_FOLLOW_UPS = [
  'Show all supported languages',
  'Can we pin a language by region?',
  'How does auto-detection work?',
];

const SECURITY_FOLLOW_UPS = [
  'Where is data stored?',
  'Show the GDPR checklist',
  'How do audit logs work?',
];

const UPTIME_FOLLOW_UPS = [
  'Run a load test',
  'Show the SLA by tier',
  'What happens during a ticket drop?',
];

const PRICING_FOLLOW_UPS = [
  "What's included at my tier?",
  'Do you charge for hardware?',
  'How long is setup?',
];

/* -------------------------------------------------------------------------- */
/* Keyword sets                                                                */
/* -------------------------------------------------------------------------- */

const FAN_REFUND_TERMS = [
  'refund',
  'refunds',
  'exchange',
  'ticket office',
  'human',
  'agent',
  'supporter services',
  'support team',
  'customer service',
  'complaint',
  'cancel',
  'cancellation',
  'booking reference',
];

const FAN_HOSPITALITY_TERMS = [
  'hospitality',
  'vip',
  'box',
  'boxes',
  'suite',
  'suites',
  'upgrade',
  'upgrades',
  'premium',
  'dining',
  'reserve',
  'package',
  'packages',
  'table',
];

const FAN_TRANSIT_TERMS = [
  'stadium',
  'parking',
  'park',
  'tram',
  'train',
  'bus',
  'metro',
  'travel',
  'transit',
  'directions',
  'accessible',
  'wheelchair',
  'drop-off',
  'arrive',
  'route',
  'reach',
];

const FAN_TICKET_TERMS = [
  'ticket',
  'tickets',
  'seat',
  'seats',
  'availability',
  'available',
  'sold out',
  'fixture',
  'fixtures',
  'kickoff',
  'kick-off',
  'game',
  'games',
  'saturday',
  'sunday',
  'next match',
];

const AGENCY_CONTRACT_TERMS = [
  'contract',
  'contracts',
  'clause',
  'clauses',
  'termination',
  'terminate',
  'auto-renew',
  'auto renew',
  'renewal clause',
  'renewal timeline',
  'exposure floor',
  'terms',
];

const AGENCY_STATS_TERMS = [
  'pitch deck',
  'pitch-deck',
  'stats',
  'statistics',
  'slide',
  'slides',
  'export',
  'evidence',
  'pack',
  'benchmark',
  'competitor',
  'report',
];

const AGENCY_EMV_TERMS = [
  'emv',
  'exposure',
  'share of voice',
  'valuation',
  'media value',
  'impressions',
  'sponsor',
  'sponsors',
  'sponsorship',
  'logo',
  'logos',
  'broadcast value',
  'fixture',
  'fixtures',
];

const AGENCY_ROI_TERMS = [
  'roi',
  'campaign',
  'campaigns',
  'channel',
  'channels',
  'activation',
  'performance',
  'budget split',
  'attributed',
  'conversion',
];

const SCOUTING_SHORTLIST_TERMS = [
  'shortlist',
  'shortlists',
  'recruit',
  'recruitment',
  'centre-back',
  'centre back',
  'center-back',
  'center back',
  'defender',
  'defenders',
  'left-footed',
  'left footed',
  'under 23',
  'u23',
  'transfer',
  'transfers',
  'player',
  'players',
  'availability',
  'contract',
  'weight',
  'pdf',
];

const SCOUTING_OPPOSITION_TERMS = [
  'opposition',
  'opponent',
  'opponents',
  'build-up',
  'build up',
  'tactical brief',
  'brief',
  'formation',
  'pressing plan',
  'set-piece',
  'set piece',
  'rest-defence',
  'rest defence',
  'shape',
];

const SCOUTING_VIDEO_TERMS = [
  'tag',
  'tags',
  'tagging',
  'pressing',
  'event',
  'events',
  'feed',
  'feeds',
  'clip',
  'clips',
  'broadcast',
  'footage',
  'video',
  'videos',
  'match',
  'matches',
  'compare',
  'timeline',
];

const GRASSROOTS_REGISTRATION_TERMS = [
  'register',
  'registers',
  'registration',
  'registrations',
  'u11',
  'u10',
  'u12',
  'u13',
  'u14',
  'u15',
  'u16',
  'child',
  'children',
  'sign up',
  'programme',
  'programmes',
  'program',
  'programs',
  'join',
  'enrol',
  'season',
  'safeguarding',
  'instalment',
  'instalments',
  'spot',
  'spots',
  'reserve',
];

const GRASSROOTS_ALERTS_TERMS = [
  'volunteer',
  'volunteers',
  'fixture',
  'fixtures',
  'pitch',
  'pitches',
  'reminder',
  'reminders',
  'alert',
  'alerts',
  'schedule',
  'rota',
  'car-share',
  'car share',
  'escalate',
  'this weekend',
];

const GRASSROOTS_HEALTH_TERMS = [
  'health check',
  'cloud',
  'server',
  'servers',
  'website down',
  'infrastructure',
  'it health',
  'load test',
  'backup',
  'backups',
  'incident',
  'incidents',
  'tls',
  'uptime',
  'latency',
];

const GRASSROOTS_RECAP_TERMS = [
  'recap',
  'recaps',
  'last weekend',
  'match report',
  'match reports',
  'write',
  'summary',
  'publish',
  'social',
  'photo',
  'photos',
  'caption',
  'captions',
];

const HARDWARE_TERMS = [
  'hardware',
  'camera',
  'cameras',
  'wearable',
  'wearables',
  'sensor',
  'sensors',
  'beacon',
  'beacons',
  'kiosk',
  'kiosks',
  'retrofit',
  'device',
  'devices',
  'equipment',
  'install',
  'installs',
  'installed',
  'installing',
  'installation',
  'installations',
  'gps vest',
  'tracking pod',
  'tracking pods',
];

const INTEGRATION_TERMS = [
  'integration',
  'integrations',
  'integrate',
  'integrates',
  'integrated',
  'api',
  'apis',
  'crm',
  'cms',
  'sso',
  'single sign',
  'webhook',
  'webhooks',
  'connect',
  'connects',
  'connected',
  'connection',
  'setup',
  'set up',
  'onboarding',
  'go live',
  'plug',
];

const LANGUAGE_TERMS = [
  'language',
  'languages',
  'spanish',
  'espanol',
  'portuguese',
  'french',
  'german',
  'italian',
  'arabic',
  'japanese',
  'korean',
  'mandarin',
  'translation',
  'translate',
  'multilingual',
  'pin',
  'detection',
];

const SECURITY_TERMS = [
  'gdpr',
  'privacy',
  'security',
  'secure',
  'data protection',
  'residency',
  'compliance',
  'soc 2',
  'audit',
  'audits',
  'encryption',
  'dpa',
  'stored',
];

const UPTIME_TERMS = [
  'uptime',
  'sla',
  'slas',
  'downtime',
  'reliability',
  'latency',
  'scale',
  'scales',
  'scaling',
  'surge',
  'surges',
  'crash',
  'crashes',
  'down',
  'load test',
  'ticket drop',
];

const PRICING_TERMS = [
  'price',
  'prices',
  'pricing',
  'cost',
  'costs',
  'budget',
  'budgets',
  'how much',
  'plan',
  'plans',
  'tier',
  'tiers',
  'subscription',
  'quote',
  'included',
  'charge',
  'charges',
];

/* -------------------------------------------------------------------------- */
/* Persona configuration                                                       */
/* -------------------------------------------------------------------------- */

export const CHAT_PERSONAS: PersonaConfig[] = [
  {
    id: 'fan-chatbot',
    label: 'Club Fan Chatbot',
    shortLabel: 'Fan Chatbot',
    badge: 'Matchday Concierge',
    welcomeMessage:
      "Hi - I'm the Invoke fan concierge for Northbridge FC. I can help with tickets, hospitality, travel and matchday questions in 20+ languages. What do you need?",
    placeholder: 'Ask about tickets, hospitality or matchday travel...',
    starterPrompts: [
      "Are tickets still available for Saturday's fixture?",
      "What's the best way to reach the stadium on matchday?",
      'Do you offer hospitality upgrades?',
      'Can you help me in Spanish?',
    ],
  },
  {
    id: 'agency-ai',
    label: 'Agency Commercial AI',
    shortLabel: 'Agency AI',
    badge: 'Commercial Intelligence',
    welcomeMessage:
      "I'm your commercial AI. I can price sponsor exposure, retrieve contract clauses, compare campaign ROI and assemble pitch-deck evidence.",
    placeholder: 'Ask about sponsor EMV, contract clauses or campaign ROI...',
    starterPrompts: [
      'How much EMV did our shirt sponsor earn last month?',
      'Pull the renewal clause from the main sponsorship contract.',
      'Which channel drove the best campaign ROI?',
      'Give me three stats for the pitch deck.',
    ],
  },
  {
    id: 'scouting-vision',
    label: 'Scouting & Video AI',
    shortLabel: 'Scouting AI',
    badge: 'Zero-Hardware Vision',
    welcomeMessage:
      "I'm your scouting and video AI. I tag existing broadcast or phone footage, build recruitment shortlists and produce opposition briefs - no cameras required.",
    placeholder: 'Ask me to tag a feed, build a shortlist or brief the opposition...',
    starterPrompts: [
      'Tag every pressing event from the latest broadcast feed.',
      'Build a shortlist of left-footed centre-backs under 23.',
      "Summarise the opposition's build-up shape.",
      'Do we need to install cameras at the academy?',
    ],
  },
  {
    id: 'grassroots-club',
    label: 'Grassroots Ops & ITaaS',
    shortLabel: 'Grassroots Ops',
    badge: 'Club Operations',
    welcomeMessage:
      "I'm your club ops assistant. I handle registration, volunteer alerts, fixture comms and matchday cloud IT checks.",
    placeholder: 'Ask about registration, volunteers or cloud IT health...',
    starterPrompts: [
      'How do I register my child for the U11 programme?',
      'Send volunteers the fixture and pitch reminder.',
      'Run a matchday cloud IT health check.',
      "Write the recap for last weekend's matches.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Persona fallbacks                                                           */
/* -------------------------------------------------------------------------- */

const PERSONA_FALLBACKS: Record<PersonaId, IntentResult> = {
  'fan-chatbot': {
    text: "I'm your matchday concierge - I can help with tickets, hospitality, travel, accessibility and fixture questions in 20+ languages. Here's what's live for Saturday:",
    intentTag: 'fan.general',
    card: TICKETS_CARD,
    followUps: FAN_TICKET_FOLLOW_UPS,
  },
  'agency-ai': {
    text: "I'm your commercial AI - I can price sponsor exposure, retrieve contract clauses, compare campaign ROI and assemble pitch-deck evidence. Here's the latest brand snapshot:",
    intentTag: 'agency.general',
    card: SPONSOR_CARD,
    followUps: AGENCY_EMV_FOLLOW_UPS,
  },
  'scouting-vision': {
    text: "I'm your scouting and video AI - I can tag existing footage, build recruitment shortlists and produce opposition briefs without a single new camera. Here's the latest tagged match:",
    intentTag: 'scouting.general',
    card: VIDEO_CARD,
    followUps: SCOUTING_VIDEO_FOLLOW_UPS,
  },
  'grassroots-club': {
    text: "I'm your club ops assistant - I can handle registration, volunteer alerts, fixture comms and matchday cloud IT checks. Here's what's open right now:",
    intentTag: 'grassroots.general',
    card: REGISTRATION_CARD,
    followUps: GRASSROOTS_REGISTRATION_FOLLOW_UPS,
  },
};

/* -------------------------------------------------------------------------- */
/* Persona routers                                                             */
/* -------------------------------------------------------------------------- */

function respondToFan(text: string): IntentResult | null {
  if (hasAny(text, FAN_REFUND_TERMS)) {
    return {
      text: 'I can help with refunds, ticket exchanges and account issues. Refunds are available up to 72 hours before kickoff, and exchanges can be made once per fixture subject to availability.\n\nIf you need a human, I can pass this to supporter services with your booking reference.',
      intentTag: 'fan.ticket-office',
      followUps: FAN_SUPPORT_FOLLOW_UPS,
    };
  }

  if (hasAny(text, FAN_HOSPITALITY_TERMS)) {
    return {
      text: 'Hospitality is open for Saturday: 12 packages from £145 per person, including the Riverside Suite, padded seating and a two-course meal. I can reserve a table or send the full menu.\n\nWould you like a suite comparison or a call-back from the hospitality team?',
      intentTag: 'fan.hospitality',
      card: HOSPITALITY_CARD,
      followUps: FAN_HOSPITALITY_FOLLOW_UPS,
    };
  }

  if (hasAny(text, FAN_TRANSIT_TERMS)) {
    return {
      text: 'Matchday travel is straightforward: the stadium is 12 minutes on the tram from Central Station, with extra services from 12:00. Parking in the North Car Park is pre-book only and currently 78% full.\n\nAccessible routes and drop-off points are available - tell me your starting point and I will route you.',
      intentTag: 'fan.transit',
      followUps: FAN_TRANSIT_FOLLOW_UPS,
    };
  }

  if (hasAny(text, FAN_TICKET_TERMS)) {
    return {
      text: "Yes - Saturday's fixture is on sale now. I can see 1,240 seats across the Riverside and Family Stand, with hospitality packages still open.\n\nI can hold a block for 10 minutes while you decide. Want me to find two seats together under £60?",
      intentTag: 'fan.tickets',
      card: TICKETS_CARD,
      followUps: FAN_TICKET_FOLLOW_UPS,
    };
  }

  return null;
}

function respondToAgency(text: string): IntentResult | null {
  if (hasAny(text, AGENCY_CONTRACT_TERMS)) {
    return {
      text: "I pulled the renewal clause from the master sponsorship agreement. It auto-renews for 12 months unless either party gives 90 days' written notice, and the renewal fee steps up by 8% or CPI, whichever is higher.\n\nThere is also an exposure floor: the rights holder must deliver at least 14,000 seconds of broadcast visibility per season. Want the full clause set or a renewal timeline?",
      intentTag: 'agency.contract',
      followUps: AGENCY_CONTRACT_FOLLOW_UPS,
    };
  }

  if (hasAny(text, AGENCY_STATS_TERMS)) {
    return {
      text: 'Three numbers that hold up in a pitch deck:\n- 18,420 seconds of tracked exposure across 1,400 broadcast hours\n- 42% share of voice against the category set\n- 3.8x attributed broadcast ROI with ±4% valuation variance\n\nI can turn these into a branded slide or export the underlying evidence.',
      intentTag: 'agency.pitch-stats',
      followUps: AGENCY_STATS_FOLLOW_UPS,
    };
  }

  if (hasAny(text, AGENCY_EMV_TERMS)) {
    return {
      text: 'NordVolt earned an estimated £4.8m in media value last month across 18,420 seconds of exposure - 42% share of voice in its category.\n\nBroadcast and stream overlays drove 76% of value, with shirt-front placements over-indexing in live match windows. I can break this down by fixture, region or asset.',
      intentTag: 'agency.sponsor-emv',
      card: SPONSOR_CARD,
      followUps: AGENCY_EMV_FOLLOW_UPS,
    };
  }

  if (hasAny(text, AGENCY_ROI_TERMS)) {
    return {
      text: 'Channel ROI last month: broadcast delivered 3.8x, stream overlays 3.1x and social cut-downs 2.4x on attributed spend. Broadcast still carries the reach, but short-form clips are converting 22% more efficiently per impression.\n\nI can model the next campaign split or pull the brand-level breakdown.',
      intentTag: 'agency.campaign-roi',
      card: SPONSOR_CARD,
      followUps: AGENCY_ROI_FOLLOW_UPS,
    };
  }

  return null;
}

function respondToScouting(text: string): IntentResult | null {
  if (hasAny(text, SCOUTING_SHORTLIST_TERMS)) {
    return {
      text: 'I scanned 2,840 players and shortlisted 12 left-footed centre-backs under 23. The top three fit scores are 94, 91 and 88, with clip-backed evidence for progressive carries, aerial duels and line-breaking passes.\n\nWant me to weight the model toward recovery pace or build a PDF for the recruitment meeting?',
      intentTag: 'scouting.shortlist',
      card: SCOUTING_CARD,
      followUps: SCOUTING_SHORTLIST_FOLLOW_UPS,
    };
  }

  if (hasAny(text, SCOUTING_OPPOSITION_TERMS)) {
    return {
      text: 'Opposition build-up brief: they start in a 3-2-5 with the left centre-back as the primary progressor, and 61% of their entries come through the left half-space. Their rest-defence leaves a gap behind the right full-back when the inverted winger tucks in.\n\nI have clipped the triggers; want the pressing plan or a set-piece note?',
      intentTag: 'scouting.opposition-brief',
      card: VIDEO_CARD,
      followUps: SCOUTING_OPPOSITION_FOLLOW_UPS,
    };
  }

  if (hasAny(text, SCOUTING_VIDEO_TERMS)) {
    return {
      text: "Done - I tagged 1,240 events from the existing broadcast feed and cut 38 tactical clips. The high press at 12' produced the biggest momentum swing (+0.08 xG), and the 74' second-phase corner added +0.31 xG.\n\nNo cameras or wearables were used; this ran entirely on the feed you already broadcast.",
      intentTag: 'scouting.video-tagging',
      card: VIDEO_CARD,
      followUps: SCOUTING_VIDEO_FOLLOW_UPS,
    };
  }

  return null;
}

function respondToGrassroots(text: string): IntentResult | null {
  if (hasAny(text, GRASSROOTS_REGISTRATION_TERMS)) {
    return {
      text: "Registration is open for the U11 Development Programme - 7 spots left at £120 for the season. You will need proof of age, a parent/guardian consent form, the FA safeguarding acknowledgement and payment via Stripe or GoCardless.\n\nI can reserve a spot now and email the forms, or answer any safeguarding questions first.",
      intentTag: 'grassroots.registration',
      card: REGISTRATION_CARD,
      followUps: GRASSROOTS_REGISTRATION_FOLLOW_UPS,
    };
  }

  if (hasAny(text, GRASSROOTS_ALERTS_TERMS)) {
    return {
      text: 'Done - I have queued fixture and pitch reminders for 46 volunteers across 12 teams. Messages go out 48 hours and 3 hours before kickoff, with pitch allocation and weather notes included.\n\nWant me to add a car-share prompt or escalate unconfirmed volunteers to the club secretary?',
      intentTag: 'grassroots.volunteer-alerts',
      followUps: GRASSROOTS_ALERTS_FOLLOW_UPS,
    };
  }

  if (hasAny(text, GRASSROOTS_HEALTH_TERMS)) {
    return {
      text: 'Matchday cloud health check complete: 99.99% uptime over 30 days, 38ms p95 edge latency and 3,240 concurrent users at peak. UK North scaled automatically during the registration surge; no dropped requests.\n\nAll backups, TLS certificates and ticketing API syncs are green.',
      intentTag: 'grassroots.cloud-health',
      card: IT_STATUS_CARD,
      followUps: GRASSROOTS_HEALTH_FOLLOW_UPS,
    };
  }

  if (hasAny(text, GRASSROOTS_RECAP_TERMS)) {
    return {
      text: 'Here is a draft recap for last weekend:\n\n"A gritty 2-1 win for the U14s, sealed by a late header from the far post. The U11s shared the points in a six-goal thriller, while the U16s kept a clean sheet away from home."\n\nI can publish it to the club site, shorten it for social, or add photo captions.',
      intentTag: 'grassroots.auto-recap',
      card: RECAP_CARD,
      followUps: GRASSROOTS_RECAP_FOLLOW_UPS,
    };
  }

  return null;
}

const PERSONA_RESPONDERS: Record<PersonaId, (text: string) => IntentResult | null> = {
  'fan-chatbot': respondToFan,
  'agency-ai': respondToAgency,
  'scouting-vision': respondToScouting,
  'grassroots-club': respondToGrassroots,
};

/* -------------------------------------------------------------------------- */
/* Cross-cutting answers                                                       */
/* -------------------------------------------------------------------------- */

const PRICING_TEXT: Record<PersonaId, string> = {
  'fan-chatbot':
    "Tickets run £18-£64, with hospitality from £145 per person. If you are asking about the club's Invoke plan: fan chatbots start at £249/mo at grassroots, £1,450/mo for agencies and from £6,900/mo for premier programmes - monthly, with no hardware line item.",
  'agency-ai':
    'Agency and rights-holder deployments start at £1,450/mo, scoped to broadcast volume, brands monitored and modules. Premier league and federation programmes start at £6,900/mo. No hardware line item, monthly terms.',
  'scouting-vision':
    'Scouting intelligence is bundled into AIaaS: from £1,450/mo for agency and academy networks, and from £6,900/mo for premier programmes, scoped to footage volume and analyst seats. Zero cameras, zero wearables.',
  'grassroots-club':
    'Grassroots plans start at £249/mo and include the registration chatbot, smartphone match tagging and managed cloud IT. No setup hardware, monthly terms, cancel anytime.',
};

const HARDWARE_TEXT: Record<PersonaId, string> = {
  'fan-chatbot':
    "Nothing for you to install - the concierge runs on the club's existing website, so it works in your phone browser with no app, kiosk or download.",
  'agency-ai':
    'Zero hardware. We read broadcast logs, stream metadata and existing media files; nothing is fitted in venues or on kits.',
  'scouting-vision':
    'Zero cameras, wearables or tracking pods. We ingest existing broadcast feeds and smartphone uploads, then deliver clips to your scouting database and coach app.',
  'grassroots-club':
    'No hardware at all. The registration chatbot and cloud IT run on your existing club website and payment stack - no cameras, scanners or venue kit.',
};

const INTEGRATION_TEXT: Record<PersonaId, string> = {
  'fan-chatbot':
    'There is nothing for fans to install. The club embeds a <18KB widget on its current site and connects it to ticketing, fixtures and CRM behind the scenes.',
  'agency-ai':
    'We connect through APIs to your broadcast logs, contract repository, sponsorship CRM and BI layer. Typical agency integration is 2-4 weeks with no change to your existing vendors.',
  'scouting-vision':
    'We ingest HLS/RTMP feeds and phone uploads, then push tagged events and clips into your scouting database, coach app or BI tool. No venue hardware and no new camera contract.',
  'grassroots-club':
    'We plug into WordPress, Squarespace or Wix, Stripe or GoCardless, and your league registration forms. Most grassroots launches go live in 5-10 business days.',
};

const UPTIME_TEXT: Record<PersonaId, string> = {
  'fan-chatbot':
    "Matchday infrastructure runs at 99.99% uptime with edge latency under 40ms, so the concierge stays up through ticket drops and kickoff spikes. Here's the live status:",
  'agency-ai':
    'The commercial platform runs at 99.99% uptime with edge latency under 40ms, including during major broadcast windows. Here is the live status:',
  'scouting-vision':
    'Video ingestion and clip delivery run at 99.99% uptime with edge latency under 40ms, even on busy matchdays. Here is the live status:',
  'grassroots-club':
    'Your cloud edge runs at 99.99% uptime with latency under 40ms, including registration weekend and matchday peaks. Here is the live status:',
};

function respondToCrossCutting(personaId: PersonaId, text: string): IntentResult | null {
  if (hasAny(text, HARDWARE_TERMS)) {
    return {
      text: HARDWARE_TEXT[personaId],
      intentTag: 'capability.zero-hardware',
      followUps: HARDWARE_FOLLOW_UPS,
    };
  }

  if (hasAny(text, INTEGRATION_TERMS)) {
    return {
      text: INTEGRATION_TEXT[personaId],
      intentTag: 'capability.integration',
      followUps: INTEGRATION_FOLLOW_UPS,
    };
  }

  if (hasAny(text, LANGUAGE_TERMS)) {
    return {
      text: "20+ languages are live, including English, Spanish, Portuguese, French, German, Italian, Arabic, Japanese, Korean and Mandarin. Language is auto-detected from the fan's message, and you can pin a default per region or campaign. The same engine handles matchday FAQs, hospitality and registration.",
      intentTag: 'capability.languages',
      followUps: LANGUAGE_FOLLOW_UPS,
    };
  }

  if (hasAny(text, SECURITY_TERMS)) {
    return {
      text: 'Fan, player and commercial data stay yours. We run GDPR-aligned processing with UK/EU/US residency options, encryption in transit and at rest, role-based access, configurable retention and full audit logs. We do not resell data or train shared models on it.',
      intentTag: 'trust.data-governance',
      followUps: SECURITY_FOLLOW_UPS,
    };
  }

  if (hasAny(text, UPTIME_TERMS)) {
    return {
      text: UPTIME_TEXT[personaId],
      intentTag: 'trust.uptime',
      card: IT_STATUS_CARD,
      followUps: UPTIME_FOLLOW_UPS,
    };
  }

  if (hasAny(text, PRICING_TERMS)) {
    return {
      text: PRICING_TEXT[personaId],
      intentTag: 'commercial.pricing',
      followUps: PRICING_FOLLOW_UPS,
    };
  }

  return null;
}

/* -------------------------------------------------------------------------- */
/* Entry point                                                                 */
/* -------------------------------------------------------------------------- */

function respond(personaId: PersonaId, text: string): IntentResult {
  const personaReply = PERSONA_RESPONDERS[personaId](text);
  if (personaReply) {
    return personaReply;
  }

  const crossCuttingReply = respondToCrossCutting(personaId, text);
  if (crossCuttingReply) {
    return crossCuttingReply;
  }

  return PERSONA_FALLBACKS[personaId];
}

export function generateBotReply(personaId: PersonaId, userMessage: string): ChatReply {
  const normalized = normalize(userMessage);
  const result = respond(personaId, normalized);
  const latencyMs = latencyFor(`${personaId}:${userMessage}`, result.card ? 470 : 360);

  return {
    text: result.text,
    latencyMs,
    intentTag: result.intentTag,
    ...(result.card ? { card: result.card } : {}),
    followUps: result.followUps,
  };
}
