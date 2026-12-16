export interface NavItem {
  label: string;
  href: string;
}

export interface ScheduleSlot {
  time: string;
  activity: string;
  description?: string;
  isBreak?: boolean;
}

export interface DivisionSchedule {
  id: 'rising-stars' | 'next-generation';
  label: string;
  ageRange: string;
  timeWindow: string;
  slots: ScheduleSlot[];
}

export type FaqCategory =
  | 'Program & Skill Levels'
  | 'Schedule, Location & Parent Viewing'
  | 'Registration, Pricing & Community Impact';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  bullets?: string[];
  note?: string;
}

export type CampSessionId = 'camp-2' | 'camp-1';

export interface CampSession {
  id: CampSessionId;
  label: string;
  tabLabel: string;
  dates: string;
  shortDates: string;
  time: string;
  eyebrow: string;
  headline: string;
  summary: string;
  ctaLabel: string;
  posterSrc: string;
  posterAlt: string;
  registrationFormUrl: string;
  availabilityNote: string;
}

export const CAMP_SESSIONS: readonly CampSession[] = [
  {
    id: 'camp-2',
    label: 'Second Camp',
    tabLabel: 'Camp 2 · Dec 28–31',
    dates: 'December 28 – December 31',
    shortDates: 'Dec 28–31',
    time: '9:00 AM – 12:00 PM',
    eyebrow: 'Due to Overwhelming Demand · Second Camp',
    headline: 'SECOND WINTER CAMP.',
    summary:
      'Added by overwhelming demand: four mornings (Dec 28–31 · 9:00 AM–12:00 PM) at Jungle Courts in Pickering for boys and girls aged 7–15—$125 total (4 days) with limited spots and proceeds supporting Play It Forward-Durham Outlook.',
    ctaLabel: 'Reserve Camp 2 Spot',
    posterSrc: '/assets/aistudio/image_daa6cd9b.png',
    posterAlt:
      'NextGen Basketball Academy Second Camp official poster — December 28–31, 9:00 AM–12:00 PM, $125 total at Jungle Courts Pickering',
    registrationFormUrl: 'https://forms.gle/p2SpfztMjrLPcMCRA',
    availabilityNote: 'New Session · Limited Spots',
  },
  {
    id: 'camp-1',
    label: 'Session 1',
    tabLabel: 'Camp 1 · Dec 21–24',
    dates: 'December 21 – December 24',
    shortDates: 'Dec 21–24',
    time: '9:00 AM – 12:00 PM',
    eyebrow: 'Original Session · Dec 21–24',
    headline: 'BASKETBALL WINTER CAMP.',
    summary:
      'Four supportive mornings (Dec 21–24 · 9:00 AM–12:00 PM) at Jungle Courts in Pickering for boys and girls aged 7–15 across Durham Region—$125 total registration with proceeds supporting Play It Forward-Durham Outlook.',
    ctaLabel: 'Reserve Camp 1 Spot',
    posterSrc: '/assets/aistudio/image_0260e8e6.png',
    posterAlt: 'NextGen Basketball Academy Basketball Winter Camp official poster — Dec 21–24',
    registrationFormUrl: 'https://forms.gle/2c77mAtb41YGPy3m6',
    availabilityNote: 'Session 1 · Dec 21–24',
  },
] as const;

export const PRIMARY_CAMP: CampSession = CAMP_SESSIONS[0];

export function getCampSessionById(id: CampSessionId): CampSession {
  return CAMP_SESSIONS.find((camp) => camp.id === id) ?? PRIMARY_CAMP;
}

export const ACADEMY_BRAND = {
  name: 'NEXTGEN',
  fullName: 'NextGen Basketball Academy',
  motto: 'Train · Develop · Compete',
  agesLabel: 'Ages 7–15 · Pickering & Durham Region',
  logoSrc: '/assets/aistudio/image_da931ea8.png',
  logoAlt: 'NextGen Basketball Academy official purple, gold, and charcoal crest',
  posterSrc: PRIMARY_CAMP.posterSrc,
  posterAlt: PRIMARY_CAMP.posterAlt,
  locationNote: 'Jungle Courts · Pickering & Durham Region',
  email: 'nextgenballacademy@gmail.com',
  phone: '289-943-4990',
  venue: 'Jungle Courts',
  address: '1420 Bayly St Unit 11, Pickering, ON L1W 3R3',
  campFee: '$125',
  siblingDiscount: '$15 off each additional sibling',
  communityPartner: 'Play It Forward-Durham Outlook',
  registrationFormUrl: PRIMARY_CAMP.registrationFormUrl,
  camp1RegistrationFormUrl: 'https://forms.gle/2c77mAtb41YGPy3m6',
  camp2RegistrationFormUrl: 'https://forms.gle/p2SpfztMjrLPcMCRA',
};

