export type PageId = 'home' | 'work' | 'about';

export type ProjectDomain = 'all' | 'ai' | 'iot' | 'web3';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  domains: Array<'ai' | 'iot' | 'web3'>;
  description: string;
  stackLabel: string;
  stackItems: string[];
  repoUrl: string;
  featured: boolean;
  overview: string;
  highlights: string[];
  kanji: string;
}

export interface GithubRepoItem {
  name: string;
  language: string;
  description: string;
  visibility: 'Public';
  url: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: 'psychology' | 'memory' | 'token' | 'code' | 'terminal';
  colSpan?: 'md:col-span-2';
  skills: Array<{
    name: string;
    icon: string;
  }>;
}

export interface ExperienceItem {
  id: string;
  title: string;
  summary: string;
  period: string;
  type: 'experience' | 'research' | 'education';
}

export interface PrincipleItem {
  index: string;
  label: string;
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'Rishi Shahu',
  subtitle: 'AI · ML · IoT · Web3',
  location: 'Nagpur, Maharashtra',
  locationShort: 'Nagpur, MH',
  email: 'rishishahu11@gmail.com',
  githubHandle: '@rishishahu777',
  githubUrl: 'https://github.com/rishishahu777',
  linkedinUrl: 'https://www.linkedin.com/in/rishishahu',
  xUrl: 'https://x.com/rishi_shahu_108',
  availabilityHero: 'Available for 2027 Engineering Roles',
  availabilityAbout: 'Open to Internships & Roles',
  headline: 'The future is not something I want to witness. It is something I want to build.',
  bio: 'AI, Machine Learning, IoT, and Blockchain engineer focused on fast local inference, connected hardware, and verifiable software.',
  aboutBio:
    'Engineer working at the intersection of edge AI, connected IoT devices, and verifiable blockchain software.',
  hardware: 'ESP32 · ESP8266 · Arduino',
  publicRepoCount: 13,
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBIU6x0w71y9bZkh3LbzrOe0DvqvQfEEns_V0ADlImcowBM1PjnhxV9tQIRsD-hu6e1WLKhmI8MkCPwlH4lLaULV48wnytWBlg_gsu9zVkyABp8ANybbIyFcs_IxsKD7191PeVoyMJ4tCc-sm_X4yavnvf2VGCOcojS1nhsmHBYk4QLkYP7mYLwZwhGJlbpioRw0iy63N3YbKNqRuA6-qPSFZoAfzpHw3ra7N_dd-Orw25t6HHJ1dD8SZo0',
  musashiUrl:
    '/assets/aistudio/ghost-of-tsushima-7680x4320-14250_5b7a5052.jpeg',
  philosophy: {
    kicker: '侍の道 · Rishi Shahu',
    japanese: '「千日の稽古を鍛とし、万日の稽古を練とす。」',
    translation:
      '“A thousand days to forge the craft, ten thousand to master it — building systems that think, connect, and endure.”',
    figCaption: 'Forged by curiosity · Driven by purpose',
    figKanji: '探究と志',
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'omnimesh-x402',
    title: 'OmniMesh x402',
    category: 'Blockchain',
    domains: ['web3'],
    description:
      'Payment verification and settlement mesh API for secure blockchain micropayments in Web2 apps.',
    stackLabel: 'Go · x402 · Web3',
    stackItems: ['Go', 'x402 Protocol', 'Web3', 'REST API', 'Payment Settlement'],
    repoUrl:
      'https://github.com/rishishahu777/OmniMesh_x402_Payment_Verification_and_Settlement_Mesh',
    featured: true,
    kanji: '鎖',
    overview:
      'A lightweight verification and settlement bridge designed to bring cryptographic x402 micropayments into conventional Web2 backends without rewriting existing application architectures.',
    highlights: [
      'Deterministic payment verification middleware tailored for low-friction API monetization.',
      'Modular settlement mesh architecture separating verification logic from chain adapters.',
      'Built in Go for predictable concurrency, minimal memory footprint, and straightforward deployment.',
    ],
  },
  {
    id: 'exoplanet-photon',
    title: 'Exoplanet PHOTON',
    category: 'AI & ML',
    domains: ['ai'],
    description:
      'Machine learning pipeline classifying exoplanet candidates from astronomical light-curve data.',
    stackLabel: 'Python · Scikit-learn',
    stackItems: ['Python', 'Scikit-learn', 'Signal Processing', 'Feature Engineering'],
    repoUrl: 'https://github.com/rishishahu777/Exoplanet_Detection_PHOTON',
    featured: true,
    kanji: '星',
    overview:
      'An end-to-end machine learning workflow engineered to process astronomical flux curves and distinguish promising transit candidates from stellar noise and false positives.',
    highlights: [
      'Automated preprocessing pipeline for noisy time-series light-curve signals.',
      'Structured feature extraction feeding calibrated Scikit-learn classifiers.',
      'Reproducible evaluation notebooks comparing candidate detection precision and recall.',
    ],
  },
  {
    id: 'raam',
    title: 'RAAM',
    category: 'IoT & AI',
    domains: ['iot', 'ai'],
    description:
      'Offline peer-to-peer ESP32 communication over ESP-NOW paired with a local voice helpline.',
    stackLabel: 'ESP32 · ESP-NOW · Python',
    stackItems: ['ESP32', 'ESP-NOW', 'Python', 'Local Voice AI', 'Peer-to-Peer'],
    repoUrl: 'https://github.com/rishishahu777/RAAM',
    featured: true,
    kanji: '響',
    overview:
      'Resilient off-grid communication hardware and software pairing ESP32 nodes over ESP-NOW with a local voice-driven helpline designed to operate without cellular or internet infrastructure.',
    highlights: [
      'Zero-router peer-to-peer mesh messaging across low-power ESP32 microcontrollers.',
      'Local voice helpline pipeline engineered for offline responsiveness.',
      'Fault-tolerant packet design suitable for emergency and low-connectivity environments.',
    ],
  },
  {
    id: 'edna-classification',
    title: 'eDNA Classification',
    category: 'AI · BioML · Web3',
    domains: ['ai', 'web3'],
    description:
      'Automated environmental DNA sequence classification powered by machine learning models.',
    stackLabel: 'Python · ML',
    stackItems: ['Python', 'Machine Learning', 'Bioinformatics', 'Sequence Classification'],
    repoUrl: 'https://github.com/rishishahu777/eDNA_Classification_System',
    featured: false,
    kanji: '生',
    overview:
      'A bioinformatics classification pipeline that transforms raw environmental DNA sequences into structured feature representations for automated taxonomic screening.',
    highlights: [
      'Streamlined sequence ingestion and feature encoding workflow in Python.',
      'Supervised learning evaluation for distinguishing biological signatures.',
      'Designed to reduce manual overhead in biodiversity and ecological monitoring.',
    ],
  },
  {
    id: 'pdf-reader-rag',
    title: 'PDF Reader RAG',
    category: 'AI & Search',
    domains: ['ai'],
    description:
      'Retrieval-augmented generation pipeline for querying and summarizing PDF documents.',
    stackLabel: 'Python · RAG',
    stackItems: ['Python', 'RAG', 'Embeddings', 'LangChain', 'Document QA'],
    repoUrl: 'https://github.com/rishishahu777/PDF_Reader_RAG',
    featured: false,
    kanji: '書',
    overview:
      'A focused document intelligence pipeline enabling grounded question answering and concise summarization directly over uploaded PDF corpora.',
    highlights: [
      'Chunking and vector indexing workflow preserving contextual relevance across dense pages.',
      'Grounded retrieval step minimizing unsupported responses during summarization.',
      'Clean Python architecture adaptable to local or custom embedding models.',
    ],
  },
  {
    id: 'shravan',
    title: 'SHRAVAN',
    category: 'IoT & AI',
    domains: ['ai', 'iot'],
    description:
      'IoT-powered elderly safety monitoring with real-time sensors, anomaly detection, and instant fall alerts.',
    stackLabel: 'IoT · Python · HTML',
    stackItems: ['IoT Sensors', 'Python', 'Anomaly Detection', 'HTML Dashboard'],
    repoUrl: 'https://github.com/rishishahu777/SHRAVAN',
    featured: false,
    kanji: '守',
    overview:
      'An assistive hardware-software monitoring system focused on calm, non-intrusive elderly safety with real-time sensor telemetry and automated fall alert routing.',
    highlights: [
      'Continuous sensor stream ingestion paired with lightweight anomaly detection.',
      'Immediate fall-event alerting pathway engineered for rapid caregiver awareness.',
      'Simple web interface presenting live monitoring state with minimal visual clutter.',
    ],
  },
];

