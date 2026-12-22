// Media & press content, from the Executive Advisory Portfolio (Dec 2026).
// Images live in /public/media.

export interface MediaFeature {
  outlet: string;
  date: string;
  title: string;
  image: string;
}

export interface MediaItem {
  date: string;
  outlet: string;
  title: string;
  image: string;
}

export const MAGAZINE_FEATURES: MediaFeature[] = [
  {
    outlet: 'TechPulse Middle East & Africa',
    date: 'December 2026',
    title: 'Opinion: Meridian Ventures brings AI agents to higher education',
    image: '/media/feature-2.webp',
  },
  {
    outlet: 'Business Minds Media',
    date: '2026',
    title: 'Outstanding Leaders in Management & Consulting 2026: 8-page feature',
    image: '/media/feature-1.webp',
  },
  {
    outlet: 'Echo X Magazine',
    date: 'March 2026',
    title: 'Cover and interview: Voices & Vision',
    image: '/media/feature-3.webp',
  },
  {
    outlet: 'CXO Global Forum',
    date: 'January 2026',
    title: 'Expert insight: the $2.25 trillion urban imperative, why smart cities need public-private partnership',
    image: '/media/feature-4.webp',
  },
];

export const ANNOUNCEMENTS: MediaItem[] = [
  { outlet: 'The Shadow C-Suite', date: '2026', title: 'Joined as Advisor to the Board', image: '/media/appt-shadow-csuite.webp' },
  { outlet: 'Meridian Ventures', date: 'Oct 2026', title: 'Joined the Advisory Board as Senior Board Advisor', image: '/media/appt-meridian.webp' },
  { outlet: 'AI Without Borders Network', date: '', title: 'Joined the Global Advisory Council', image: '/media/appt-1.webp' },
  { outlet: 'LetsFame', date: '', title: 'Joined the Advisory Board', image: '/media/appt-2.webp' },
  { outlet: 'International Prime Awards', date: 'Jan 2025', title: 'Guest of Honour & Keynote Speaker, Bangkok', image: '/media/appt-4.webp' },
  { outlet: 'Bizmoni', date: 'Jan 2025', title: 'Speaker & panelist, AI superapp launch', image: '/media/appt-5.webp' },
  { outlet: 'BELOBABA', date: 'Oct 2022', title: 'New Business Director & Advisory Board, EMEA expansion', image: '/media/appt-3.webp' },
];

export const PRESS_ARCHIVE: MediaItem[] = [
  { date: 'Feb 2026', outlet: 'Press release · World Business Hub', title: 'AI University and US$20M “AI City” in Pakistan, announced with Shahid Munir Gondal in Lahore' },
  { date: 'Jul 2025', outlet: 'Eswatini press', title: 'Investor to spearhead E50bn eco-city: WBH’s role in a national-scale initiative with the Kingdom of Eswatini' },
  { date: '2025', outlet: 'The CxO Talk', title: 'Interview: Dr. Usman Zafar in conversation on CxO Global Forum' },
  { date: 'Feb 2024', outlet: 'Education View (USA)', title: 'C-Suite Mastery: profiles of elite executive coaches, featuring Dr. Usman Zafar' },
  { date: '2023', outlet: 'Passion Vista', title: 'Recognised among the MEN Leaders 2023, Executive Chairman, World Business Hub' },
  { date: 'Apr 2022', outlet: 'DigitalTech Media, MEA & APAC', title: 'Cover story: data privacy, a growing business priority (GDPR and e-Privacy enforcement)' },
  { date: 'Feb 2014', outlet: 'Arabian Computer News', title: 'By Dr. Usman Zafar, Country Manager, ]init[: utilising mobile technologies in the public sector' },
  { date: 'Oct 2013', outlet: 'Al Bawaba Business', title: ']init[ provides solutions for e-government initiatives' },
  { date: 'Oct 2013', outlet: 'The Gulf Today', title: 'Technology connects the world: ]init[ at GITEX Technology Week' },
  { date: '2011', outlet: '17th GCC eGovernment Conference', title: 'Conference coverage and speaker feature' },
  { date: 'Oct 2010', outlet: 'GITEX 2010', title: 'Al Taqnyah at GITEX Technology Week' },
  { date: 'Aug 2010', outlet: 'Arabian Reseller', title: 'Preparing for growth: interview with Dr. Usman Zafar, MD of Al Taqnyah Business Solutions' },
  { date: 'Dec 2009', outlet: 'ACN', title: 'View from the channel: interview with Dr. Usman Zafar' },
  { date: 'Nov 2009', outlet: 'Network Middle East', title: 'Team Talk: building and maintaining motivation in a recession-proof IT department' },
  { date: 'Oct 2009', outlet: 'Emirates Business 24/7', title: 'Dubai Courts to launch e-notary services' },
  { date: 'Aug 2009', outlet: 'Gulf News', title: 'Dubai Courts to implement e-notary public service soon' },
  { date: 'Aug 2009', outlet: 'ACN', title: 'Catch me if you can: feature on Al Taqnyah' },
  { date: '2009', outlet: 'Channel Middle East', title: 'Court date for UAE integrator: Al Taqnyah and the Dubai Courts eNotary system' },
  { date: 'Oct 2008', outlet: 'Emirates Business 24/7 · Arabic press', title: 'GITEX 2008: two new initiatives by Dubai eGovernment' },
  { date: '2008', outlet: 'Arabian Reseller · Network World ME', title: 'ARMS Group launches Al Taqnyah Business Solutions' },
  { date: '2008', outlet: 'Reseller World · Computer News ME', title: 'Getting a move on: Al Taqnyah makes significant strides' },
  { date: '2008', outlet: 'Network World Middle East', title: 'Moving forward: Al Taqnyah launch feature' },
  { date: 'Apr 2005', outlet: 'Dubai Times', title: 'Mobile technology holds promise' },
].map((item, i) => ({ ...item, image: `/media/press-${String(i + 1).padStart(2, '0')}.webp` }));
