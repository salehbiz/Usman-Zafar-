// The Execution Brief: Dr. Usman Zafar's weekly newsletter.
// Email sign-ups go to the Kit form named in KIT_FORM_ID (Kit > Landing pages & forms > Forms).
// If KIT_FORM_ID is emptied, the form falls back to opening a pre-filled email to senderEmail.

export const NEWSLETTER = {
  name: 'The Execution Brief',
  path: '/execution-brief',
  tagline: 'One idea, three board questions and the execution gaps in AI, cities and digital sovereignty.',
  frequency: 'Weekly',
  subscribers: '3,000+',
  linkedinUrl: 'https://www.linkedin.com/newsletters/7537156468182118400/',
  senderEmail: 'advisor@usmanzafar.com',
  KIT_FORM_ID: '10357810', // Kit form "The Execution Brief"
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
    number: 4,
    title: 'The City Gets a Dashboard. The Vendor Gets the City.',
    date: '2027-01-02',
    summary: 'Smart city contracts usually leave the city with access to its data and the vendor with the rights to process it and own the insights. Three questions to settle ownership, exit and audit before you sign.',
    url: 'https://www.linkedin.com/pulse/city-gets-dashboard-vendor-dr-usman-zafar-gpghf',
  },
  {
    number: 3,
    title: 'The 2027 Board Agenda',
    date: '2026-12-27',
    summary: 'Five decisions that will separate the boards that move from the boards that wait, starting with deciding on AI instead of piloting it, each with the one question to put to your board.',
    url: 'https://www.linkedin.com/pulse/2027-board-agenda-dr-usman-zafar-mehne',
  },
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
