export const profile = {
  name: 'Quandiq Kalbaev',
  roles: ['AI Developer', 'Front-end Developer'],
  tagline: 'Developer passionate about front-end and AI development, learning something new every day.',
  location: 'Tashkent, Uzbekistan',
  email: 'quandiqkalbaev@gmail.com',
  telegram: 'https://t.me/quandiq',
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/quandiqkalbaev', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/quandiqkalbaev', icon: 'linkedin' },
  { label: 'Telegram', href: 'https://t.me/quandiq', icon: 'telegram' },
  { label: 'Email', href: 'mailto:quandiqkalbaev@gmail.com', icon: 'mail' },
] as const;

export type Job = {
  period: string;
  title: string;
  company: string;
  url?: string;
  location: string;
  points: string[];
  tech: string[];
};

export const experience: Job[] = [
  {
    period: 'Jun 2025 — Present',
    title: 'Web Developer',
    company: 'Civille',
    url: 'https://getciville.com',
    location: 'Remote',
    points: [
      'Built AI agent skills (Claude Code, MCP) that automate the website build pipeline.',
      'Developed 20+ custom WordPress websites, managing everything from initial setup to final launch.',
      'Optimized proprietary company plugins, improving performance and extending core functionality.',
      'Set up API integrations for lead tracking and data collection.',
      'Managed cloud infrastructure on AWS and handled DNS configurations across hosting platforms.',
      'Authored technical documentation for internal plugins and development workflows.',
    ],
    tech: ['Claude Code', 'MCP', 'AI agents', 'WordPress', 'PHP', 'MySQL', 'AWS'],
  },
  {
    period: 'Oct 2023 — Feb 2025',
    title: 'Web Developer',
    company: 'AX Technologies',
    url: 'https://uz.linkedin.com/company/ax-technology-uz',
    location: 'Tashkent',
    points: [
      'Delivered pixel-perfect, responsive layouts using HTML, SCSS and JavaScript with Webpack/Gulp.',
      'Engineered complex, high-performance animations and interactive UI elements using GSAP.',
      'Added interactive 3D models to web pages.',
      'Conducted code reviews and mentored junior developers.',
    ],
    tech: ['HTML', 'SCSS', 'JavaScript', 'GSAP', 'Webpack', 'Gulp', 'Git'],
  },
  {
    period: 'May 2023 — Oct 2023',
    title: 'Front-end Web Developer',
    company: 'Freelance',
    location: 'Remote',
    points: [
      'Built multi-page websites using HTML, CSS and JavaScript.',
      'WordPress integration and theme customization.',
      'Website deployment, domain management and ongoing maintenance.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'AI', items: ['Claude Code', 'AI agents', 'MCP', 'Prompt engineering', 'n8n'] },
  { group: 'Front-end', items: ['HTML5', 'CSS / SCSS', 'JavaScript', 'TypeScript', 'React', 'GSAP'] },
  { group: 'Back-end & CMS', items: ['PHP', 'WordPress', 'MySQL'] },
  { group: 'Tools & Cloud', items: ['Git', 'AWS (Route 53)', 'Figma', 'Jira', 'Webpack / Gulp'] },
];

export const education = {
  school: 'Tashkent University of Information Technologies',
  degree: 'Bachelor of Engineering in Software Engineering',
  period: 'Sep 2019 — Jun 2023',
};

export const languages = ['Russian — C1', 'Uzbek — C1', 'Kazakh — C1', 'English — B1'];
