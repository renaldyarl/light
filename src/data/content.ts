// All page copy, numbers and team data. Copy is fixed: see CLAUDE.md "Content".

export type Tone = 'green' | 'gold' | 'blue' | 'red';

export interface NavLink {
  label: string;
  href: string;
}

export interface ChartBar {
  label: string;
  note?: string;
  value: number;
  tone: Tone;
}

export interface Insight {
  tone: Tone;
  figure: string;
  text: string;
  highlight?: string;
}

export interface Challenge {
  number: string;
  tone: Tone;
  title: string;
  text: string;
}

export interface InvolvementCard {
  tone: 'green' | 'gold' | 'blue';
  title: string;
  text: string;
  button: string;
}

export interface TeamMember {
  name: string;
  studentId: string;
}

export const skipLink = {
  label: 'Skip to main content',
  href: '#top',
};

const desktopNav: readonly NavLink[] = [
  { label: 'Makhanda Data', href: '#makhanda' },
  { label: 'Mission', href: '#mission' },
  { label: 'Four Challenges', href: '#challenges' },
  { label: 'Partners', href: '#partners' },
  { label: 'Research Team', href: '#team' },
];

const mobileNav: readonly NavLink[] = [
  { label: 'Makhanda Case Study', href: '#makhanda' },
  { label: 'Mission Statement', href: '#mission' },
  { label: 'Four Challenges', href: '#challenges' },
  { label: 'Partnerships', href: '#partners' },
  { label: 'Research Team', href: '#team' },
];

export const header = {
  homeLabel: 'LIGHT home',
  mainNavLabel: 'Main',
  mobileNavLabel: 'Mobile',
  desktopNav,
  mobileNav,
  cta: { label: 'Get Involved', href: '#involved' },
  themeToggleLabel: 'Toggle dark mode',
  menuButtonLabel: 'Open menu',
  installLabel: 'Install app',
};

export const hero = {
  eyebrow: 'Lesedi Initiative for Growth, Humanity and Transformation',
  heading: { before: 'Every Child Deserves the ', highlight: 'Light', after: ' of Education.' },
  body: 'LIGHT is a non-governmental organisation dedicated to combating educational inequality in South Africa, so that every child has access to quality education and equal opportunity.',
  primaryCta: { label: 'Explore the Data', href: '#makhanda' },
  secondaryCta: { label: 'Join the Light', href: '#involved' },
  emblemLabel: 'LIGHT emblem: three children rising from an open book beneath a rising sun',
};

export const nationalStat = {
  value: 81,
  label: 'PIRLS 2021 National Benchmark',
  text: {
    before: 'of Grade 4 learners in South Africa were ',
    underline: 'unable to read for meaning',
    middle: ' in 2021 (only ',
    strong: '19%',
    after: ' could read for meaning).',
  },
  priority: 'Improving foundational literacy is our foremost priority.',
};

const chartBars: readonly ChartBar[] = [
  { label: 'Makhanda’s wealthiest schools', value: 90, tone: 'green' },
  {
    label: 'Makhanda Grade 4s overall',
    note: '(More than 2x national avg)',
    value: 45,
    tone: 'blue',
  },
  { label: 'Makhanda’s no-fee schools', value: 35, tone: 'gold' },
  { label: 'South Africa overall (PIRLS 2021)', value: 19, tone: 'red' },
];

const insights: readonly Insight[] = [
  {
    tone: 'blue',
    figure: '45%',
    text: "of Makhanda's Grade 4s read for meaning, more than double the national 19%.",
  },
  {
    tone: 'gold',
    figure: '25% vs 51%',
    text: 'isiXhosa vs English-medium learners in no-fee schools.',
    highlight: 'Language matters too.',
  },
  {
    tone: 'green',
    figure: '4,300+',
    text: 'Grade 4 learners assessed since 2023. Every child counted.',
  },
];

export const makhanda = {
  eyebrow: 'Case Study · Makhanda, Eastern Cape',
  heading: { before: 'Same town. Two different ', highlight: 'futures.' },
  body: 'In Makhanda, where a child goes to school shapes whether they learn to read for meaning. Yet Makhanda also proves the crisis can be beaten through partnership between NGOs, universities, schools and government.',
  chart: {
    title: 'Who can read for meaning?',
    badge: 'Grade 4 Learners',
    bars: chartBars,
    sources:
      'Sources: PIRLS 2021; GADRA Education & Rhodes University Makhanda Grade 4 studies (2025–26); Mail & Guardian, Nov 2025.',
  },
  insightsLabel: 'What the Data Says',
  insights,
};

export const mission = {
  eyebrow: 'Mission Statement',
  heading: 'Closing the education gap, one child at a time.',
  lead: 'LIGHT is a non-governmental organisation dedicated to combating educational inequality in South Africa by ensuring that every child, regardless of socioeconomic background, geographical location or financial circumstances, has access to quality education and equal opportunities for personal development.',
  body: 'Recognising the enduring educational inequalities inherited from apartheid, LIGHT seeks to address the structural barriers that continue to disadvantage children from low-income households, particularly those in rural communities and under-resourced townships.',
  card: {
    eyebrow: 'Where LIGHT Stands',
    heading: 'Standing in the gap alongside communities.',
    text: 'LIGHT is an NGO that stands in the gap, backing communities where the system falls short and working alongside schools, universities, NGOs and government.',
    bullets: [
      'Reading programmes & volunteer tutoring',
      'Scholarships, supplies & transport',
      'Books, libraries & resources',
      'Pathways to university',
    ],
  },
};

