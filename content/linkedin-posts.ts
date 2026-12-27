// Most-read recent LinkedIn posts by Dr. Usman Zafar, shown on the Insights page.
// To update: replace with the latest top posts (text as posted, hashtags removed). Last updated 27 Dec 2026.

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
    topic: 'AI in Government',
    hook: "Most AI projects in government don't fail on the technology. They fail on the process nobody redesigned.",
    body: 'The cities getting real results do three things first: map the full journey, not one step; fix the data before buying software; and give one leader ownership of the outcome. The technology is ready. The question is whether the institution is.',
    url: post('7541057464289472512'),
  },
  {
    date: 'December 2026',
    topic: 'Market Expansion',
    hook: "Most market entries don't fail at strategy. They fail in the first 90 days of execution.",
    body: 'A country manager hired before the first contract. A partner chosen on introductions, not delivery. A government buyer approached like a private one. I have watched it happen across 20+ markets.',
    url: post('7538520845502246912'),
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
    topic: 'AI for SMEs',
    hook: "Most SMEs don't need an AI strategy. They need one problem solved well.",
    body: 'Pick one costly, repetitive process. Measure it before you touch it. Pilot one tool for 30 days. Keep what pays back and drop what does not. No jargon, no six figure budgets: just decisions you can make this quarter.',
    url: post('7541419903145349120'),
  },
  {
    date: 'December 2026',
    topic: 'The Wisdom Series',
    hook: "Some of life's most important lessons arrive in a single sentence.",
    body: 'On 1 January my fourth book goes live: The Wisdom Series. 81 reflections on strength, loyalty, time and legacy, each pairing a quote with the thinking behind it and a question to carry with you.',
    url: post('7542522731762937856'),
  },
  {
    date: 'December 2026',
    topic: 'Smart Cities',
    hook: "Most cities buy the AI tool first. That's the mistake.",
    body: 'The four step playbook I give city leaders before they spend anything on AI permitting: start with one permit type, measure before you start, keep humans accountable, and fix the process before you buy the tool.',
    url: post('7542144795658440704'),
  },
];
