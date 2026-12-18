/* ==========================================================================
   04 — Journey (Visual Editorial Timeline)
   ========================================================================== */

export const JOURNEY_META = {
  sectionNumber: '04',
  sectionLabel: '04 / JOURNEY',
  heading: 'THE JOURNEY SO FAR',
  intro:
    'From undergraduate foundations in AI & Data Science to international assemblies, early professional work, campus stages, and applied AI engineering.',
};

export const JOURNEY_MILESTONES = [
  {
    year: '2022',
    title: 'Started B.Tech in Artificial Intelligence & Data Science',
    description:
      'Built computer science and mathematical foundations across programming, data structures, databases, and statistical reasoning.',
    current: false,
    visual: null,
  },
  {
    year: '2024',
    title: 'ITU-WTSA & First Professional Step',
    subtitle: 'SELECTED AMONG TOP STUDENTS FROM SATI · GEMA TECHNOLOGIES',
    description:
      'Selected among the top students from SATI to attend ITU-WTSA in New Delhi, and gained my first paid professional experience at Gema Technologies.',
    current: false,
    visual: {
      src: '/itu-wtsa/IMG-20241017-WA0077.jpg',
      alt: 'ITU-WTSA New Delhi 2024 at Bharat Mandapam',
      frameMeta: 'BHARAT MANDAPAM · NEW DELHI',
      aspectRatio: '4 / 3',
      objectPosition: '50% 50%',
      fit: 'cover',
      tone: 'sage',
      overlap: true,
    },
  },
  {
    year: '2025',
    title: 'Stages, Hackathons, AI Projects & Joining ART',
    description:
      'Anchored major college stages, experimented across AI systems, and joined Abstinent Research and Technology (ART) during my final semester as a Data Science Intern.',
    current: false,
    visual: {
      src: '/stage/WhatsApp%20Image%202026-12-17%20at%2020.25.58.jpeg',
      alt: 'Sakshi Tiwari anchoring Samrat Utsav 2025 on stage',
      frameMeta: 'SAMRAT UTSAV 2025',
      aspectRatio: '4 / 5',
      objectPosition: '45% 20%',
      fit: 'cover',
      tone: 'warm',
      overlap: false,
    },
  },
  {
    year: '2026',
    title: 'AI ENGINEER — APPLIED AI & SYSTEMS',
    description:
      'Progressed into an AI Engineer role at ART — working across RAG systems, LLM fine-tuning, evaluation, reinforcement learning workflows, and testing.',
    current: true,
    visual: null,
  },
];
