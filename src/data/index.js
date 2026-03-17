// ── Navigation ───────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { to: '/',         label: 'Home',     end: true },
  { to: '/about',    label: 'About'               },
  { to: '/programs', label: 'Programs'             },
  { to: '/contact',  label: 'Contact'              },
]

// ── Home ─────────────────────────────────────────────────────────────────────

export const IMPACT_STATS = [
  { number: '500+', label: 'Children Supported' },
  { number: '4',    label: 'Core Programs'       },
  { number: '10',   label: 'Board Members'       },
  { number: '3+',   label: 'Communities Served'  },
]

export const WHY_WE_WORK = [
  { icon: '📉', title: 'Poverty & Inequality',    desc: 'Many children lack basic necessities — food, clothing, and safe shelter — making education nearly impossible.'     },
  { icon: '🚧', title: 'Gender Discrimination',   desc: 'Girls and boys face barriers including early marriage, gender-based violence, and unequal access to opportunity.' },
  { icon: '💭', title: 'Neglected Mental Health', desc: 'The psychological impact of poverty and trauma is rarely addressed, leaving children unable to thrive.'           },
]

// ── Programs ─────────────────────────────────────────────────────────────────

export const PROGRAMS = [
  {
    id: 'basic-needs',
    icon: '🍚',
    accentColor: 'terracotta',
    title: 'Basic Needs',
    subtitle: 'Food, Clothing & Essentials',
    summary: 'Ensuring children have the foundational security to focus on their education and personal development.',
    description: [
      'Children in underserved communities often face the challenge of going without the most basic necessities. Hunger, lack of proper clothing, and inadequate shelter create significant barriers to learning.',
      'Our Basic Needs program provides essential items such as food and clothing, ensuring children have the security needed to focus on education and personal growth.',
    ],
    activities: [
      'Regular food distribution programs',
      'Clothing drives and seasonal provisions',
      'Essential hygiene and sanitation kits',
      'Emergency support for families in crisis',
    ],
  },
  {
    id: 'empowerment',
    icon: '⭐',
    accentColor: 'gold',
    title: 'Child Empowerment',
    subtitle: 'Leadership, Mentorship & Protection',
    summary: 'Building leadership skills, confidence, and resilience that empower girls and boys to shape their own futures.',
    description: [
      'Children in underserved communities face unique social and economic barriers that can undermine their confidence and limit their aspirations.',
      'Through leadership training, mentorship, and personal safety workshops, we empower children to take control of their futures while tackling early marriage, gender-based violence, and education inequality.',
    ],
    activities: [
      'Leadership development workshops',
      'Mentorship matching with community role models',
      'Personal safety and rights education',
      'Anti-GBV advocacy and awareness programs',
      'Girls and boys empowerment camps',
    ],
  },
  {
    id: 'mental-health',
    icon: '🧠',
    accentColor: 'forest',
    title: 'Mental Health Support',
    subtitle: 'Counselling, Safe Spaces & Resilience',
    summary: 'Addressing the often-overlooked psychological dimensions of poverty and trauma to build emotional resilience.',
    description: [
      'Mental health is a crucial yet often neglected aspect of a child\'s development, particularly in communities affected by poverty and systemic inequality.',
      'We provide access to counselling and emotional support to ensure children can overcome trauma and build resilience through trained mental health professionals.',
    ],
    activities: [
      'One-on-one counselling sessions',
      'Group therapy and support circles',
      'Resilience and coping skills training',
      'Safe spaces for open expression',
      'Training for local educators and caregivers',
    ],
  },
  {
    id: 'education',
    icon: '📚',
    accentColor: 'brown',
    title: 'Education & Entrepreneurship',
    subtitle: 'Skills, Knowledge & Self-Reliance',
    summary: 'Providing access to quality education and vocational training that puts children on the path to self-reliance.',
    description: [
      'Education is the most powerful tool for breaking cycles of poverty. In many underserved communities, access to quality learning is limited or entirely out of reach.',
      'We also offer Green Business Training, equipping young people with knowledge and skills to thrive in environmentally sustainable businesses.',
    ],
    activities: [
      'Educational support and tutoring programs',
      'Vocational skills training for older youth',
      'Green Business Training curriculum',
      'Financial literacy workshops',
      'Entrepreneurship mentoring and support',
    ],
  },
]

// ── Donate ────────────────────────────────────────────────────────────────────

export const DONATION_PRESET_AMOUNTS = [10, 25, 50, 100, 250]

export const DONATION_PROGRAM_OPTIONS = [
  "Where it's needed most",
  'Basic Needs',
  'Child Empowerment',
  'Mental Health Support',
  'Education & Entrepreneurship',
]