export const WINTER_CAMP_INFO = {
  title: 'Winter Break Basketball Camps',
  dates: 'Dec 28–31 (2nd Camp) & Dec 21–24 (Camp 1)',
  time: '9:00 AM – 12:00 PM',
  venue: 'Jungle Courts',
  address: '1420 Bayly St Unit 11, Pickering, ON L1W 3R3',
  ages: 'Ages 7–15 (Boys & Girls)',
  phone: '289-943-4990',
  feeInclusions: [
    'Full 4-day on-court instruction with certified/experienced coaches',
    'An official NextGen Basketball Academy t-shirt',
    'Day 1 & Final Day Skills Combine tracking',
    'An individualized End-of-Camp Player Report Card & Certificate of Completion',
    'Eligibility for daily "Player of the Day" awards and competition prizes',
  ],
};

export const TRAINING_SCHEDULES: DivisionSchedule[] = [
  {
    id: 'rising-stars',
    label: 'Rising Stars',
    ageRange: 'Ages 7–11',
    timeWindow: '9:00 AM – 12:00 PM',
    slots: [
      {
        time: '9:00 – 9:15 AM',
        activity: 'Warm-Up & Ball Handling',
        description: 'Dynamic stretches, movement exercises and basic dribbling to get players ready.',
      },
      {
        time: '9:15 – 9:45 AM',
        activity: 'Dribbling & Footwork',
        description: 'Crossover moves, cone drills, ball control and learning proper footwork.',
      },
      {
        time: '9:45 – 10:15 AM',
        activity: 'Shooting & Layups',
        description: 'Shooting form, close-range shots and practising right- and left-hand layups.',
      },
      {
        time: '10:15 – 10:25 AM',
        activity: 'Snack Break',
        isBreak: true,
      },
      {
        time: '10:25 – 10:55 AM',
        activity: 'Passing & Teamwork',
        description: 'Passing drills, communication and learning how to work together on the court.',
      },
      {
        time: '10:55 – 11:25 AM',
        activity: 'Basketball Skills & Drills',
        description: 'Defensive positioning, movement, coordination and basic game skills.',
      },
      {
        time: '11:25 – 11:35 AM',
        activity: 'Snack Break',
        isBreak: true,
      },
      {
        time: '11:35 – 11:55 AM',
        activity: 'Fun Games & Competitions',
        description: 'Shooting games, team challenges and fun basketball activities.',
      },
      {
        time: '11:55 AM – 12:00 PM',
        activity: 'Cool Down & Group Recap',
        description: 'Cool down, review skills learned and group huddle.',
      },
    ],
  },
  {
    id: 'next-generation',
    label: 'Next Generation',
    ageRange: 'Ages 12–15',
    timeWindow: '9:00 AM – 12:00 PM',
    slots: [
      {
        time: '9:00 – 9:15 AM',
        activity: 'Dynamic Warm-Up & Ball Handling',
        description: 'Movement preparation, dribbling activation and ball control exercises.',
      },
      {
        time: '9:15 – 9:45 AM',
        activity: 'Advanced Dribbling & Footwork',
        description: 'Combination moves, change of direction, creating space and attacking defenders.',
      },
      {
        time: '9:45 – 10:15 AM',
        activity: 'Shooting Mechanics & Finishing',
        description: 'Shooting consistency, catch-and-shoot drills, pull-ups and finishing around the rim.',
      },
      {
        time: '10:15 – 10:25 AM',
        activity: 'Snack Break',
        isBreak: true,
      },
      {
        time: '10:25 – 10:55 AM',
        activity: 'Game Situations & Decision Making',
        description: '1-on-1, 2-on-1 and 3-on-3 drills focusing on spacing and reading defenders.',
      },
      {
        time: '10:55 – 11:25 AM',
        activity: 'Advanced Skill Development',
        description: 'Defensive techniques, passing under pressure, offensive movement and individual skill work.',
      },
      {
        time: '11:25 – 11:35 AM',
        activity: 'Snack Break',
        isBreak: true,
      },
      {
        time: '11:35 – 11:55 AM',
        activity: 'Competitive Games & Challenges',
        description: 'Competitive shooting, small-sided games and basketball challenges.',
      },
      {
        time: '11:55 AM – 12:00 PM',
        activity: 'Cool Down & Group Recap',
        description: 'Cool down, review training takeaways and group huddle.',
      },
    ],
  },
];

