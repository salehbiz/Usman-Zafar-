// Awards, honours and certificates, from the Executive Advisory Portfolio (Dec 2026).
// Images live in /public/awards.

export interface AwardItem {
  title: string;
  description: string;
  year?: string;
  issuer?: string;
  image: string;
}

const img = (name: string) => `/awards/${name}.webp`;

export const AWARDS: AwardItem[] = [
  { year: '2019', title: '51 Most Impactful Smart Cities Leaders – Global Listing', description: 'Recognising influential contributions to Smart City development and sustainable digital transformation.', image: img('award-01') },
  { year: '2022', title: 'Leading Global Advisor of the Year – PRIME Awards', description: 'Recognising excellence in global advisory leadership and transformative strategic impact.', image: img('award-02') },
  { year: '2017', title: 'Abu Dhabi Chamber SME Excellence Recognition', description: 'Honouring contributions to SME development and economic advancement.', image: img('award-03') },
  { year: '2019', title: 'Young Achiever Award – GCC Leadership Awards', description: 'Celebrating outstanding leadership potential and early career achievements.', image: img('award-04') },
  { title: 'Outstanding Global Leadership Award', description: 'Awarded for influential global leadership and contributions to international development.', image: img('award-05') },
  { title: 'Federal Authority for Identity & Citizenship Appreciation Award', description: 'For supporting national digital transformation and leading public-sector innovation.', image: img('award-06') },
  { title: 'HCT Dubai – Industry Contribution Recognition', description: 'Acknowledging leadership in academic–industry innovation partnerships.', image: img('award-07') },
  { title: 'Professional Doctorate Award – European International University', description: 'Conferred for academic excellence and global leadership in international trade and business.', image: img('award-08') },
  { year: '2022', title: 'Global Achievers Award', description: 'Recognising outstanding global leadership, business excellence and impact as Chairman of World Business Hub (WBH).', image: img('award-09') },
  { title: 'HYGEAR Corporate Recognition Award', description: 'Awarded for strategic advisory support and contribution to fitness technology innovation.', image: img('award-10') },
  { year: '2016', title: 'Manipal University – Industry Expertise Award', description: 'For expert contributions to innovation, collaboration and technology leadership.', image: img('award-11') },
  { title: 'PITB Government Recognition Award', description: 'Awarded by the Punjab IT Board for contributions to national-level digital transformation.', image: img('award-12') },
  { year: '2013', title: 'Ajman International Export Development Recognition', description: 'Honouring insights into economic development, export growth and trade innovation.', image: img('award-13') },
  { year: '2018', title: 'Future IT Summit – Moderator Appreciation Award', description: 'Recognising leadership in moderating major industry panels on technology and innovation.', image: img('award-14') },
  { title: 'News Time HD TV Smart City Contribution Award', description: 'For outstanding contributions to national Smart City initiatives.', image: img('award-15') },
  { title: 'PRIME Awards Certificate of Achievement', description: 'Certifying excellence in global advisory leadership.', image: img('award-16') },
  { title: 'PRIME Awards Asia – Guest of Honour Recognition', description: 'Celebrating distinguished presence and leadership contributions in Asia.', image: img('award-17') },
];

export const INTERNATIONAL_HONOURS: AwardItem[] = [
  { year: 'Nov 2025', title: 'Global Advisory Distinguished Guest Honouree', issuer: 'The International Prime Awards · Global Edition 2025, Dubai', description: 'Honoured at the global edition of the International Prime Awards in Dubai.', image: img('honour-01') },
  { year: 'Jan 2025', title: 'Guest of Honour & Keynote Speaker', issuer: 'International Prime Awards Global 2024 · Bangkok', description: 'Invited to address the international awards gala in Bangkok, Thailand.', image: img('honour-02') },
  { year: 'Aug 2024', title: 'Guest of Honour & Keynote Speaker', issuer: 'International Prime Awards Africa 2024 · Dubai', description: 'Distinguished guest and keynote at the Africa edition of the awards.', image: img('honour-03') },
  { year: 'Feb 2024', title: 'Lifetime Achievement Award nominee', issuer: 'Global.INC · Night of Stars, Ahmedabad', description: 'Nominated at the Global.INC Lifetime Achievement Awards gala.', image: img('honour-04') },
  { year: 'Feb 2024', title: 'Certificate of Nomination · Business Excellence Award', issuer: 'Global.INC · Night of the Stars, Ahmedabad', description: 'Nominated for exceptional leadership impact and outstanding professional performance.', image: img('honour-05') },
  { year: 'Nov 2022', title: 'Lifetime Achievement Award in Business Development', issuer: 'PACI Summits · Sustainability & Investment Summit, Seychelles', description: 'Invited as VIP guest to receive the award, under the patronage of the President of the Seychelles.', image: img('honour-06') },
  { year: '2022', title: 'Business Excellence Award', issuer: 'Baloch Royals Investment · Investors Meetup, Dubai', description: 'Recognised at the Investors Meetup & Business Excellence Awards.', image: img('honour-07') },
  { year: 'Apr 2021', title: 'Doctorate of Excellence', issuer: 'ICONS Films & Awards · Dubai', description: 'Conferred at the ICONS awards ceremony in Dubai.', image: img('honour-08') },
  { year: 'Mar 2021', title: 'Innovation in Public Sector Award', issuer: 'International Innovation & Wisdom Awards (IIAWA) · Dubai', description: 'Presented at Address Dubai Marina, 31 March 2021.', image: img('honour-09') },
  { year: '2021', title: 'International Humanitarian Award', issuer: 'Moyurpongkhi Foundation · Bangladesh', description: 'For outstanding contribution to humanity work and social service.', image: img('honour-10') },
];

