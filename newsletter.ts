// The Execution Brief: Dr. Usman Zafar's weekly newsletter.
// To switch email sign-ups to Kit, paste the numeric form ID from Kit
// (Grow > Landing Pages & Forms > your form > Embed) into KIT_FORM_ID.
// Until then, the email form opens a pre-filled email to SENDER_EMAIL.

export const NEWSLETTER = {
  name: 'The Execution Brief',
  path: '/execution-brief',
  tagline: 'One idea, three board questions and the execution gaps in AI, cities and digital sovereignty.',
  frequency: 'Weekly, every Friday',
  subscribers: '2,600+',
  linkedinUrl: 'https://www.linkedin.com/newsletters/7537156468182118400/',
  senderEmail: 'advisor@usmanzafar.com',
  KIT_FORM_ID: '',
};

export interface Edition {
  number: number;
  title: string;
  date: string; // ISO yyyy-mm-dd
  summary: string;
  url: string;
}

// Newest first. Add each new edition at the top after it goes out on LinkedIn.
export const EDITIONS: Edition[] = [
  {
    number: 2,
    title: "Why Cities Are Banning Robotaxis (Waymo's Biggest Problem)",
    date: '2026-12-18',
    summary: 'The technology did not fail; the permission did. Driverless rides have scaled faster than the rules, and the backlash now facing robotaxis is a warning for every organisation putting AI into the real world.',
    url: 'https://www.linkedin.com/pulse/why-cities-banning-robotaxis-waymos-biggest-problem-dr-usman-zafar-fwd7f',
  },
  {
    number: 1,
    title: 'Every Flight Maps Your City. Who Owns That Data?',
    date: '2026-12-12',
    summary: 'Air taxis are moving from pitch deck to service. Each flight builds a live 3D map of the city below it, and almost nobody is asking who owns that data.',
    url: 'https://www.linkedin.com/pulse/every-flight-maps-your-city-who-owns-data-dr-usman-zafar-gnfvf',
  },
];
