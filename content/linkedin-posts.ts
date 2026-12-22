// Most-read recent LinkedIn posts by Dr. Usman Zafar, shown on the Insights page.
// To update: replace with the latest top posts (text as posted, hashtags removed).

export interface LinkedInPost {
  date: string;
  topic: string;
  hook: string;
  body: string;
  url: string;
}

const post = (id: string) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`;

export const LINKEDIN_POSTS: LinkedInPost[] = [
  {
    date: 'December 2026',
    topic: 'Market Expansion',
    hook: "Most market entries don't fail at strategy. They fail in the first 90 days of execution.",
    body: 'A country manager hired before the first contract. A partner chosen on introductions, not delivery. A government buyer approached like a private one. I have watched it happen across 20+ markets.',
    url: post('7538520845502246912'),
  },
  {
    date: 'December 2026',
    topic: 'AI Infrastructure',
    hook: 'AI data centres just lost a free ride.',
    body: 'A new US law makes data centres pay their own grid delivery costs, and Austin paused new large data centres. Cities are no longer just hosting AI. They are negotiating with it. Every city leader needs three numbers before approving the next site: power, water and jobs created per megawatt.',
    url: post('7536286381367697408'),
  },
  {
    date: 'December 2026',
    topic: 'AI in Government',
    hook: "Most AI projects in government don't fail on the technology. They fail on the process nobody redesigned.",
    body: 'The cities getting real results do three things first: map the full journey, not one step; fix the data before buying software; and give one leader ownership of the outcome. The technology is ready. The question is whether the institution is.',
    url: post('7541057464289472512'),
  },
  {
    date: 'December 2026',
    topic: 'AI Governance',
    hook: 'Most AI budgets are approved on a demo. Very few are approved on a decision.',
    body: 'Before your board signs off on the 2027 AI spend, ask seven questions. If management cannot answer them in writing, the budget is not ready.',
    url: post('7540696978146607106'),
  },
  {
    date: 'December 2026',
    topic: 'Resilience',
    hook: 'A smart city that cannot run offline is not smart. It is fragile.',
    body: 'Most resilience plans assume the network stays up. Very few test what happens when it doesn\u2019t. Five questions every city leader should ask before the next outage.',
    url: post('7538158338547609601'),
  },
];
