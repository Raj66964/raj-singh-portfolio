export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web & Frontend' | 'AI & ML';
  timeframe: string;
  summary: string;
  problemSolved: string;
  contribution: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  screenshotPath?: string;
  previewType: 'campus' | 'omnivision' | 'athletic';
  sourceNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  type: string;
  location: string;
  responsibilities: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  focus: string;
  verificationNote: string;
}

export interface MilestoneItem {
  id: string;
  title: string;
  context: string;
  detail: string;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

export const PROFILE = {
  fullName: 'Raj Singh',
  headline: 'B.Tech Computer Engineering · Frontend, Software & Analytics',
  subheadline:
    'Computer Engineering student (2022–2026) at BBAU Lucknow building responsive React web interfaces, HuggingFace computer vision tools, and Python-based data analysis workflows.',
  location: 'Lucknow, Uttar Pradesh, India',
  email: 'rajsingh26002@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/raj-singh77/',
  githubUsername: 'Raj66964',
  githubUrl: 'https://github.com/Raj66964',
  avatarWebpPath: '/assets/raj_portrait.webp',
  avatarPath: '/assets/aistudio/raj_photo_81c7178e.png',
  fallbackAvatarPath: '/assets/raj_avatar.jpg',
  resumePath: '/assets/aistudio/Raj_Resume__2___1__a773219c.pdf',
  resumeFilename: 'Raj_Singh_Resume.pdf',
  languages: ['English', 'Hindi'],
  targetRoles: [
    'Software Developer',
    'Frontend Developer',
    'Associate Analyst',
  ],
};

export const ABOUT_CONTENT = {
  lead: 'I am a B.Tech Computer Engineering student (2022–2026, 7.25 CGPA) at Babasaheb Bhimrao Ambedkar University, Lucknow, preparing for entry-level roles in Software Development, Frontend Engineering, and Associate Data Analysis.',
  paragraphs: [
    'On the web engineering side, I build responsive multi-page interfaces using React.js, JavaScript, HTML5, CSS3, and Bootstrap—grounded in industrial training at HaxaCode Startup and my Smart Campus Navigation UI project.',
    'On the analytical and AI/ML side, I completed a summer AI/ML internship at NIT Bhopal preprocessing and evaluating athletic force plate datasets in Python, and built OmniVision AI with Streamlit and HuggingFace Transformers.',
    'Combined with foundational database and spreadsheet skills in MySQL and MS Excel, I enjoy turning raw requirements or datasets into structured, usable applications.',
  ],
};

export const EDUCATION = {
  institution: 'Babasaheb Bhimrao Ambedkar University (BBAU), Lucknow',
  degree: 'Bachelor of Technology (B.Tech), Computer Engineering',
  duration: '2022 – 2026',
  cgpa: '7.25',
  location: 'Lucknow, Uttar Pradesh, India',
  highlights: [
    'Pursuing B.Tech in Computer Engineering (2022–2026) with a cumulative CGPA of 7.25.',
    'Applied coursework directly to campus navigation interfaces and computer vision tooling.',
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'nit-bhopal',
    role: 'AI/ML Intern',
    organization: 'Maulana Azad National Institute of Technology (NIT Bhopal)',
    duration: 'Jun 2025 – Jul 2025',
    type: 'Internship',
    location: 'Bhopal, India',
    responsibilities: [
      'Analyzed athletic performance and force plate datasets using Python and machine learning techniques.',
      'Performed structured data preprocessing, cleaning, and exploratory analysis to prepare sensor datasets for evaluation.',
      'Generated analytical insights supporting sports performance research and assessment.',
    ],
  },
  {
    id: 'haxacode',
    role: 'Frontend Developer Trainee',
    organization: 'HaxaCode Startup',
    duration: '1 Month',
    type: 'Industrial Training',
    location: 'India',
    responsibilities: [
      'Developed responsive web interfaces using HTML5, CSS3, Bootstrap, and PHP.',
      'Gained practical experience in frontend development, UI layout design, and web application structure.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    items: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'PHP'],
  },
  {
    id: 'web',
    category: 'Web Technologies',
    items: ['React.js', 'Bootstrap', 'Google Maps API', 'Responsive Web Design'],
  },
  {
    id: 'aiml',
    category: 'AI / ML Technologies',
    items: [
      'Machine Learning',
      'Computer Vision',
      'Deep Learning',
      'HuggingFace Transformers',
      'Streamlit',
    ],
  },
  {
    id: 'database',
    category: 'Database & Analytics',
    items: ['MySQL', 'MS Excel', 'Data Preprocessing & Analysis'],
  },
  {
    id: 'tools',
    category: 'Development Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
  {
    id: 'other',
    category: 'Other Technical & Core Skills',
    items: [
      'UI Design',
      'Prompt Engineering',
      'Communication (English, Hindi)',
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'smart-campus-navigation',
    title: 'Smart Campus Navigation System',
    category: 'Web & Frontend',
    timeframe: '2025 – 2026',
    summary:
      'An interactive campus map and navigation web application for BBAU Vidya Vihar Campus, Raebareli Road, Lucknow, built with search, category filters, and Google Maps pins.',
    problemSolved:
      'Helps new students and campus visitors locate Main Gate, UIET (Engineering Block), Central Library, Science Block, Ashoka Boys Hostel, and Administration Block in one searchable map view.',
    contribution: [
      'Integrated Google Maps API with custom campus markers, Map/Satellite switching, and sidebar jump-to-pin navigation.',
      'Built search and category filtering (All Locations, Departments, Hostels, Facilities, Administration) in React.js, HTML5, and CSS3.',
      'Published the campus UI codebase (`Bbausmartcampuswebsiteui`) on GitHub.',
    ],
    technologies: ['React.js', 'JavaScript', 'Google Maps API', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/Raj66964/Bbausmartcampuswebsiteui',
    screenshotPath: '/assets/aistudio/WhatsApp_Image_2026-05-30_at_1.50.22_PM__2___1__9fb7012c.jpeg',
    previewType: 'campus',
    sourceNote: 'Verified on Resume, Screenshot & GitHub (Bbausmartcampuswebsiteui)',
  },
  {
    id: 'omnivision-ai',
    title: 'OmniVision AI',
    category: 'AI & ML',
    timeframe: '2026',
    summary:
      'A Python and Streamlit computer vision web application powered by HuggingFace Transformers (`google/vit-base-patch16-224` and `Salesforce/blip-image-captioning-base`) for real-time image classification and caption generation.',
    problemSolved:
      'Provides an accessible browser upload workflow for running transformer-based image classification and natural-language captioning without manual script execution.',
    contribution: [
      'Built `app.py` in Streamlit supporting JPG, JPEG, and PNG uploads with sidebar switching between Image Classification and Image Captioning modes.',
      'Connected HuggingFace `image-classification` (top-5 label confidence bars) and `image-to-text` captioning pipelines.',
      'Documented setup instructions and dependencies (`streamlit`, `transformers`, `torch`, `pillow`) on GitHub.',
    ],
    technologies: [
      'Python',
      'Streamlit',
      'HuggingFace Transformers',
      'Pillow',
      'Computer Vision',
    ],
    githubUrl: 'https://github.com/Raj66964/OmniVision-AI',
    previewType: 'omnivision',
    sourceNote: 'Verified on Resume & GitHub (OmniVision-AI)',
  },
  {
    id: 'athletic-performance-analysis',
    title: 'Athletic Performance Analysis Using AI/ML',
    category: 'AI & ML',
    timeframe: 'Jun 2025 – Jul 2025',
    summary:
      'A sports analytics research project completed during my NIT Bhopal internship, applying Python preprocessing and machine learning workflows to evaluate athletic performance datasets collected from force plate measurements.',
    problemSolved:
      'Raw force plate measurements require systematic cleaning and structuring before researchers can identify movement patterns and assess athletic performance.',
    contribution: [
      'Cleaned, preprocessed, and structured force plate sensor datasets in Python for performance evaluation.',
      'Applied analytical and machine learning techniques to identify performance patterns across sports data.',
      'Summarized data-driven observations to support athletic performance assessment at NIT Bhopal.',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Preprocessing', 'Data Analysis'],
    previewType: 'athletic',
    sourceNote: 'Verified on Resume · NIT Bhopal Internship (Code/Dataset Private)',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oracle-ai',
    name: 'Oracle AI Foundation Badge',
    issuer: 'Oracle',
    focus: 'Artificial Intelligence Foundations & Core ML Concepts',
    verificationNote: 'Listed on Resume · Credential URL pending',
  },
  {
    id: 'nit-cepdsm',
    name: 'CEPDSM Program Certification',
    issuer: 'NIT Bhopal',
    focus: 'Applied Computing & Technical Skill Development',
    verificationNote: 'Listed on Resume · Credential URL pending',
  },
  {
    id: 'samsung-iot',
    name: 'Samsung Innovation Campus (IoT)',
    issuer: 'Samsung',
    focus: 'Internet of Things & Connected Systems',
    verificationNote: 'Listed on Resume · Credential URL pending',
  },
  {
    id: 'microsoft-prompt',
    name: 'Microsoft Prompt Engineering',
    issuer: 'Microsoft',
    focus: 'Structured Prompt Design & Generative AI Workflows',
    verificationNote: 'Listed on Resume · Credential URL pending',
  },
  {
    id: 'imarticus-ds',
    name: 'AI & Data Science Certification',
    issuer: 'Imarticus Learning',
    focus: 'Data Science Foundations & Applied Analytics',
    verificationNote: 'Listed on Resume · Credential URL pending',
  },
  {
    id: 'scaler-academy',
    name: 'Technical Program Certification',
    issuer: 'Scaler Academy',
    focus: 'Software Engineering & Problem Solving',
    verificationNote: 'Listed on Resume · Credential URL pending',
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'nit-selection',
    title: 'Completed AI/ML Internship at NIT Bhopal',
    context: 'Jun 2025 – Jul 2025',
    detail:
      'Processed and analyzed real athletic force plate datasets using Python and ML techniques for sports analytics research.',
  },
  {
    id: 'haxacode-training',
    title: 'Completed Frontend Developer Training at HaxaCode Startup',
    context: '1 Month Training',
    detail:
      'Built responsive web interfaces using HTML5, CSS3, Bootstrap, and PHP during industrial training.',
  },
  {
    id: 'open-source-builds',
    title: 'Published AI & Campus Web Repositories on GitHub',
    context: 'GitHub · Raj66964',
    detail:
      'Published OmniVision-AI (Streamlit + HuggingFace ViT/BLIP) and Bbausmartcampuswebsiteui (BBAU Smart Campus UI).',
  },
  {
    id: 'multi-cert',
    title: 'Completed Six Technical Certifications',
    context: '2022 – 2026',
    detail:
      'Credentials spanning Oracle AI, Samsung Innovation Campus (IoT), Microsoft Prompt Engineering, Imarticus AI & Data Science, NIT Bhopal CEPDSM, and Scaler Academy.',
  },
];

export const FALLBACK_GITHUB_REPOS: GitHubRepoSummary[] = [
  {
    id: 1,
    name: 'OmniVision-AI',
    description:
      'Deep learning application performing AI-powered Image Classification and Image Captioning using Python, Streamlit, and HuggingFace Transformers.',
    html_url: 'https://github.com/Raj66964/OmniVision-AI',
    homepage: null,
    language: 'Python',
    updated_at: '2026-05-24T12:26:16Z',
    fork: false,
  },
  {
    id: 2,
    name: 'Bbausmartcampuswebsiteui',
    description:
      'BBAU Smart Campus Website UI prototype with interactive campus map filters, routes, hostels, and schedules.',
    html_url: 'https://github.com/Raj66964/Bbausmartcampuswebsiteui',
    homepage: null,
    language: 'TypeScript',
    updated_at: '2026-05-12T17:12:33Z',
    fork: false,
  },
  {
    id: 3,
    name: 'Learning-React-js',
    description: 'React.js and Vite practice workspace exploring component composition and state.',
    html_url: 'https://github.com/Raj66964/Learning-React-js',
    homepage: null,
    language: 'JavaScript',
    updated_at: '2025-01-28T07:44:36Z',
    fork: false,
  },
  {
    id: 4,
    name: 'learning-java-script',
    description: 'JavaScript DOM exercises, interactive templates, and responsive e-commerce UI layouts.',
    html_url: 'https://github.com/Raj66964/learning-java-script',
    homepage: null,
    language: 'HTML',
    updated_at: '2025-01-28T06:50:13Z',
    fork: false,
  },
];
