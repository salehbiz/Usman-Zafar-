// Most-read recent LinkedIn posts by Dr. Usman Zafar, shown on the Insights page.
// To update: replace with the latest top posts (text as posted, hashtags removed). Last updated 2 Jan 2027.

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
    topic: 'AI for SMEs',
    hook: "Most SMEs don't need an AI strategy. They need one problem solved well.",
    body: 'Pick one costly, repetitive process. Measure it before you touch it. Pilot one tool for 30 days. Keep what pays back and drop what does not. No jargon, no six figure budgets: just decisions you can make this quarter.',
    url: post('7541419903145349120'),
  },
  {
    date: 'December 2026',
    topic: 'Smart Cities',
    hook: 'Most smart city contracts give the city a dashboard. The vendor gets the data.',
    body: 'I have sat in those procurement rooms across 20+ countries. The city keeps access rights. The vendor keeps processing rights, analytical rights and often the IP over the insights. Access means you can see your data. Processing means someone else decides what happens to it.',
    url: post('7544032297826619395'),
  },
  {
    date: 'December 2026',
    topic: 'AI Governance',
    hook: 'Most AI budgets are approved on a demo. Very few are approved on a decision.',
    body: 'Before your board signs off on the 2027 AI spend, ask seven questions. If management cannot answer them in writing, the budget is not ready.',
    url: post('7540696978146607106'),
  },
  {
    date: 'January 2027',
    topic: 'The Wisdom Series',
    hook: 'Some lessons take years to learn and one sentence to share.',
    body: 'Today my fourth book, The Wisdom Series, is live on Amazon. It holds 81 reflections on strength, loyalty, time and legacy, drawn from two decades in boardrooms, governments and city halls, each with a guided journal page. I wrote it for leaders who know that strategy is easy and character is the real work.',
    url: post('7544681334066253825'),
  },
  {
    date: 'December 2026',
    topic: 'Market Entry',
    hook: "Most companies don't fail to enter a new market because of the product. They fail in the first 90 days.",
    body: 'The wrong partner. The wrong regulator conversation. A launch plan built for the home market. Over 20+ years and 60+ board engagements, I have seen the same pattern. Market entry is not a marketing problem. It is an execution problem at C-level.',
    url: post('7543231947255496705'),
  },
];
