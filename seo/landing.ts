// Content for SEO landing pages (Board Advisory hub, market and role pages).
// Facts are sourced from Dr. Usman Zafar's LinkedIn profile, portfolio deck and press coverage.

export interface LandingSection { title: string; body?: string; bullets?: string[] }
export interface LandingFaq { q: string; a: string }
export interface LandingPageData {
  path: string;
  eyebrow: string;
  h1: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  breadcrumb: string;
  serviceType: string;
  areaServed: string[];
  sections: LandingSection[];
  faqs: LandingFaq[];
  related: string[]; // paths
  engagements: string[]; // engagement slugs to feature
}

const GCC = ['United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Bahrain', 'Kuwait', 'Oman'];

export const PROOF_STATS = [
  { value: '25+', label: 'years of experience' },
  { value: '100+', label: 'transformation programmes led' },
  { value: '90+', label: 'global partnerships built' },
  { value: 'US$200M+', label: 'programme value delivered' },
];

export const LANDING_PAGES: LandingPageData[] = [
  {
    path: '/board-advisory',
    eyebrow: 'Board Advisory Platform · GCC & MENA',
    h1: 'Board Advisory for Companies Scaling into the GCC & MENA',
    intro: 'Dr. Usman Zafar advises the boards of technology companies, investment groups, and government-linked organisations entering high-growth markets. Leading every mandate personally, he provides direct access to C-level decision makers, an executable market-entry roadmap, and senior representation on the ground in Dubai. You gain immediate regional traction without the cost and delay of building a local sales team first.',
    seoTitle: 'Board Advisory Platform for GCC & MENA | Dr. Usman Zafar, Dubai',
    seoDescription: 'Board advisory, non-executive director and C-level market acceleration for companies entering the UAE, Saudi Arabia and the wider GCC. Four advisory packages, tailored to scope.',
    breadcrumb: 'Board Advisory',
    serviceType: 'Board advisory and market acceleration',
    areaServed: [...GCC, 'Middle East', 'North Africa', 'Africa', 'Asia Pacific'],
    sections: [
      {
        title: 'What a board advisor does for your expansion',
        body: 'Most international companies entering the Gulf do not fail on product. They fail on access, sequencing and trust: who to meet first, which entity structure to use, how public-sector procurement works, and which partners will actually open doors. A board advisor with two decades in the region closes that gap at board level, where the strategic decisions are made.',
        bullets: [
          'Market-entry and go-to-market strategy across 20+ countries',
          'Board governance, structuring and non-executive leadership',
          'Direct introductions to GCC government, enterprise and investor decision makers',
          'Fundraising acceleration and investor mapping',
          'Sector depth in AI, FinTech, Smart Cities, HR Tech, PPP and BOT projects',
        ],
      },
      {
        title: 'Who this is for',
        bullets: [
          'Technology and AI companies from Europe, Asia and North America entering the UAE or Saudi Arabia',
          'Investment funds and holding groups building a regional portfolio or partnership pipeline',
          'Founders preparing for a GCC fundraising round or strategic partnership',
          'Government-facing solution providers targeting smart city, digital government or PPP programmes',
        ],
      },
      {
        title: 'How an engagement works',
        bullets: [
          'Diagnostic: your offer, target accounts, regulatory position and the decision makers that matter',
          '12-month plan: market sequencing, partner strategy, KPIs and a board-level reporting rhythm',
          'Access: a monthly cadence of qualified C-level introductions, from 5 to 15+ depending on package',
          'Execution: meeting support, proposal and partnership structuring, funding facilitation',
          'Governance: monthly, bi-monthly or bi-weekly reports to your executive team and board',
        ],
      },
      {
        title: 'Why Dr. Usman Zafar',
        body: 'Dr. Zafar is a former CIO in the UAE public sector, secured AED 50M+ in GCC public-sector contracts as UAE Country Manager for ]init[ AG, and led the delivery of 100+ transformation programmes valued at US$200M+, including the Dubai Courts eNotary system. He currently serves as Senior Board Advisor to Meridian Ventures for GCC and MENA market acceleration, and has held board and advisory roles with X0PA AI, BIN SHAMIKH Group, Belobaba, TR1ton Group and AFIK Group. He was recognised among the Top 51 Global Influential Smart Cities Leaders in 2019.',
      },
    ],
    faqs: [
      { q: 'What is the difference between a board advisor and a non-executive director?', a: 'A non-executive director is a formal board member with voting rights and fiduciary duties. A board advisor sits alongside the board without those legal duties and focuses on strategy, access and execution. Dr. Zafar serves in both capacities depending on the company, its jurisdiction and its stage.' },
      { q: 'How much does board advisory cost?', a: 'Engagements are structured as monthly retainers across four packages: Essential Market Entry, Growth Acceleration, Premium Strategic Advisory and Enterprise Board Advisory. Fees depend on markets, scope and access, and are shared in a tailored proposal after a first call. Each package includes a 12-month plan, a defined number of C-level introductions and regular reporting.' },
      { q: 'Which countries do you cover?', a: 'The core focus is the six GCC states — the UAE, Saudi Arabia, Qatar, Bahrain, Kuwait and Oman — with wider coverage across the Middle East, North Africa, Africa and Asia Pacific.' },
      { q: 'Do we need a local sales team before starting?', a: 'No. The model is designed so you can validate demand and win first accounts through board-level access before committing to local hires or an entity.' },
    ],
    related: ['/board-advisor-dubai', '/saudi-arabia-market-entry', '/non-executive-director-uae', '/fractional-cso-mena', '/blogs/board-advisor-fees-dubai-gcc'],
    engagements: ['meridian-ventures', 'belobaba', 'init-ag-gcc-public-sector'],
  },
  {
    path: '/board-advisor-dubai',
    eyebrow: 'Dubai · Abu Dhabi · UAE',
    h1: 'Board Advisor in Dubai for UAE Market Entry and Growth',
    intro: 'Entering the UAE is easy to start and hard to scale. Dr. Usman Zafar, based in Business Bay, Dubai, has spent more than 20 years working with UAE government entities, free zones, family groups and multinationals. He helps international companies choose the right route into the market and get in front of the people who decide.',
    seoTitle: 'Board Advisor in Dubai, UAE | Market Entry & C-Level Access | Dr. Usman Zafar',
    seoDescription: 'Dubai-based board advisor helping international technology companies enter and scale in the UAE: entity strategy, government and enterprise introductions, partnerships and fundraising.',
    breadcrumb: 'Board Advisor Dubai',
    serviceType: 'Board advisory — United Arab Emirates',
    areaServed: ['United Arab Emirates', 'Dubai', 'Abu Dhabi', 'Sharjah'],
    sections: [
      {
        title: 'What we solve in the UAE',
        bullets: [
          'Choosing between mainland, free zone and partner-led entry for your sector',
          'Prioritising emirates, sectors and the first 20 target accounts',
          'Navigating public-sector procurement and digital government programmes',
          'Finding distributors, system integrators and strategic partners that actually sell',
          'Positioning your company with UAE investors, family offices and funds',
        ],
      },
      {
        title: 'UAE track record',
        bullets: [
          'Former CIO in the UAE public sector',
          'Led delivery of the Dubai Courts eNotary system as part of 100+ transformation programmes',
          'Secured AED 50M+ in GCC public-sector contracts as UAE Country Manager for ]init[ AG',
          'Industry Advisory Committee member at Higher Colleges of Technology since 2020 and College Advisory Board member at Ajman University since 2015',
          'Facilitated the Blockchain Centre of Excellence agreement between Belobaba and Canadian University Dubai (2023)',
        ],
      },
      {
        title: 'Engagement options',
        body: 'Start with Essential Market Entry to validate the market with five key introductions a month, or move straight to Growth, Premium or Enterprise advisory when you need a full KPI-driven plan, 8 to 15+ introductions a month and board-level reporting.',
      },
    ],
    faqs: [
      { q: 'Do you help with company setup in Dubai?', a: 'The advisory focuses on market strategy, access and growth. Entity structuring is part of the plan, and setup itself is handled with trusted licensing and legal partners.' },
      { q: 'Can you introduce us to UAE government entities?', a: 'Yes, where your solution is relevant. Introductions to government, semi-government and enterprise decision makers are a core part of every package.' },
      { q: 'Where are you based?', a: 'World Business Hub is located in Churchill Tower, Business Bay, Dubai, with a presence in London.' },
    ],
    related: ['/board-advisory', '/gcc-market-entry', '/non-executive-director-uae', '/enterprise-advisory'],
    engagements: ['init-ag-gcc-public-sector', 'belobaba', 'hygear'],
  },
  {
    path: '/saudi-arabia-market-entry',
    eyebrow: 'Riyadh · Jeddah · Kingdom of Saudi Arabia',
    h1: 'Saudi Arabia Market Entry Advisory for Technology Companies',
    intro: 'Saudi Arabia is the largest economy in the GCC and one of the most demanding markets to enter. Dr. Usman Zafar helps international technology, AI and infrastructure companies build a credible Saudi entry plan: the right partners, the right sequence of government and enterprise conversations, and board-level oversight from Dubai and on the ground.',
    seoTitle: 'Saudi Arabia Market Entry Advisor | KSA Board Advisory | Dr. Usman Zafar',
    seoDescription: 'Saudi Arabia market entry advisory for technology and AI companies: partner selection, government and enterprise introductions, PPP/BOT projects and board-level guidance.',
    breadcrumb: 'Saudi Arabia Market Entry',
    serviceType: 'Market entry advisory — Saudi Arabia',
    areaServed: ['Saudi Arabia', 'Riyadh', 'Jeddah', 'Dammam'],
    sections: [
      {
        title: 'A practical Saudi entry plan',
        bullets: [
          'Market and sector prioritisation aligned with national transformation programmes',
          'Local partner, distributor and joint-venture strategy',
          'Introductions to enterprise, government-linked and investor decision makers',
          'Positioning for PPP and BOT infrastructure and smart city projects',
          'A 12-month roadmap with KPIs and board reporting',
        ],
      },
      {
        title: 'Saudi and GCC experience',
        bullets: [
          'Board Member, BIN SHAMIKH Group (Saudi Arabia) — transport, aviation and commodities',
          'Senior Board Advisor, Meridian Ventures — mandate covering the UAE, Saudi Arabia, Qatar, Bahrain, Kuwait and Oman',
          'Secured AED 50M+ in GCC public-sector contracts as UAE Country Manager for ]init[ AG',
          'Smart city, PPP and BOT advisory, including WBH’s 2024 joint venture with Ali Cloud Investments for large-scale smart city projects',
        ],
      },
      {
        title: 'Best-fit packages',
        body: 'Saudi engagements typically start at Premium Strategic Advisory, which includes 12–15 introductions a month and PPP/BOT advisory support, or Enterprise Board Advisory for end-to-end funding and project execution.',
      },
    ],
    faqs: [
      { q: 'Do we need a Saudi entity to start?', a: 'Not always. Many companies begin through a local partner or a pilot with a target client, then establish a regional presence once demand is proven. The right route depends on your sector and contract type.' },
      { q: 'Can you support government and PPP projects?', a: 'Yes. PPP and BOT advisory support is included in Premium and Enterprise packages.' },
    ],
    related: ['/gcc-market-entry', '/ppp-bot-advisory', '/board-advisory', '/premium-strategic'],
    engagements: ['meridian-ventures', 'init-ag-gcc-public-sector', 'tr1ton-group'],
  },
  {
    path: '/gcc-market-entry',
    eyebrow: 'UAE · KSA · Qatar · Bahrain · Kuwait · Oman',
    h1: 'GCC Market Entry Strategy and C-Level Access',
    intro: 'The six GCC states share a region but not a playbook. Regulation, procurement, partner models and buying cycles differ between the UAE, Saudi Arabia, Qatar, Bahrain, Kuwait and Oman. Dr. Usman Zafar builds a sequenced GCC entry strategy and opens the C-level doors in each market, so your team spends its time where deals will close.',
    seoTitle: 'GCC Market Entry Strategy & Advisory | UAE, KSA, Qatar | Dr. Usman Zafar',
    seoDescription: 'GCC market entry strategy for technology companies: country sequencing, partners, government and enterprise introductions across the UAE, Saudi Arabia, Qatar, Bahrain, Kuwait and Oman.',
    breadcrumb: 'GCC Market Entry',
    serviceType: 'Market entry strategy — GCC',
    areaServed: GCC,
    sections: [
      {
        title: 'How we sequence the GCC',
        bullets: [
          'Hub selection: which country to lead with, and why',
          'Country-by-country partner and channel strategy',
          'Target account lists with named decision makers',
          'Regulatory and procurement mapping for your sector',
          'Investor mapping for regional funding',
        ],
      },
      {
        title: 'What you get each month',
        bullets: [
          '5 to 15+ qualified C-level introductions, depending on package',
          'Meeting preparation, follow-up and proposal support',
          'Progress reporting to your executive team and board',
          'Quarterly strategy reviews (Premium and Enterprise)',
        ],
      },
      {
        title: 'Regional proof',
        body: 'Dr. Zafar has built alliances with 90+ businesses globally and completed 100+ projects across the Middle East and North Africa. His current mandate with Meridian Ventures covers introductions to private equity funds, enterprise accounts and government entities across all six GCC states.',
      },
    ],
    faqs: [
      { q: 'Which GCC country should we enter first?', a: 'Many technology companies start with the UAE for speed and access, then expand to Saudi Arabia for scale. Some sectors, especially large government and infrastructure programmes, justify leading with Saudi Arabia. The diagnostic phase answers this for your business.' },
      { q: 'How long does GCC market entry take?', a: 'Plans are built over 12 months. Early introductions start in the first month; first contracts typically depend on your sale cycle and whether you sell to government or private buyers.' },
    ],
    related: ['/saudi-arabia-market-entry', '/board-advisor-dubai', '/growth-acceleration', '/board-advisory'],
    engagements: ['meridian-ventures', 'hygear', 'afik-group'],
  },
  {
    path: '/non-executive-director-uae',
    eyebrow: 'Non-Executive Director · Independent Board Member',
    h1: 'Non-Executive Director and Independent Board Member in the UAE',
    intro: 'Boards expanding into the Middle East benefit from an independent director who understands the region’s governments, investors and business culture. Dr. Usman Zafar accepts select non-executive director and advisory board appointments with technology, AI, FinTech and infrastructure companies.',
    seoTitle: 'Non-Executive Director UAE | Independent Board Member | Dr. Usman Zafar',
    seoDescription: 'Independent non-executive director and advisory board member for technology, AI, FinTech and infrastructure companies expanding into the UAE, GCC and MENA.',
    breadcrumb: 'Non-Executive Director',
    serviceType: 'Non-executive director services',
    areaServed: [...GCC, 'Europe', 'Asia Pacific'],
    sections: [
      {
        title: 'What I bring to your board',
        bullets: [
          'Independent oversight of regional strategy and expansion risk',
          'Governance experience across boards in the UAE, Saudi Arabia, Europe and Asia',
          'A network of government, enterprise and investor decision makers in the GCC',
          'Technology depth: AI, smart cities, digital government, blockchain and FinTech',
        ],
      },
      {
        title: 'Current and recent board roles',
        bullets: [
          'Senior Board Advisor, Meridian Ventures (GCC & MENA) — 2026',
          'Strategic Board Advisor, HaiSaoi (Ireland) — 2025',
          'Advisory Board Member, Bizmoni — 2024 to 2026',
          'Board Member, BIN SHAMIKH Group (Saudi Arabia)',
          'Board Member, Belobaba (Estonia/Dubai), regulated security-token fund',
          'Board Member, Microlink Networks and Baloch Royals Investment (Dubai)',
          'Chief Strategy Officer, AFIK Group (Northern Cyprus) — from 2023',
        ],
      },
    ],
    faqs: [
      { q: 'Do you accept equity or board-fee arrangements?', a: 'Appointments are structured case by case. Advisory retainers, board fees and performance-linked elements are all possible depending on the company’s stage.' },
      { q: 'What sectors do you focus on?', a: 'AI and enterprise software, smart cities and digital government, FinTech and digital assets, HR Tech, and infrastructure delivered through PPP and BOT models.' },
    ],
    related: ['/board-advisory', '/fractional-cso-mena', '/board-engagements', '/enterprise-advisory', '/blogs/board-advisor-fees-dubai-gcc'],
    engagements: ['meridian-ventures', 'belobaba', 'afik-group'],
  },
  {
    path: '/fractional-cso-mena',
    eyebrow: 'Fractional CSO · CEO · COO',
    h1: 'Fractional Chief Strategy Officer for MENA Expansion',
    intro: 'When you need senior regional leadership before you can justify a full-time hire, a fractional executive gives you strategy, accountability and access from day one. Dr. Usman Zafar serves as a fractional CSO, CEO or COO for companies building their Middle East business.',
    seoTitle: 'Fractional CSO / CEO for MENA & GCC Expansion | Dr. Usman Zafar',
    seoDescription: 'Fractional Chief Strategy Officer, CEO or COO for companies expanding into the Middle East: regional strategy, partnerships, government access and execution oversight.',
    breadcrumb: 'Fractional CSO',
    serviceType: 'Fractional executive leadership',
    areaServed: [...GCC, 'Middle East', 'North Africa'],
    sections: [
      {
        title: 'What a fractional CSO covers',
        bullets: [
          'Regional strategy, budgets and KPIs owned at executive level',
          'Partnerships, alliances and joint ventures',
          'Government and enterprise relationship leadership',
          'Hiring plan for your first regional team',
          'Reporting to the CEO and board',
        ],
      },
      {
        title: 'Relevant experience',
        bullets: [
          'Chief Strategy Officer for AFIK Group, signed in January 2023, with strategic alliance agreements facilitated in Cyprus',
          'Regional Director and Senior Board Advisor for HYGEAR Fitness (GCC, Africa and Asia Pacific), 2022',
          'CEO of World Business Hub (WBH) since 2019',
          'Scaled a technology startup into a multi-million-dollar enterprise in under three years',
        ],
      },
    ],
    faqs: [
      { q: 'How many days a month is a fractional engagement?', a: 'It depends on the package. Enterprise Board Advisory includes 5–7 meetings per week; lighter packages are built around a monthly cadence of introductions and reviews.' },
      { q: 'Can a fractional engagement become full-time?', a: 'Yes. Dr. Zafar is open to full-time C-suite mandates where the transformation agenda is national or regional in scale.' },
    ],
    related: ['/non-executive-director-uae', '/board-advisory', '/enterprise-advisory', '/gcc-market-entry'],
    engagements: ['afik-group', 'hygear', 'meridian-ventures'],
  },
  {
    path: '/ppp-bot-advisory',
    eyebrow: 'Public-Private Partnerships · Build-Operate-Transfer',
    h1: 'PPP and BOT Advisory for Smart City and Infrastructure Projects',
    intro: 'Governments across the GCC, Africa and Asia are delivering smart city, digital government and infrastructure programmes through Public-Private Partnership (PPP) and Build-Operate-Transfer (BOT) models. Dr. Usman Zafar helps solution providers and investors structure, position and win these projects.',
    seoTitle: 'PPP & BOT Advisory for Smart Cities and Infrastructure | Dr. Usman Zafar',
    seoDescription: 'PPP and BOT advisory for smart city, digital government and infrastructure projects in the GCC, Africa and Asia: structuring, partners, investors and government engagement.',
    breadcrumb: 'PPP & BOT Advisory',
    serviceType: 'PPP and BOT advisory',
    areaServed: [...GCC, 'Africa', 'Asia Pacific'],
    sections: [
      {
        title: 'Where we help',
        bullets: [
          'Opportunity identification with government and municipal stakeholders',
          'Consortium building: technology, construction, operations and finance partners',
          'Investor and fund introductions for project finance',
          'Positioning, proposals and project management office (PMO) set-up',
        ],
      },
      {
        title: 'Smart city and PPP track record',
        bullets: [
          'Recognised among the Top 51 Global Influential Smart Cities Leaders (2019)',
          'Smart City Advisor for the EMEA region, TR1ton Group (from 2023)',
          'WBH joint venture with Ali Cloud Investments for large-scale smart city projects under PPP and BOT models (2024)',
          '2023 agreements in Kenya with Murang’a County on smart city, infrastructure, education, healthcare and agriculture projects, plus discussions on a joint PMO and investment portal for Nairobi',
        ],
      },
    ],
    faqs: [
      { q: 'Which package includes PPP/BOT support?', a: 'PPP and BOT advisory is included in Premium Strategic Advisory and Enterprise Board Advisory.' },
    ],
    related: ['/pages/smart-cities-strategic-advisory', '/saudi-arabia-market-entry', '/premium-strategic', '/board-advisory'],
    engagements: ['tr1ton-group', 'init-ag-gcc-public-sector', 'locus-chain'],
  },
];

