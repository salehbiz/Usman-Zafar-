// Board and advisory engagements. Only verified, publicly stated facts.
export interface Engagement {
  slug: string;
  org: string;
  role: string;
  location: string;
  period: string;
  sector: string;
  summary: string;
  mandate: string[];
  milestones: { date: string; text: string }[];
  source?: { label: string; url: string };
}

export const ENGAGEMENTS: Engagement[] = [
  {
    slug: 'meridian-ventures',
    org: 'Meridian Ventures',
    role: 'Senior Board Advisor, C-Level Market Acceleration',
    location: 'Dubai, UAE — GCC & MENA',
    period: 'October 2026 – present',
    sector: 'Enterprise AI',
    summary: 'Meridian Ventures and Artificial Intelligence LLC-FZ builds AI agents that complete real work end-to-end inside organisations, then runs and improves them in production. Dr. Zafar was appointed to accelerate its regional expansion as enterprise AI adoption grows across the Gulf.',
    mandate: [
      'Introductions to private equity funds, enterprise accounts and government entities',
      'Coverage across the UAE, Saudi Arabia, Qatar, Bahrain, Kuwait and Oman, with further MENA expansion planned',
      'Public-sector and higher-education strategy for agentic AI adoption, and advice on technology governance and AI deployment frameworks',
    ],
    milestones: [
      { date: 'Oct 2026', text: 'Appointment announced in Dubai as Senior Board Advisor for C-Level Market Acceleration across the GCC and MENA.' },
    ],
    source: { label: 'Tech Pulse MEA', url: 'https://techpulsemea.com/meridian-ventures-appoints-dr-usman-zafar/' },
  },
  {
    slug: 'belobaba',
    org: 'Belobaba',
    role: 'Board Advisor, EMEA',
    location: 'Estonia / Dubai',
    period: 'October 2022 – present',
    sector: 'Regulated security-token fund',
    summary: 'Belobaba is a hedge fund with a regulated security token. Dr. Zafar joined as Board Advisor for Europe, the Middle East and Africa to build partnerships and institutional relationships in the region.',
    mandate: [
      'EMEA market development and investor relations',
      'Institutional partnerships, including universities and innovation centres',
    ],
    milestones: [
      { date: 'Oct 2022', text: 'Appointed Board Advisor for the EMEA region.' },
      { date: 'Aug 2022', text: 'Guest of Honour and panelist at the WEPELICANS Investment Summit for Belobaba, Polo Club Dubai.' },
      { date: 'Feb 2023', text: 'Facilitated the Blockchain Centre of Excellence contract between Belobaba and Canadian University Dubai.' },
    ],
  },
  {
    slug: 'init-ag-gcc-public-sector',
    org: ']init[ AG',
    role: 'UAE Country Manager & Board Advisor, MENA',
    location: 'UAE & GCC',
    period: 'Earlier role',
    sector: 'Digital government',
    summary: 'As UAE Country Manager for ]init[ AG for Digital Communication, Dr. Zafar led the company’s GCC public-sector business, and his wider delivery portfolio includes the Dubai Courts eNotary system.',
    mandate: [
      'GCC public-sector business development and contract capture',
      'Localisation and branding for the GCC region',
      'Delivery leadership for digital government programmes',
    ],
    milestones: [
      { date: 'Result', text: 'Secured AED 50M+ in GCC public-sector contracts.' },
      { date: 'Portfolio', text: 'Led delivery of 100+ transformation programmes valued at US$200M+, including the Dubai Courts eNotary system.' },
    ],
  },
  {
    slug: 'hygear',
    org: 'HYGEAR Fitness (USA)',
    role: 'Regional Director & Senior Board Advisor',
    location: 'GCC, Africa & Asia Pacific',
    period: 'May 2022',
    sector: 'Connected fitness',
    summary: 'HYGEAR Fitness appointed Dr. Zafar to represent the company and build its presence across the GCC, Africa and Asia Pacific.',
    mandate: [
      'Regional market entry and distributor network',
      'Brand awareness and channel partnerships',
    ],
    milestones: [
      { date: 'May 2022', text: 'Signed to represent HYGEAR across the GCC, Africa and Asia Pacific.' },
      { date: 'Jun 2022', text: 'Organised the HYGEAR press conference and distributors meetup in Dubai.' },
    ],
  },
  {
    slug: 'afik-group',
    org: 'AFIK Group',
    role: 'Chief Strategy Officer, EMEA',
    location: 'Northern Cyprus',
    period: 'January 2023 – present',
    sector: 'Hospitality & diversified holding',
    summary: 'Dr. Zafar signed as Chief Strategy Officer of AFIK Group at the Caesars Resorts headquarters to lead regional strategy and strategic alliances.',
    mandate: [
      'Group strategy for the EMEA region',
      'Strategic alliance and project agreements',
    ],
    milestones: [
      { date: 'Jan 2023', text: 'Signed as Chief Strategy Officer.' },
      { date: 'Apr 2023', text: 'Facilitated several strategic alliance agreements for AFIK Group in Cyprus.' },
    ],
  },
  {
    slug: 'tr1ton-group',
    org: 'TR1ton Group',
    role: 'Smart City Advisor, EMEA',
    location: 'Austria / EMEA',
    period: 'September 2023 – present',
    sector: 'Smart cities & data',
    summary: 'TR1ton Group appointed Dr. Zafar as Smart City Advisor for the EMEA region to expand its market reach and secure smart city projects.',
    mandate: [
      'Smart city project origination across EMEA',
      'Government and partner engagement',
    ],
    milestones: [
      { date: 'Sep 2023', text: 'Received the TR1ton Ambassador Certificate in Dubai from founder Peter Eder.' },
    ],
  },
  {
    slug: 'locus-chain',
    org: 'Locus Chain',
    role: 'Senior Board Advisor, MENA',
    location: 'MENA',
    period: '2019',
    sector: 'Blockchain',
    summary: 'As Senior Board Advisor to Locus Chain for the MENA region, Dr. Zafar represented the company with government innovation stakeholders.',
    mandate: ['MENA government and enterprise engagement for blockchain adoption'],
    milestones: [
      { date: 'Feb 2019', text: 'Honoured by the General Directorate of Residency and Foreigners Affairs, Ras Al Khaimah, for an outstanding contribution and keynote on blockchain challenges in the GCC at the Federal Authority for Identity & Citizenship innovation conference.' },
    ],
  },
  {
    slug: 'baloch-royal-group',
    org: 'Baloch Royal Investment Group',
    role: 'Senior Board Member',
    location: 'Dubai, UAE',
    period: '2022 – present',
    sector: 'Diversified financial holding',
    summary: 'As a Senior Board Member of the Dubai-based group, Dr. Zafar facilitated cross-border partnerships to expand its businesses into new markets.',
    mandate: ['Cross-border partnerships', 'Business community engagement'],
    milestones: [
      { date: 'Jun 2022', text: 'Organised the press briefing and awards ceremony honouring Dubai’s business community.' },
      { date: 'Jul 2022', text: 'Facilitated partnership agreements between Baloch Royal Group (Dubai), Imperio Properties (Cyprus) and Socio Group (Pakistan).' },
    ],
  },
];

export const ENGAGEMENT_BY_SLUG: Record<string, Engagement> = Object.fromEntries(ENGAGEMENTS.map(e => [e.slug, e]));