export const DONATION_IMPACT_TIERS = [
  { min: 1,   max: 14,   icon: '🍽️', label: 'Provides a nutritious meal for 5 children'       },
  { min: 15,  max: 29,   icon: '👕', label: 'Supplies essential clothing for one child'        },
  { min: 30,  max: 74,   icon: '🧠', label: 'Funds a mental health counselling session'        },
  { min: 75,  max: 149,  icon: '📚', label: "Covers a month's worth of educational materials"  },
  { min: 150, max: 9999, icon: '🌟', label: 'Sponsors a full leadership empowerment workshop'  },
]

export const OTHER_GIVING_OPTIONS = [
  { icon: '🏢', title: 'Corporate CSR',      desc: "Sponsor a program as part of your company's CSR." },
  { icon: '🤝', title: 'In-Kind Donations',  desc: 'Clothing, food, school supplies, or equipment.'   },
  { icon: '🌐', title: 'Grant Partnerships', desc: 'Organizations with aligned missions are welcome.'  },
]

// ── Contact ───────────────────────────────────────────────────────────────────

export const CONTACT_INTEREST_OPTIONS = [
  'Donating',
  'Volunteering',
  'Corporate Partnership / CSR',
  'Grant or Funding Partnership',
  'General Inquiry',
  'Media / Press',
]

export const INVOLVEMENT_OPTIONS = [
  { icon: '💰', title: 'Donate',      desc: 'Any amount helps children access essentials, education, and support.' },
  { icon: '🙋', title: 'Volunteer',   desc: 'Lend your skills and time to our programs in the community.'         },
  { icon: '🤝', title: 'Partner',     desc: 'Join as a corporate sponsor or institutional partner.'               },
  { icon: '📢', title: 'Spread Word', desc: 'Share our mission and help us reach more supporters online.'         },
]

// ── About ─────────────────────────────────────────────────────────────────────

export const CORE_VALUES = [
  { icon: '🤝', title: 'Integrity',      desc: 'Transparent and accountable in everything we do.'                    },
  { icon: '❤️', title: 'Compassion',     desc: 'Serving with empathy and genuine care for every child.'              },
  { icon: '🌍', title: 'Community',      desc: 'Rooted in local knowledge and driven by community voices.'           },
  { icon: '♻️', title: 'Sustainability', desc: 'Building systems that outlast our direct involvement.'               },
  { icon: '⚖️', title: 'Equality',       desc: 'Championing equal opportunities regardless of gender or background.' },
  { icon: '💡', title: 'Innovation',     desc: 'Finding new solutions to persistent, systemic challenges.'           },
]

export const TEAM_MEMBERS = [
  { name: 'Mrs. Linda Effah Dennis',     role: 'Executive Director',    initial: 'L',  color: '#C4622D' },
  { name: 'Ruth Boaheney',               role: 'Program Coordinator',   initial: 'R',  color: '#D4A853' },
  { name: 'Gifty Agbenyefia',            role: 'Program Coordinator',   initial: 'G',  color: '#2D5A27' },
  { name: 'Volunteers & Mentors',        role: 'Community Delivery',    initial: 'V',  color: '#5C3D2E' },
  { name: 'Mental Health Professionals', role: 'Counselling & Training', initial: 'MH', color: '#2D5A27' },
]

export const APPROACH_STEPS = [
  { step: '01', title: 'Baseline Assessment',    desc: 'Understanding the unique needs of each community before designing programs.' },
  { step: '02', title: 'Program Implementation', desc: 'Deploying targeted, community-led programs across our four core pillars.'   },
  { step: '03', title: 'Ongoing Monitoring',     desc: 'Regular check-ins and data collection to track progress and adjust.'        },
  { step: '04', title: 'Impact Evaluation',      desc: 'Assessing long-term change and sharing results transparently.'              },
]

export const FUNDING_SOURCES = [
  { icon: '👥', title: 'Individual Donations',   desc: 'Direct contributions providing food, clothing, and educational materials.' },
  { icon: '🌐', title: 'Partner Grants',          desc: 'Partnerships with international organizations sharing our mission.'       },
  { icon: '🏢', title: 'Corporate Sponsorships', desc: 'CSR partnerships sponsoring specific programs or initiatives.'             },
]

// ── Footer ────────────────────────────────────────────────────────────────────

export const FOOTER_LINK_COLUMNS = [
  {
    heading: 'Quick Links',
    links: [
      { to: '/',         label: 'Home'        },
      { to: '/about',    label: 'About Us'     },
      { to: '/programs', label: 'Our Programs' },
      { to: '/donate',   label: 'Donate'       },
      { to: '/contact',  label: 'Contact'      },
    ],
  },
  {
    heading: 'Programs',
    links: [
      { to: '/programs#basic-needs',   label: 'Basic Needs'       },
      { to: '/programs#empowerment',   label: 'Child Empowerment' },
      { to: '/programs#mental-health', label: 'Mental Health'     },
      { to: '/programs#education',     label: 'Education'         },
    ],
  },
]