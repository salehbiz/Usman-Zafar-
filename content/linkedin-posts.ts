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
    topic: 'Cybersecurity',
    hook: 'When OpenAI, Anthropic and Microsoft agree on something, boards should pay attention.',
    body: 'All three called for an urgent switch to advanced encryption. Data stolen today can be decrypted tomorrow. Most organisations do not even have an inventory of where their encryption lives. That is step one, and it is a leadership decision, not an IT ticket.',
    url: post('7535923628056629248'),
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
    topic: 'AI Infrastructure',
    hook: 'AI data centres just lost a free ride.',
    body: 'A new US law makes data centres pay their own grid delivery costs, and Austin paused new large data centres. Cities are no longer just hosting AI. They are negotiating with it. Every city leader needs three numbers before approving the next site: power, water and jobs created per megawatt.',
    url: post('7536286381367697408'),
  },
  {
    date: 'December 2026',
    topic: 'Resilience',
    hook: 'A smart city that cannot run offline is not smart. It is fragile.',
    body: 'Most resilience plans assume the network stays up. Very few test what happens when it doesn\u2019t. Five questions every city leader should ask before the next outage.',
    url: post('7538158338547609601'),
  },
  {
    date: 'December 2026',
    topic: 'Future of Work',
    hook: 'AI is getting the blame for a lot of layoffs it did not cause.',
    body: 'US employers cited AI in 21% of job cuts this year, yet an OECD study found only 9% of AI-adopting employers who cut staff said AI played a major role. Leaders who use AI as the excuse lose twice: they damage trust, and they miss the real productivity gain.',
    url: post('7537011163142873088'),
  },
];
