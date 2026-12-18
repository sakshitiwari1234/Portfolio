/* ==========================================================================
   02 — Technical Identity (3-Tier Unranked Typographic System)
   ========================================================================== */

export const TECHNICAL_META = {
  sectionNumber: '01',
  sectionLabel: '01 / TECHNICAL IDENTITY',
  heading: 'TECHNICAL IDENTITY',
  subheading:
    'Core tools, computer science fundamentals, and areas of practical exposure — organized by focus rather than arbitrary ratings.',
};

export const TECHNICAL_LEVELS = [
  {
    id: 'primary',
    index: '01',
    title: 'PRIMARY',
    caption: 'Daily working stack across AI, Generative AI, and backend engineering.',
    emphasis: 'primary',
    items: ['Python', 'LLMs', 'RAG', 'GenAI', 'Backend', 'Java'],
  },
  {
    id: 'foundation',
    index: '02',
    title: 'ENGINEERING FOUNDATION',
    caption: 'Core computer science principles that support reliable software.',
    emphasis: 'foundation',
    items: [
      'SQL',
      'DBMS',
      'Operating Systems',
      'OOPs',
      'Unix',
      'Computer Fundamentals',
    ],
  },
  {
    id: 'exposure',
    index: '03',
    title: 'ADDITIONAL EXPOSURE',
    caption: 'Adjacent areas explored through internships, builds, and active study.',
    emphasis: 'exposure',
    items: [
      'Data Engineering',
      'Cloud',
      'Machine Learning / Deep Learning',
      'Computer Vision',
      'AI Evaluation',
      'Agentic AI',
    ],
  },
];
