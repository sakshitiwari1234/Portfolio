/* ==========================================================================
   03 — Selected Work
   Progression: Learning Systems (01) -> RAG & LLMs (02) ->
   Computer Vision (03) -> AI Visual Search (04)
   ========================================================================== */

export const SELECTED_WORK_META = {
  sectionNumber: '02',
  sectionLabel: '02 / WORK',
  heading: 'SELECTED WORK',
  subheading:
    'Explorations across learning systems, retrieval pipelines, computer vision, and AI search.',
};

export const PROJECTS = [
  {
    id: 'lexient',
    number: '01',
    title: 'LEXIENT',
    descriptor: 'AI-POWERED PERSONAL KNOWLEDGE WORKSPACE',
    layout: 'dominant',
    category: 'LEARNING SYSTEMS · GENAI',
    year: '',
    tech: ['Python', 'FastAPI', 'Hugging Face', 'FAISS', 'MongoDB'],
    summary:
      'An AI-powered learning workspace and second-brain system designed to turn study sources into clean summaries, concept maps, active recall, and a weekly knowledge timeline.',
    visualType: 'image',
    visual: {
      src: '/projects/lexient/lexient_04.png',
      alt: 'LEXIENT personal knowledge workspace interface showing daily digest, flashcards, concept map, and knowledge timeline',
      aspectRatio: '1901 / 882',
      objectPosition: '50% 50%',
      fit: 'contain',
      orientation: 'landscape',
      tone: 'warm',
    },
    gallery: [
      {
        src: '/projects/lexient/lexient_04.png',
        alt: 'LEXIENT landing workspace overview',
        caption: 'Workspace Overview',
        aspectRatio: '1901 / 882',
      },
      {
        src: '/projects/lexient/lexient_03.png',
        alt: 'LEXIENT summary and smart timeline V1 view',
        caption: 'Summaries & Smart Timeline',
        aspectRatio: '1877 / 910',
      },
      {
        src: '/projects/lexient/lexient_01.png',
        alt: 'LEXIENT weekly timeline activity view',
        caption: 'Weekly Timeline',
        aspectRatio: '1716 / 713',
      },
      {
        src: '/projects/lexient/leixeint_02.png',
        alt: 'LEXIENT login screen',
        caption: 'Authentication Screen',
        aspectRatio: '1812 / 776',
      },
    ],
    status:
      'Personal knowledge workspace combining summaries, concept mapping, and weekly recall timelines.',
    note: '',
    link: null,
  },
  {
    id: 'healthcare-rag',
    number: '02',
    title: 'HEALTHCARE RAG CHATBOT',
    descriptor: 'RETRIEVAL-AUGMENTED GENERATION · LOCAL LLM',
    layout: 'offset-right',
    category: 'RAG & LLMs',
    year: '',
    tech: ['RAG', 'Local LLM'],
    summary:
      'A retrieval-augmented generation (RAG) chatbot powered by a local LLM, structured around configurable model settings and document source ingestion.',
    visualType: 'image',
    visual: {
      src: '/projects/rag-chatbot/Screenshot%202026-12-17%20200610.png',
      alt: 'Healthcare RAG Chatbot interface showing LLM configuration and document source controls',
      aspectRatio: '645 / 217',
      objectPosition: '50% 50%',
      fit: 'contain',
      orientation: 'landscape',
      tone: 'stone',
    },
    status: '',
    note: '',
    link: null,
  },
  {
    id: 'ai-real-eye',
    number: '03',
    title: 'AI REAL EYE',
    descriptor: 'REAL VS. SYNTHETIC IMAGE CLASSIFICATION',
    layout: 'horizontal-split',
    category: 'AI IMAGE DETECTION · COMPUTER VISION · DEEP LEARNING',
    year: 'TEAM PROJECT',
    tech: [
      'Python',
      'Convolutional Neural Network (CNN)',
      'TensorFlow / Keras',
      'Image preprocessing',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    summary:
      'A deep learning-based image classification system designed to distinguish between real and AI-generated images, exploring how computer vision can help identify synthetic visual content and support digital media transparency.',
    problem:
      'With AI-generated images becoming increasingly realistic, distinguishing synthetic visuals from authentic images is becoming more difficult. The project explores an automated approach to classify images as real or AI-generated.',
    contributionLead: 'Worked as part of the project team on:',
    contribution: [
      'Image dataset preparation and preprocessing',
      'CNN-based model development',
      'Model training and evaluation',
      'Frontend/model integration',
      'Testing the real-time image classification workflow',
    ],
    workflow: [
      'REAL + AI-GENERATED IMAGES',
      'DATA PREPROCESSING',
      '256 × 256 IMAGE INPUT',
      'CNN',
      'MODEL EVALUATION',
      'REAL / AI-GENERATED CLASSIFICATION',
    ],
    architecture: 'Conv2D → Max Pooling → Flatten → Dense Layers',
    dataset: {
      description:
        'Balanced dataset containing Real images and AI-generated images, resized to 256×256 pixels and normalized before training.',
      splits: [
        { label: 'Training', value: '55%' },
        { label: 'Validation', value: '24%' },
        { label: 'Testing', value: '21%' },
      ],
    },
    results: {
      headline: '~65% TEST ACCURACY',
      framing:
        'Experimental project baseline — a starting point for further dataset curation and model refinement.',
      metrics: [
        { label: 'Precision', value: '65%' },
        { label: 'Recall', value: '64%' },
        { label: 'F1 Score', value: '65%' },
      ],
    },
    challenges: [
      'Dataset collection and verification',
      'Model tuning',
      'Balancing overfitting and underfitting',
      'Model/frontend integration',
      'Working with synthetic image detection',
    ],
    visualType: 'vision-real-eye',
    visual: {
      src: '/projects/ai-real-eye/Screenshot%202026-12-17%20195612.png',
      alt: 'AI Real Eyes web interface for classifying images as real or AI-generated',
      frameMeta: '256×256 INPUT · CNN',
      aspectRatio: '16 / 7',
      objectPosition: '50% 82%',
      fit: 'cover',
      orientation: 'landscape',
      tone: 'stone',
    },
    link: null,
  },
  {
    id: 'vyra-fashion-search',
    number: '04',
    title: 'VYRA FASHION SEARCH',
    descriptor: 'VISUAL DISCOVERY & AI FASHION SEARCH ENGINE',
    layout: 'fashion-feature',
    category: 'AI · COMPUTER VISION · SEARCH · FASHION',
    year: 'AI SEARCH',
    tech: [
      'Computer Vision',
      'Visual Understanding',
      'AI-Powered Search',
      'Search Pipeline',
    ],
    summary:
      'An AI-powered fashion search experience focused on making visual fashion discovery more intuitive by connecting fashion imagery with searchable product information.',
    problem:
      'Text queries alone often fall short when describing silhouettes, textures, or visual styling. Vyra explores how visual understanding can connect a fashion image directly to relevant searchable items.',
    contributionLead: 'Focused on the AI and search engineering side of the project:',
    contribution: [
      'Worked on AI-powered search capabilities',
      'Explored image understanding and visual search workflows',
      'Contributed to search pipeline development',
      'Worked with fashion-related visual information',
      'Connected AI capabilities with a practical search experience',
    ],
    workflow: [
      'FASHION IMAGE',
      'VISUAL UNDERSTANDING',
      'SEARCH / RETRIEVAL',
      'RELEVANT FASHION RESULTS',
      'DISCOVERY',
    ],
    positioningFlow: 'IMAGE → UNDERSTANDING → SEARCH → DISCOVERY',
    status:
      'Visual fashion search prototype connecting fashion imagery with structured discovery.',
    visualType: 'fashion-vyra',
    visual: {
      src: '/projects/vyra/Screenshot%202026-12-17%20201735.png',
      alt: 'Vyra Fashion Search interface for natural-language and visual fashion discovery',
      frameMeta: 'IMAGE → DISCOVERY',
      aspectRatio: '1917 / 896',
      objectPosition: '50% 50%',
      fit: 'contain',
      orientation: 'landscape',
      tone: 'warm',
    },
    gallery: [
      {
        src: '/projects/vyra/Screenshot%202026-12-17%20201735.png',
        alt: 'Vyra Fashion Search hero and live search preview',
        caption: 'Search Interface',
        aspectRatio: '1917 / 896',
      },
      {
        src: '/projects/vyra/Screenshot%202026-12-17%20201937.png',
        alt: 'Vyra Fashion Search parsed query intent and attribute filters',
        caption: 'Intent Parsing & Filtering',
        aspectRatio: '1846 / 806',
      },
      {
        src: '/projects/vyra/Screenshot%202026-12-17%20201947.png',
        alt: 'Vyra Fashion Search curated exact-match product results',
        caption: 'Curated Exact Matches',
        aspectRatio: '1915 / 905',
      },
    ],
    link: null,
  },
];