export const LANDING_BY_PATH: Record<string, LandingPageData> = Object.fromEntries(LANDING_PAGES.map(p => [p.path, p]));

export const LINK_LABELS: Record<string, string> = {
  '/board-advisory': 'Board Advisory Platform',
  '/board-advisor-dubai': 'Board Advisor in Dubai',
  '/saudi-arabia-market-entry': 'Saudi Arabia Market Entry',
  '/gcc-market-entry': 'GCC Market Entry',
  '/non-executive-director-uae': 'Non-Executive Director (UAE)',
  '/fractional-cso-mena': 'Fractional CSO for MENA',
  '/ppp-bot-advisory': 'PPP & BOT Advisory',
  '/board-engagements': 'Board Engagements',
  '/enterprise-advisory': 'Enterprise Board Advisory',
  '/premium-strategic': 'Premium Strategic Advisory',
  '/growth-acceleration': 'Growth Acceleration',
  '/essential-market-entry': 'Essential Market Entry',
  '/pages/smart-cities-strategic-advisory': 'Smart Cities Strategic Advisory',
  '/blogs/board-advisor-fees-dubai-gcc': 'Guide: Board Advisor Fees in Dubai & the GCC',
};

export const PACKAGES = [
  { path: '/essential-market-entry', name: 'Essential Market Entry', price: 'Fee on request', note: '5 introductions/month' },
  { path: '/growth-acceleration', name: 'Growth Acceleration', price: 'Fee on request', note: '8–10 introductions/month' },
  { path: '/premium-strategic', name: 'Premium Strategic Advisory', price: 'Fee on request', note: '12–15 introductions/month' },
  { path: '/enterprise-advisory', name: 'Enterprise Board Advisory', price: 'Fee on request', note: '5–7 meetings/week' },
];