export const MISSION_IMAGE = {
  src: '/src/assets/images/youth_camp_play_1796673396776.jpg',
  alt: 'Boys and girls aged 9 to 14 practicing small-sided basketball drills and chest passes in purple and gold shirts while an encouraging coach watches from the sideline',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Our Mission', href: '#mission' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '/contact' },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  'Program & Skill Levels',
  'Schedule, Location & Parent Viewing',
  'Registration, Pricing & Community Impact',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'ages-skill-levels',
    category: 'Program & Skill Levels',
    question: 'What ages and skill levels can join the camp?',
    answer:
      'Both Winter Break Camp sessions (Second Camp Dec 28–31 and Session 1 Dec 21–24) are open to boys and girls aged 7 to 15 of all skill levels—from complete beginners picking up a basketball for the first time to competitive Rep and House League players looking to sharpen their game.',
  },
  {
    id: 'court-grouping',
    category: 'Program & Skill Levels',
    question: 'How are players grouped on the court?',
    answer:
      'Athletes are separated into two age divisions—Foundations (Ages 7–11) and Development & IQ (Ages 12–15)—and further grouped during drills by skill level so every player is appropriately challenged and supported.',
  },
  {
    id: 'coach-ratio',
    category: 'Program & Skill Levels',
    question: 'What is the coach-to-player ratio?',
    answer:
      'We strictly cap each session at 12–20 athletes to maintain an approximate 1:5 coach-to-player ratio, ensuring high repetitions, individualized feedback, and hands-on instruction.',
  },
  {
    id: 'what-learned',
    category: 'Program & Skill Levels',
    question: 'What will my child learn during the camp?',
    answer:
      'Every session combines high-rep skill development with live, small-sided competitive play (1v1, 3v3, and 4v4). Players work on ball-handling under pressure, shooting mechanics, footwork, finishing at the rim, defensive positioning, and basketball IQ—bookended by a Day 1 and Final Day Skills Combine to track measurable progress.',
  },
  {
    id: 'location-times',
    category: 'Schedule, Location & Parent Viewing',
    question: 'Where are the camps held, and what are the dates and times?',
    answer:
      'All sessions take place at Jungle Courts in Pickering from 9:00 AM to 12:00 PM across two 4-day Winter Break options:',
    bullets: [
      'Second Camp (New Session): December 28 – 31 · 9:00 AM – 12:00 PM',
      'Session 1 (Original Camp): December 21 – 24 · 9:00 AM – 12:00 PM',
      'Divisions: Foundations (Ages 7–11) & Development & IQ (Ages 12–15)',
    ],
    note: 'Exact court arrival details for your selected camp are confirmed in your welcome email prior to Day 1.',
  },
  {
    id: 'parent-viewing',
    category: 'Schedule, Location & Parent Viewing',
    question: 'Can parents stay and watch, or is it drop-off only?',
    answer:
      'Either works! Parents are welcome to drop their children off (with quick sign-in/sign-out at the door) or stay and watch from the bleachers located on either end of the courts.',
  },
  {
    id: 'what-to-bring',
    category: 'Schedule, Location & Parent Viewing',
    question: 'What should my child bring each day?',
    answer:
      'Please send your child in athletic shorts/sweatpants with clean, non-marking indoor basketball or athletic shoes (no outdoor boots or wet shoes on the court), a labeled water bottle, and any necessary personal medical items (such as an inhaler or EpiPen). We provide all basketballs and training equipment.',
  },
  {
    id: 'fee-included',
    category: 'Registration, Pricing & Community Impact',
    question: 'What is included in the $125 registration fee?',
    answer: 'Your $125 registration includes:',
    bullets: WINTER_CAMP_INFO.feeInclusions,
  },
  {
    id: 'community-impact',
    category: 'Registration, Pricing & Community Impact',
    question: 'How does NextGen give back to the community?',
    answer:
      'Community mentorship is at the core of what we do—a portion of all registration proceeds is donated directly to Play It Forward-Durham Outlook to help remove financial barriers for local youth athletes.',
  },
  {
    id: 'complete-registration',
    category: 'Registration, Pricing & Community Impact',
    question: 'How do I complete registration and secure my child\'s spot?',
    answer:
      'Choose your preferred camp session (Second Camp Dec 28–31 or Session 1 Dec 21–24), fill out its registration form, and send your $125 e-Transfer to nextgenballacademy@gmail.com with your child\'s full name, age division, and camp dates in the message line. Because spots are strictly capped, registration is confirmed on a first-come, first-served basis once payment is received.',
  },
  {
    id: 'refund-policy',
    category: 'Registration, Pricing & Community Impact',
    question: 'What is your refund or cancellation policy?',
    answer:
      'Full refunds (minus any third-party processing fees, if applicable) are available up to 7 days prior to the start of camp. Within 7 days of camp, credits can be applied toward a future NextGen Basketball Academy session or transferred to a sibling.',
  },
  {
    id: 'sibling-discount',
    category: 'Registration, Pricing & Community Impact',
    question: 'Do you offer sibling discounts?',
    answer:
      'Yes! Families registering two or more children in the same household receive $15 off each additional sibling registration.',
  },
];
