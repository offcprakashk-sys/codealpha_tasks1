// ============================================================
//  EDIT YOUR DETAILS HERE
//  Everything shown on the website lives in this one file.
// ============================================================

export const profile = {
  name: 'PRAKASH K',
  firstName: 'PRAKASH',
  lastName: 'K',
  title: 'Computer Science Student | Developer | Creative Thinker',
  tagline: 'Developer. Creative Thinker. Lifelong Learner.',
  intro:
    'I am a Computer Science student at PSNACET who enjoys turning ideas into clean, working software. I build for the web with JavaScript, craft logic in Python and Java, and I am always learning something new.',
  college: 'PSNACET',
  email: 'kprakashksanjay@gmail.com',
  photo: '/assets/profile.png', // your profile photograph
};

export const about = {
  heading: 'Curious Mind. Practical Builder.',
  paragraphs: [
    'I am a Computer Science student at PSNACET with a genuine curiosity for how technology shapes the world around us. What started as an interest in how websites work has grown into a passion for building things myself — from small utility scripts to full web pages.',
    'I enjoy programming in Python and Java, and I love the craft of web development with HTML, CSS and JavaScript. Beyond code, I care about creative problem-solving: breaking a hard problem into small, solvable pieces is the most satisfying part of what I do.',
    'Outside the classroom, I am an active office bearer at the Rotaract Club of PSNACET, where I handle multimedia posting and design posters for events. Learning new technologies, tools and ideas is something I do every day — and I am only getting started.',
  ],
};

export type SkillGroup = {
  label: string;
  skills: { name: string; icon: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: 'Programming',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
    ],
  },
  {
    label: 'Web Development',
    skills: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    label: 'Database',
    skills: [{ name: 'SQL', icon: 'database' }],
  },
  {
    label: 'Tools',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
    ],
  },
];

export const featuredProject = {
  title: 'Smart IV Drips / Digital Case-Taking Project',
  description:
    'A healthcare-focused project that modernises how patient IV fluid monitoring and case-taking records are handled in clinical settings.',
  problem:
    'Traditional IV drip monitoring and paper-based case-taking are manual, error-prone and hard to track — nurses and doctors spend valuable time on repetitive checks and record keeping.',
  solution:
    'A digital system that tracks IV drip progress in real time and replaces paper case-taking with a structured, searchable digital record for caregivers.',
  technologies: ['Add the technologies you used', 'e.g. Python', 'e.g. JavaScript', 'e.g. SQL'],
  contribution:
    'Describe your role here — e.g. ideation, front-end development, data design, testing, documentation, presentation.',
  screenshot: '', // add an image path, e.g. /assets/project-shot.png
  github: '', // add your repository URL when ready
  live: '', // add your live demo URL when ready
};

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  github: string;
  live: string;
};

// Add more projects here later — they appear automatically in the Projects section.
export const moreProjects: Project[] = [];

export const achievement = {
  heading: 'Achievements & Recognition.',
  title: 'National-Level Hackathon — 4th Prize',
  eventName: 'Official event name — add it here', // TODO: add event name
  year: 'Year', // TODO: add year
  details:
    'Competed against teams from institutions across the country and secured 4th prize. Add your project details, team size, and what you built here.',
  certificate: '', // add a certificate image path, e.g. /assets/certificate.jpg
};

export const leadership = {
  heading: 'Leadership Beyond Technology.',
  club: 'Rotaract Club of PSNACET',
  position: 'Active Office Bearer',
  responsibility: 'Multimedia Posting',
  description:
    'As an active office bearer of the Rotaract Club of PSNACET, I handle multimedia posting — designing and publishing creative posters, event promotions and social media content for club activities and service projects.',
  galleryCaption: 'Posters, event promotions and creative designs will appear here.',
  // Add your poster/design images here, e.g. { src: '/assets/poster-1.png', title: 'Event poster' }
  gallery: [] as { src: string; title?: string }[],
};

export const certifications = {
  items: [
    {
      title: 'Technical certification — add it here',
      detail: 'Issuing organisation • Year',
      image: '', // e.g. /assets/cert-1.jpg
      link: '', // optional credential URL
    },
    {
      title: 'Workshop attended',
      detail: 'Workshop name • Year',
      image: '',
      link: '',
    },
    {
      title: 'Hackathon participation',
      detail: 'Event name • Year',
      image: '',
      link: '',
    },
    {
      title: 'Online course completed',
      detail: 'Platform • Year',
      image: '',
      link: '',
    },
  ],
};

export type SocialLink = {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'instagram' | 'mail';
};

export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/offcprakashk-sys',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/prakash-k-a55112364?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    icon: 'linkedin',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/ft.prxkaxh?gwpx=MTF0d2xzOWN3NmVqMg==',
    icon: 'instagram',
  },
  {
    label: 'Email',
    href: 'mailto:kprakashksanjay@gmail.com',
    icon: 'mail',
  },
  // Add more social links here later, e.g. { label: 'X', href: 'https://x.com/...', icon: 'x' }
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];