export const CERTIFICATES: AwardItem[] = [
  { year: '2024', issuer: 'Federal Authority for Identity, Citizenship, Customs & Port Security', title: 'Certificate of Appreciation · Zero Bureaucracy Charter review', description: '', image: img('cert-01') },
  { year: '2023', issuer: 'European International University, Paris', title: 'Professional Doctorate in International Trade & Business: acceptance letter', description: '', image: img('cert-02') },
  { year: '2023', issuer: 'Higher Colleges of Technology · Innovation Month', title: 'Appreciation · Expert talk on Technology Transformation & Future Smart Cities', description: '', image: img('cert-03') },
  { year: '2022', issuer: 'Higher Colleges of Technology', title: 'Certificate of Appreciation · Industry Advisory Committee Member', description: '', image: img('cert-04') },
  { year: '2021', issuer: 'Higher Colleges of Technology', title: 'Certificate of Appreciation · Industry Advisory Committee, 2020–2021', description: '', image: img('cert-05') },
  { year: '2021', issuer: 'Moyurpongkhi Foundation', title: 'Certificate of Peace Ambassador', description: '', image: img('cert-06') },
  { year: '2019', issuer: '51 Most Impactful Smart Cities Leaders', title: 'Recognised among the world’s top smart cities leaders', description: '', image: img('cert-07') },
  { year: '2019', issuer: 'GCC Leadership Awards', title: 'Young Achiever Award', description: '', image: img('cert-08') },
  { year: '2019', issuer: '8th International Smart City Conference & Expo', title: 'Smart City Expo Award · Leading Smart City Expert in the Region', description: '', image: img('cert-09') },
  { year: 'Honoris causa', issuer: 'European Digital University (USA)', title: 'Doctor of Excellence · 4th Industrial Revolution Evangelist', description: '', image: img('cert-10') },
  { year: '2018', issuer: 'Locus Chain Foundation', title: 'Appreciation · Launch of the Locus Chain Foundation, Dubai World Trade Centre', description: '', image: img('cert-11') },
  { year: '2017', issuer: 'Al Ain SME Forum & Exhibition', title: 'Certificate of Appreciation', description: '', image: img('cert-12') },
  { year: '2015', issuer: 'Pakistan Engineers Forum, Qatar', title: 'Certificate of Appreciation · Keynote, Seminar on Smart Cities e-Governance', description: '', image: img('cert-13') },
  { year: '2013', issuer: 'Ajman Chamber of Commerce & Industry', title: 'Appreciation · Ajman International Export Development Conference', description: '', image: img('cert-14') },
  { year: '2013', issuer: 'eGovernment Institute', title: 'Certificate of Attendance · Speaker', description: '', image: img('cert-15') },
  { year: '2011', issuer: 'Datamatix', title: 'Certificate · Speaker, Datamatix GITEX Conference 2011', description: '', image: img('cert-16') },
  { year: '2011', issuer: 'eGovernment Institute', title: 'Speaker · eGovernment Programme in Judicial Legislation', description: '', image: img('cert-17') },
  { year: '2011', issuer: 'Dubai Courts', title: 'Certificate of Appreciation · eNotary Conference: the Dubai Courts’ Achievements', description: '', image: img('cert-18') },
  { year: '2011', issuer: 'Datamatix', title: 'Certificate · Speaker, 17th GCC eGovernment & eServices Conference', description: '', image: img('cert-19') },
  { year: '2011', issuer: 'Datamatix', title: 'Certificate · Speaker, 3rd GCC Police & Army Leadership Conference', description: '', image: img('cert-20') },
  { year: '2010', issuer: 'Ajman University of Science & Technology', title: 'Certificate of Appreciation · Women & e-Learning workshop', description: '', image: img('cert-21') },
  { year: '2008', issuer: 'Government of Dubai · GITEX 2008', title: 'Certificate of Thanks', description: '', image: img('cert-22') },
  { year: '2007', issuer: 'Australian Computer Society', title: 'Membership Certificate · Elected Companion', description: '', image: img('cert-23') },
  { year: '2004', issuer: 'World Intellectual Property Organization (WIPO)', title: 'Certificate · Arab Regional Conference on Teaching Intellectual Property Law', description: '', image: img('cert-24') },
];