export const MORE_GITHUB_REPOS: GithubRepoItem[] = [
  {
    name: 'Mule Account Detection',
    language: 'Python',
    description: 'Fraudulent account and anomaly pattern detection.',
    visibility: 'Public',
    url: 'https://github.com/rishishahu777/Mule_Account_Detection',
  },
  {
    name: 'My Compiler',
    language: 'Python',
    description: 'Custom language lexer, AST, and bytecode compiler.',
    visibility: 'Public',
    url: 'https://github.com/rishishahu777/My_Compiler',
  },
  {
    name: 'AQI Detection',
    language: 'Python',
    description: 'Air quality prediction and environmental monitoring.',
    visibility: 'Public',
    url: 'https://github.com/rishishahu777/AQI_Detection',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-ml',
    title: 'AI / ML',
    icon: 'psychology',
    skills: [
      { name: 'PyTorch', icon: 'flame' },
      { name: 'TensorFlow', icon: 'network' },
      { name: 'Keras', icon: 'layers' },
      { name: 'Scikit-learn', icon: 'bar-chart-3' },
      { name: 'SHAP', icon: 'line-chart' },
      { name: 'LangChain', icon: 'link' },
      { name: 'RAG', icon: 'search-code' },
      { name: 'NLP', icon: 'languages' },
      { name: 'Diffusion Models', icon: 'sparkles' },
    ],
  },
  {
    id: 'iot-embedded',
    title: 'IoT & Embedded',
    icon: 'memory',
    skills: [
      { name: 'ESP32', icon: 'cpu' },
      { name: 'ESP8266', icon: 'wifi' },
      { name: 'Arduino', icon: 'circuit-board' },
      { name: 'NodeMCU', icon: 'router' },
      { name: 'Sensors', icon: 'activity' },
      { name: 'MQTT', icon: 'radio' },
    ],
  },
  {
    id: 'blockchain',
    title: 'Blockchain',
    icon: 'token',
    skills: [
      { name: 'Solidity', icon: 'file-code' },
      { name: 'Ethereum', icon: 'hexagon' },
      { name: 'Smart Contracts', icon: 'shield-check' },
      { name: 'Remix IDE', icon: 'boxes' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code',
    skills: [
      { name: 'Python', icon: 'terminal' },
      { name: 'Java', icon: 'coffee' },
      { name: 'SQL', icon: 'database' },
      { name: 'R', icon: 'bar-chart-2' },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Developer Tools',
    icon: 'terminal',
    colSpan: 'md:col-span-2',
    skills: [
      { name: 'Git', icon: 'git-commit' },
      { name: 'Linux (Arch Linux)', icon: 'laptop' },
      { name: 'VS Code', icon: 'code-2' },
      { name: 'PyCharm', icon: 'braces' },
      { name: 'IntelliJ', icon: 'wrench' },
      { name: 'Eclipse', icon: 'moon' },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'legalshetra',
    title: 'LegalShetra — AI & ML Engineer',
    summary:
      'Architected OrchestrateAI, an eight-agent legal research system published at ICETME 2026.',
    period: 'Mar 2025 – Dec 2025',
    type: 'experience',
  },
  {
    id: 'research',
    title: 'AI Researcher & Author — ICETME & IEEE TENCON',
    summary:
      'Published OrchestrateAI (ICETME 2026) and text diffusion research accepted at IEEE TENCON 2026.',
    period: '2025 – Present',
    type: 'research',
  },
  {
    id: 'codex',
    title: 'Codec Technologies — Machine Learning Intern',
    summary:
      'Built stock trend predictors and Random Forest models on IoT and Sentinel-5P satellite data.',
    period: 'Jun 2025 – Jul 2025',
    type: 'experience',
  },
  {
    id: 'ycce',
    title: 'Yeshwantrao Chavan College of Engineering, Nagpur',
    summary: 'B.E. Computer Science (Minor in Game Technology) · CGPA 8.06 / 10.',
    period: 'Aug 2023 – May 2027',
    type: 'education',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    label: '01 · Precision',
    title: 'Cut the unnecessary',
    description: 'Clean, focused software with zero bloated dependencies.',
  },
  {
    index: '02',
    label: '02 · Autonomy',
    title: 'Own the stack',
    description: 'Local-first intelligence that works offline on your own hardware.',
  },
  {
    index: '03',
    label: '03 · Proof',
    title: 'Verify everything',
    description: 'Cryptographic guarantees over blind trust.',
  },
];

export const EMBER_STRIP_LEVELS = [0, 1, 2, 0, 2, 3, 1, 0, 2, 3, 1, 2] as const;

export const WORK_FILTER_TABS: Array<{ id: ProjectDomain; label: string }> = [
  { id: 'all', label: 'All (6)' },
  { id: 'ai', label: 'AI / ML' },
  { id: 'iot', label: 'IoT & Edge' },
  { id: 'web3', label: 'Blockchain' },
];