const challengeItems: readonly Challenge[] = [
  {
    number: '01',
    tone: 'green',
    title: 'Literacy and Academic Development',
    text: 'Addressing South Africa’s literacy crisis through reading programmes, educational resources, volunteer tutoring and after-school learning initiatives.',
  },
  {
    number: '02',
    tone: 'gold',
    title: 'Equal Learning Environments',
    text: 'Reducing disparities between wealthy and disadvantaged schools by supporting improvements in classrooms, sanitation, electricity, clean water and access to essential educational infrastructure.',
  },
  {
    number: '03',
    tone: 'blue',
    title: 'Financial Accessibility',
    text: 'Reducing the financial burden on disadvantaged families through scholarships, school supplies, transportation assistance and educational support, ensuring that poverty does not determine a child’s educational opportunities.',
  },
  {
    number: '04',
    tone: 'red',
    title: 'Higher Education Opportunities',
    text: 'Bridging the gap between secondary and tertiary education through university application assistance, mentorship, scholarship guidance and financial support for students who aspire to higher education but lack the resources.',
  },
];

export const challenges = {
  eyebrow: 'Our Focus',
  heading: 'Four interconnected challenges',
  items: challengeItems,
};

export const partners = {
  eyebrow: 'Partnerships',
  heading: 'Stronger together',
  text: 'Through partnerships with local communities, educational institutions, government agencies and international organisations, LIGHT strives to create a more inclusive and equitable educational system.',
  chips: [
    'Local communities',
    'Educational institutions',
    'Government agencies',
    'International organisations',
  ],
};

export const belief = {
  quote: {
    before: '“Education should not be a privilege determined by wealth or birthplace, but a ',
    highlight: 'fundamental opportunity',
    after: ' available to every child.”',
  },
  sub: 'By illuminating the path to education, we aim to empower individuals, strengthen communities and transform the future of South Africa.',
};

const involvementCards: readonly InvolvementCard[] = [
  {
    tone: 'green',
    title: 'Volunteer',
    text: 'Share your time through tutoring, reading with a child, and joining after-school learning programmes.',
    button: 'Sign Up to Volunteer',
  },
  {
    tone: 'gold',
    title: 'Partner with us',
    text: 'Join communities, schools, agencies and organisations working together for equal education.',
    button: 'Become a Partner',
  },
  {
    tone: 'blue',
    title: 'Support a learner',
    text: 'Help fund scholarships, school supplies, transportation assistance and university access.',
    button: 'Support a Learner',
  },
];

export const involved = {
  eyebrow: 'Get Involved',
  heading: 'Help us light the way',
  text: 'Every reader, tutor, partner and supporter brings a child closer to a brighter future.',
  cards: involvementCards,
};

export const joinModal = {
  eyebrow: 'Join the Light',
  text: 'Leave your details below and our team will connect with you on how you can make a direct impact.',
  closeLabel: 'Close',
  fields: {
    name: { label: 'Full Name', placeholder: 'e.g. Thabo Mokoena' },
    contact: {
      label: 'Email or WhatsApp Number',
      placeholder: 'e.g. thabo@example.com or +27...',
    },
    message: {
      label: 'How would you like to help?',
      placeholder: 'Tell us about your interest in tutoring, partnering, or supporting learners...',
    },
  },
  submit: 'Submit Interest',
  success: {
    title: 'Thank you for joining the light!',
    // TODO(content): this is only true once a backend stores submissions (CLAUDE.md "Open questions" #2).
    text: 'We have recorded your interest. Together, we can ensure every child has access to quality education and equal opportunity.',
    done: 'Done',
  },
};

const teamMembers: readonly TeamMember[] = [
  { name: 'Romauli Alexis Emilia', studentId: '6092601061' },
  { name: 'Keiko Thabita Simanjuntak', studentId: '6092601187' },
  { name: 'Ravhael Rajib Chezar', studentId: '6092601206' },
  { name: 'Aditya Arka Mahacara', studentId: '6092601145' },
  { name: 'Jovan Juanito Abiel Simamora', studentId: '6092601115' },
  { name: 'Maukar, Stefany Lie', studentId: '6092601013' },
  { name: 'Asha Padma R. T.', studentId: '6092601028' },
  { name: 'Abyasa Billah Koshinara', studentId: '6092601081' },
  { name: 'Aurel Caroline Simandjuntak', studentId: '6092601137' },
];

export const team = {
  eyebrow: 'Research & Campaign Team',
  heading: 'Behind the LIGHT Initiative',
  text: 'Dedicated researchers and advocates working to illuminate educational inequality in South Africa.',
  members: teamMembers,
};

export const footer = {
  name: 'LIGHT',
  fullName: 'Lesedi Initiative for Growth, Humanity and Transformation',
  tagline: 'Every Child Deserves the Light of Education.',
  copyright: '© 2026 LIGHT. South Africa.',
};

export const updateToast = {
  message: 'New version available',
  action: 'Refresh',
  dismissLabel: 'Dismiss',
};
