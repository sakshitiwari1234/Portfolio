/* ==========================================================================
   Site-Wide Copy, Navigation, Hero, Intro, ITU-WTSA, Currently, About, Closing
   ========================================================================== */

export const SITE_META = {
  name: 'SAKSHI TIWARI',
  displayName: 'Sakshi Tiwari',
  role: 'AI ENGINEER',
  year: '2026',
  navLinks: [
    { label: 'STACK', href: '#technical-identity' },
    { label: 'WORK', href: '#work' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'JOURNEY', href: '#journey' },
    { label: 'STAGE', href: '#stage' },
    { label: 'ITU-WTSA', href: '#itu-wtsa' },
    { label: 'ARCHIVE', href: '#archive' },
    { label: 'ABOUT', href: '#about' },
    { label: 'CONTACT', href: '#contact' },
  ],
};

export const HERO_DATA = {
  coverIssue: 'COVER · 2026',
  name: 'SAKSHI TIWARI',
  identityLine: 'AI ENGINEER · AI/ML · GENAI · LEARNER · SPEAKER',
  keywords: ['AI', 'BUILD', 'LEARN', 'EXPLORE', 'SPEAK', 'CREATE', 'GENAI'],
  stackedLines: [
    { text: 'BUILDING', style: 'upright' },
    { text: 'PRACTICAL', style: 'light' },
    { text: 'AI SYSTEMS.', style: 'italic' },
  ],
  statement:
    '“I’m building my path as an AI Engineer, continuously learning, experimenting, and growing across AI/ML and Generative AI — with the hope of using technology to create meaningful change.”',
  verticalTag: 'A DIGITAL RECORD OF BECOMING',
  scrollLabel: 'Scroll to explore',
  portrait: {
    src: '/hero/IMG_20241022_123823.jpg',
    alt: 'Editorial portrait of Sakshi Tiwari in New Delhi during ITU-WTSA 2024',
    placeholderLabel: '',
    frameMeta: '',
    aspectRatio: '3 / 4',
    objectPosition: '50% 24%',
    fit: 'cover',
    orientation: 'portrait',
    isCutout: false,
    year: '2026',
    focus: 'AI + BACKEND',
    location: 'INDIA',
    handNote: 'still learning.',
  },
};

export const INTRO_DATA = {
  sectionNumber: '00',
  sectionLabel: '00 / INTRODUCTION',
  lead: 'I enjoy building practical AI systems — experimenting across models, retrieval pipelines, and backend engineering to turn open-ended ideas into working software.',
  paragraphs: [
    'Through hands-on exposure to large language models, retrieval-augmented generation, and Generative AI, I am learning how real systems behave outside of notebooks — where evaluation, adaptability, and clean engineering matter just as much as the model itself.',
    'Alongside engineering, years of anchoring and public speaking on stage have shaped how I listen, translate complexity, and communicate clearly. Whether debugging a pipeline or understanding what a problem actually needs, I want to work on meaningful AI challenges and use technology to create positive change.',
  ],
};

export const CURRENTLY_DATA = {
  sectionNumber: '08',
  sectionLabel: '08 / CURRENTLY',
  heading: 'CURRENTLY CURIOUS ABOUT',
  caption: "Things I'm exploring, questioning, and getting better at.",
  groups: [
    {
      id: 'exploring',
      label: 'EXPLORING',
      items: [
        'Large Language Models',
        'Retrieval-Augmented Generation',
        'Agentic AI',
        'Generative AI',
        'AI Evaluation',
        'Computer Vision',
        'System Design',
      ],
    },
    {
      id: 'strengthening',
      label: 'STRENGTHENING',
      items: ['Backend Engineering', 'FastAPI', 'Java'],
    },
  ],
};

export const ABOUT_DATA = {
  sectionNumber: '09',
  sectionLabel: '09 / ABOUT',
  heading: 'BEYOND THE CODE',
  leadLine: "I'm still figuring things out. And I think that's part of the journey.",
  paragraphs: [
    "I'm building my path in AI through curiosity, experimentation, and a lot of learning along the way. I enjoy understanding how things work, building with what I learn, and slowly turning ideas into something useful.",
    'Technology interests me, but what matters more to me is what we choose to do with it. I want to work on problems where AI can genuinely make things better — while continuing to grow as an engineer and as a person.',
    "Beyond the technical side, I find myself equally drawn to communication, people, and the quiet discipline of showing up consistently. I'm learning to build not just a career, but a way of working and living that feels meaningful to me.",
  ],
  keywords: ['CURIOUS', 'LEARNING', 'BUILDING', 'COMMUNICATING', 'GROWING'],
  statement: 'Still learning. Still building.',
  photo: {
    src: '',
    alt: 'Candid personal photograph of Sakshi Tiwari',
    frameMeta: 'OFF THE CLOCK',
    aspectRatio: '5 / 4',
    handAnnotation: 'still learning.',
  },
};

export const CLOSING_DATA = {
  headingLines: ["LET'S BUILD", 'SOMETHING MEANINGFUL.'],
  supportingText:
    'Open to conversations, collaborations, opportunities, and interesting problems in AI.',
  links: [
    {
      id: 'email',
      label: 'EMAIL',
      display: 'sakchitiwari5817@gmail.com',
      href: 'mailto:sakchitiwari5817@gmail.com',
      external: false,
      arrow: '↗',
    },
    {
      id: 'github',
      label: 'GITHUB',
      display: 'GitHub',
      href: 'https://github.com/sakshitiwari1234',
      external: true,
      arrow: '↗',
    },
    {
      id: 'codolio',
      label: 'CODOLIO',
      display: 'Codolio',
      href: 'https://codolio.com/profile/AttO01H8',
      external: true,
      arrow: '↗',
    },
    {
      id: 'resume',
      label: 'RESUME',
      display: 'View Resume',
      /* Place your chosen resume PDF at public/resume.pdf and set href: '/resume.pdf' */
      href: '',
      external: true,
      arrow: '↗',
    },
    /* Add URLs below when available — items automatically appear once href is set */
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      display: 'LinkedIn',
      href: '',
      external: true,
      arrow: '↗',
    },
    {
      id: 'leetcode',
      label: 'LEETCODE',
      display: 'LeetCode',
      href: '',
      external: true,
      arrow: '↗',
    },
  ],
  signature: 'SAKSHI TIWARI · 2026',
  tagline: 'Built with curiosity.',
};
