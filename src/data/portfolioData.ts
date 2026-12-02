export type PortfolioTrack = 'all' | 'data' | 'marketing';

export type ProjectCategory =
  | 'Professional Works'
  | 'Data Analytics'
  | 'Marketing & Strategy'
  | 'Competition';

export interface HeroKpi {
  value: string;
  label: string;
  accent: string;
}

export interface TrackHeroConfig {
  badge: string;
  subheadline: string;
  kpis: HeroKpi[];
}

export interface CompetencyModule {
  title: string;
  details: string;
  tags: string[];
}

export interface ExecutiveCertification {
  id: 'unsw-unilever' | 'sap-s4hana';
  title: string;
  issuer: string;
  date: string;
  distinctionBadge: string;
  distinctionSubtext?: string;
  facilitator?: string;
  trackTag: string;
  summary: string;
  dataRelevanceNote?: string;
  competencyModules?: CompetencyModule[];
  skillPills?: string[];
  certificateUrl?: string;
  certificateFilename?: string;
  primaryTrack: 'marketing' | 'data';
}

export interface HonorAward {
  year: string;
  title: string;
  issuer: string;
  badge: string;
}

export interface DocumentLink {
  label: string;
  url: string;
  filename: string;
}

export interface SocialLink {
  label: string;
  url: string;
  platform: 'instagram' | 'youtube' | 'website';
}

export interface ExperienceItem {
  id: string;
  organization: string;
  period: string;
  role: string;
  type: 'internship' | 'leadership' | 'organization';
  impact: string;
  metrics: string[];
  documents?: DocumentLink[];
  links?: SocialLink[];
}

export interface SoftSkillItem {
  name: string;
  icon:
  | 'Lightbulb'
  | 'MessageSquare'
  | 'Users'
  | 'Handshake'
  | 'ShieldCheck'
  | 'BookOpen';
}

export interface SoftwareToolItem {
  id: string;
  name: string;
  description: string;
  logo: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface GallerySlot {
  src: string;
  label: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  category: ProjectCategory;
  categoryTags: string[];
  specialBadge?: string;
  title: string;
  organization: string;
  year: string;
  tagline: string;
  highlightMetrics: string[];
  background: string;
  objectives: string[];
  methodologySteps: string[];
  keyMetricsSummary: string;
  metricCards: ProjectMetric[];
  highlightsSectionTitle?: string;
  highlightsList?: string[];
  impact: string;
  role: string;
  stack: string[];
  image: string;
  imageLabel: string;
  gallery: GallerySlot[];
  documents?: DocumentLink[];
  pdfPreview?: DocumentLink;
  liveUrl?: string;
  youtubeUrl?: string;
}

export const personalInfo = {
  fullName: 'Muhammad Ridho Utomo',
  nickname: 'Mario',
  displayName: 'Muhammad Ridho Utomo (Mario)',
  headline: "Hi, I'm Muhammad Ridho Utomo (Mario)",
  aboutSummary:
    'Final-year Information Systems undergraduate at Institut Teknologi Sepuluh Nopember (ITS) with a 3.77/4.00 GPA, UNSW Sydney × Unilever Digital Marketing certification (Strong Pass), and SAP S/4HANA certification. I bridge data analytics, enterprise information systems, and brand marketing strategy. My work spans machine learning decision support systems at PT INALUM, ISO document governance platforms at PT Pelindo TPS, a Top 5 national FMCG campaign for Unilever, and a 21M+ organic view digital campaign for GERIGI X UKM EXPO 2025.',
  portraitPillars: 'Data Analytics · Enterprise BI · Brand Strategy',
  profileImage: '/images/profile-mario.png',
  portfolioUrl: '/portfolio/PORTOFOLIO_MUHAMMAD_RIDHO_UTOMO.pdf',
  portfolioFilename: 'PORTOFOLIO_MUHAMMAD_RIDHO_UTOMO.pdf',
  location: 'Surabaya, Indonesia',
  availability: 'Open to Full-Time, Internships & Strategic Collaborations',
  contact: {
    headline: "Let's Connect & Collaborate!",
    subtext:
      'Open to opportunities in Data Analytics, Business Intelligence, Enterprise Systems, and Brand & Marketing Strategy.',
    email: 'muhammadrdh369@gmail.com',
    phoneDisplay: '+62 812 1971 2004',
    whatsappUrl: 'https://wa.me/6281219712004',
    linkedin: 'https://linkedin.com/in/muhammadru/',
    linkedinLabel: 'linkedin.com/in/muhammadru',
    instagram: 'https://instagram.com/muhammad_ru_',
    instagramHandle: '@muhammad_ru_',
  },
};

const sharedHeroKpis: HeroKpi[] = [
  {
    value: '3.77 / 4.00',
    label: 'Information Systems GPA, ITS',
    accent: 'Academic Excellence',
  },
  {
    value: 'Gold Medalist',
    label: 'GEMASTIK XVIII 2025 UX Design (Ministry of Education)',
    accent: 'National Winner',
  },
  {
    value: 'Top 5 National',
    label:
      'Unilever Market Maker 2026: Bus Handle OOH, Paper Doll O2O & Dove Hair Fair (~55% Projected ROI)',
    accent: 'Brand & ROI',
  },
  {
    value: '11+ Projects',
    label: 'Data Analytics, Enterprise Systems & Brand Strategy (2 BUMN Internships)',
    accent: 'Portfolio Scope',
  },
];

export const heroConfigByTrack: Record<PortfolioTrack, TrackHeroConfig> = {
  all: {
    badge:
      'Final-Year Information Systems @ ITS · GPA 3.77/4.00 · Data-Driven Brand Strategist',
    subheadline:
      'Turning complex datasets into decision support systems, interactive BI dashboards, and consumer-driven brand strategies.',
    kpis: sharedHeroKpis,
  },
  marketing: {
    badge:
      'Final-Year Information Systems @ ITS · GPA 3.77/4.00 · Data-Driven Brand Strategist',
    subheadline:
      'Turning complex datasets into decision support systems, interactive BI dashboards, and consumer-driven brand strategies.',
    kpis: sharedHeroKpis,
  },
  data: {
    badge:
      'Final-Year Information Systems @ ITS · GPA 3.77/4.00 · Data-Driven Brand Strategist',
    subheadline:
      'Turning complex datasets into decision support systems, interactive BI dashboards, and consumer-driven brand strategies.',
    kpis: sharedHeroKpis,
  },
};

export const educationInfo = {
  institution: 'Institut Teknologi Sepuluh Nopember (ITS), Surabaya',
  degree: 'Bachelor of Engineering in Information Systems',
  period: 'Aug 2023 – Apr 2027 (Expected; Final Thesis Defense: Dec 2026)',
  gpa: '3.77 / 4.00',
  focus:
    'Data Analytics, Business Intelligence, Enterprise Systems & Brand Marketing Strategy',
};

export const executiveCertifications: ExecutiveCertification[] = [
  {
    id: 'unsw-unilever',
    title: 'Digital Marketing Short Course: Future Leaders Edition',
    issuer: 'University of New South Wales (UNSW Sydney) × Unilever Indonesia',
    date: 'September 2026',
    distinctionBadge: 'Strong Pass',
    distinctionSubtext: 'Final Assessment',
    facilitator:
      'Satya Upadhyaya, Executive Education Facilitator (UNSW Sydney)',
    trackTag: 'Marketing Strategy & Digital Commerce',
    summary:
      'Intensive executive marketing program bridging global FMCG frameworks with Southeast Asian digital commerce, consumer culture, and data governance.',
    dataRelevanceNote:
      'Includes Indonesian Personal Data Protection Law (UU PDP) compliance, creator ROI economics, and commercial D2C funnel measurement.',
    competencyModules: [
      {
        title: 'SEA Social & Creator Commerce Economics',
        details:
          'TikTok Shop, Shopee Live, and Instagram Shopping mechanics; creator ROI modeling across Affiliate, Live Commerce, Nano/Micro vs. Macro tiers, and editorial governance at scale.',
        tags: ['TikTok Shop', 'Shopee Live', 'Creator ROI'],
      },
      {
        title: 'Indonesian Market, Culture & UU PDP Governance',
        details:
          'Mobile-first consumer behavior, Tier 1 vs. Tier 2/3 segmentation, cultural calendar strategy (Ramadan/Lebaran), WhatsApp community CRM, and Personal Data Protection Law (UU PDP) compliance including explicit consent, purpose limitation, and consumer data rights.',
        tags: ['Tier 1-3 Markets', 'WhatsApp CRM', 'UU PDP Compliance'],
      },
      {
        title: 'China-to-SEA Digital Benchmarking (5-Year Trajectory)',
        details:
          'Super-app ecosystems (WeChat, Douyin, Xiaohongshu), KOC vs. KOL conversion efficiency, agile weekly creative iteration, and owned D2C channel compounding.',
        tags: ['KOC vs. KOL', 'Agile Iteration', 'Owned D2C'],
      },
    ],
    certificateUrl: '/certificates/UNSW_Unilever_Digital_Marketing_Certificate.pdf',
    certificateFilename: 'UNSW_Unilever_Digital_Marketing_Certificate.pdf',
    primaryTrack: 'marketing',
  },
  {
    id: 'sap-s4hana',
    title: 'Introduction to SAP S/4HANA with GBI 4.2',
    issuer: 'SAP University Alliances · Information Systems ITS',
    date: 'November – December 2024',
    distinctionBadge: 'SAP Certified',
    distinctionSubtext: 'SAP University Alliances',
    facilitator:
      'Mahendrawathi ER, Lecturer (Department of Information Systems, ITS)',
    trackTag: 'Enterprise Systems & Data',
    summary:
      'Hands-on enterprise resource planning (ERP) certification covering integrated business processes, SAP Fiori navigation, and enterprise data management using SAP S/4HANA (Global Bike Inc. 4.2).',
    competencyModules: [
      {
        title: 'SAP Fiori & Enterprise Master Data (GBI 4.2)',
        details:
          'Hands-on navigation across SAP S/4HANA and SAP Fiori Launchpad using Global Bike Inc. (GBI 4.2) enterprise datasets, organizational structures, and centralized master data governance.',
        tags: ['SAP Fiori', 'GBI 4.2', 'Master Data'],
      },
      {
        title: 'End-to-End Business Process Integration',
        details:
          'Executing cross-functional enterprise workflows spanning Procurement (Materials Management / Procure-to-Pay), Sales Fulfillment (Sales & Distribution / Order-to-Cash), and Production Planning.',
        tags: ['Procure-to-Pay', 'Order-to-Cash', 'MM & SD'],
      },
      {
        title: 'Financial Accounting & Enterprise Reporting',
        details:
          'Tracking real-time general ledger postings, cost center controlling (FI/CO), and integrated operational reporting to support enterprise-wide data-driven decisions.',
        tags: ['FI / CO', 'Real-Time Ledger', 'ERP Reporting'],
      },
    ],
    certificateUrl: '/certificates/SAP_S4HANA_Certificate.pdf',
    certificateFilename: 'SAP_S4HANA_Certificate.pdf',
    primaryTrack: 'data',
  },
];

export const honorsAndAwards: HonorAward[] = [
  {
    year: '2025',
    title: 'Gold Medalist, GEMASTIK XVIII 2025 (UX Design)',
    issuer: 'Ministry of Education, Culture, Research, and Technology RI',
    badge: 'National Gold',
  },
  {
    year: '2026',
    title: 'Top 5 National Finalist, Unilever Market Maker 2026',
    issuer: 'PT Unilever Indonesia (Out of 154 Teams)',
    badge: 'Marketing Competition',
  },
  {
    year: '2025',
    title: 'HaKI Candidate & Top 3 Best Dashboard (Blibli BI Project)',
    issuer: 'DJKI Kemenkumham RI IP Registration Selection',
    badge: 'IP / HaKI',
  },
  {
    year: '2023 – Present',
    title: 'Situbondo Cerdas Merit-Based Scholarship Recipient',
    issuer: 'Situbondo Regency Government',
    badge: 'Merit Scholar',
  },
  {
    year: 'Mar 2023',
    title: 'Best Completer Finisher Award, SEAMEO Science Olympiad (SEASO)',
    issuer: 'SEAMEO RECSAM, Penang, Malaysia (International)',
    badge: 'International',
  },
  {
    year: 'Nov 2022',
    title: '1st Place, Short Video Competition (UT Awards)',
    issuer: 'Universitas Terbuka (Se-Tapal Kuda Regional)',
    badge: 'Regional 1st',
  },
  {
    year: 'May 2022',
    title: '2nd Place, National Science Olympiad (OSN) Informatics',
    issuer: 'Ministry of Education RI (Regency Level)',
    badge: 'Informatics',
  },
  {
    year: 'Aug 2021',
    title: '1st Place, FLS2N Short Film Competition',
    issuer: 'Ministry of Education RI (Regency Level)',
    badge: 'Creative Film',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'inalum',
    organization: 'PT Indonesia Asahan Aluminium (INALUM)',
    period: 'Dec 2025 – Feb 2026',
    role: 'Data Analyst & DSS Developer Intern',
    type: 'internship',
    impact:
      'Built OPTINA DSS (LightGBM H+1 CE prediction + rule-based engine) serving ~150 production operators; reduced daily monitoring by ~30 min/operator with an estimated annual cost benefit of Rp 17,500,000; managed 4-person team via SCRUM.',
    metrics: ['~150 Operators', 'Rp 17.5M/yr Benefit', '4-Person SCRUM'],
    documents: [
      {
        label: 'OJT Report (PDF)',
        url: '/certificates/INALUM_OJT_Report.pdf',
        filename: 'INALUM_OJT_Report.pdf',
      },
      {
        label: 'MAGENTA Certificate (PDF)',
        url: '/certificates/INALUM_MAGENTA_Certificate.pdf',
        filename: 'INALUM_MAGENTA_Certificate.pdf',
      },
    ],
  },
  {
    id: 'pelindo-tps',
    organization: 'PT Pelindo Terminal Petikemas Surabaya',
    period: 'Aug 2026 – Oct 2026',
    role: 'Data & Management System Intern',
    type: 'internship',
    impact:
      'Processed & standardized 1,771 ISO documents across 4 document types (Guidelines, Work Instructions, Procedures, Forms) from 14 departments; built AERIS web platform digitizing upload, review, approval, and access control.',
    metrics: ['1,771 ISO Docs', '14 Departments', '4 Document Types'],
    documents: [
      {
        label: 'Final Project Report (PDF)',
        url: '/certificates/PELINDO_Final_Project_Report.pdf',
        filename: 'PELINDO_Final_Project_Report.pdf',
      },
    ],
  },
  {
    id: 'hmsi-its',
    organization: 'Himpunan Mahasiswa Sistem Informasi (HMSI) ITS',
    period: 'Feb 2026 – Oct 2026',
    role: 'Vice President',
    type: 'leadership',
    impact:
      'Oversaw 4 departments (External Affairs, Information Media, Entrepreneurship, Social Development), managing external partnerships and organizational brand presence.',
    metrics: ['4 Departments', 'External Partnerships', 'Brand Presence'],
    links: [
      {
        label: '@hmsi_its',
        url: 'https://www.instagram.com/hmsi_its/',
        platform: 'instagram',
      },
    ],
  },
  {
    id: 'gerigi-ukm-expo',
    organization: 'GERIGI X UKM EXPO 2025',
    period: 'May 2025 – Oct 2025',
    role: 'Vice Head of Creative Division',
    type: 'leadership',
    impact:
      'Led 3 sub-divisions (Content, Media Production, Design); drove multi-platform campaigns achieving 21M+ views, 890K+ likes, 460+ Instagram stories, and 60K+ shares.',
    metrics: ['21M+ Views', '890K+ Likes', '60K+ Shares'],
    links: [
      {
        label: '@gerigiits',
        url: 'https://www.instagram.com/gerigiits/',
        platform: 'instagram',
      },
      {
        label: '@ukmexpo_its',
        url: 'https://www.instagram.com/ukmexpo_its/',
        platform: 'instagram',
      },
    ],
  },
  {
    id: 'asets-situbondo',
    organization: 'Forum Daerah Situbondo (ASETS)',
    period: 'Aug 2024 – Aug 2025',
    role: 'Chairman',
    type: 'leadership',
    impact:
      'Directed INI LHO ITS (ILITS) outreach reaching 6,000+ students across 10 high schools in Situbondo and organized a regional tryout for 115 participants.',
    metrics: ['6,000+ Students', '10 High Schools', '115 Tryout Pax'],
    links: [
      {
        label: '@asets.its',
        url: 'https://www.instagram.com/asets.its/',
        platform: 'instagram',
      },
    ],
  },
  {
    id: 'osis-sman1-situbondo',
    organization: 'OSIS SMAN 1 Situbondo (OSIS BANG: Bangkitkan Aksi Nyata Ganesha)',
    period: '2021 – 2022',
    role: 'Vice Chairman',
    type: 'leadership',
    impact:
      'Supervised 7 operational divisions (40+ student council members) and bridged the executive board, faculty advisors, MPK, and 26 student extracurriculars to align school-wide initiatives.',
    metrics: ['7 Divisions · 40+ Members', '26 Extracurriculars', 'OSIS & MPK Liaison'],
    links: [
      {
        label: 's.id/osissmasaberkibar',
        url: 'https://s.id/osissmasaberkibar',
        platform: 'website',
      },
    ],
  },
  {
    id: 'its-tv',
    organization: 'ITS TV',
    period: 'Feb 2024 – Feb 2026',
    role: 'Technical Division Staff',
    type: 'organization',
    impact:
      'Executed technical operations across 50+ live streaming sessions and 25+ non-news video productions.',
    metrics: ['50+ Livestreams', '25+ Video Productions'],
    links: [
      {
        label: '@itseurekatv',
        url: 'https://www.youtube.com/@itseurekatv',
        platform: 'youtube',
      },
    ],
  },
  {
    id: 'pesraf-2025',
    organization: 'ELITE x PESRAF 2025',
    period: 'Mar 2025 – Sep 2025',
    role: 'Head of Media Production Sub-Division',
    type: 'organization',
    impact:
      'Directed end-to-end video and motion production for the faculty sports and arts festival, delivering the teaser, motion bumpers, match coverage, and aftermovie.',
    metrics: ['Teaser & Aftermovie', 'Motion Bumpers', 'Full-Event Coverage'],
    links: [
      {
        label: '@elitexpesraf',
        url: 'https://www.instagram.com/elitexpesraf/',
        platform: 'instagram',
      },
    ],
  },
  {
    id: 'ini-lho-its-2025',
    organization: 'INI LHO ITS! 2025',
    period: 'Sep 2024 – Feb 2025',
    role: 'Expert Staff of Regional Event',
    type: 'organization',
    impact:
      'Led end-to-end planning, logistics, and on-site operations as PIC of Welcome Surabaya, accommodating 1,200+ high school participants from across Indonesia.',
    metrics: ['1,200+ Participants', 'PIC Welcome Surabaya', 'National Outreach'],
    links: [
      {
        label: '@inilhoits',
        url: 'https://www.instagram.com/inilhoits/',
        platform: 'instagram',
      },
    ],
  },
];

export const softSkills: SoftSkillItem[] = [
  { name: 'Problem Solving', icon: 'Lightbulb' },
  { name: 'Effective Communication', icon: 'MessageSquare' },
  { name: 'Leadership', icon: 'Users' },
  { name: 'Collaborative', icon: 'Handshake' },
  { name: 'Commitment', icon: 'ShieldCheck' },
  { name: 'Humble to Learn', icon: 'BookOpen' },
];

export const hardSkills: string[] = [
  'Data Analysis',
  'Business Intelligence',
  'Data Visualization',
  'SQL Querying',
  'Data Storytelling',
  'Brand Marketing Strategy',
  'Consumer Insight',
  'Marketing Analytics',
  'Analytical Thinking',
];

export const softwareTools: SoftwareToolItem[] = [
  {
    id: 'power-bi',
    name: 'Microsoft Power BI',
    description: 'Interactive KPI & BI Dashboards',
    logo: '/images/tools/power-bi.png',
  },
  {
    id: 'figma',
    name: 'Figma',
    description: 'UI/UX Prototyping & Design Systems',
    logo: '/images/tools/figma.png',
  },
  {
    id: 'looker-studio',
    name: 'Looker Studio',
    description: 'Web & Marketing Data Reporting',
    logo: '/images/tools/looker-studio.png',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    description: 'Relational Database & SQL Querying',
    logo: '/images/tools/postgresql.png',
  },
  {
    id: 'python',
    name: 'Python',
    description: 'Data Analytics, ML & Backend Scripting',
    logo: '/images/tools/python.png',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    description: 'Code Editor & Full-Stack Development',
    logo: '/images/tools/vscode.png',
  },
  {
    id: 'google-colab',
    name: 'Google Colab',
    description: 'Machine Learning & Time-Series Modeling',
    logo: '/images/tools/google-colab.png',
  },
  {
    id: 'excel',
    name: 'Microsoft Excel',
    description: 'Advanced Formulas, Financial & ROI Modeling',
    logo: '/images/tools/excel.png',
  },
  {
    id: 'trello',
    name: 'Trello',
    description: 'Agile / SCRUM Task & Project Management',
    logo: '/images/tools/trello.png',
  },
  {
    id: 'microsoft-office',
    name: 'Microsoft Office',
    description: 'Executive Decks & Documentation',
    logo: '/images/tools/microsoft-office.png',
  },
  {
    id: 'adobe',
    name: 'Adobe Creative Suite',
    description: 'Visual Design & Video Production',
    logo: '/images/tools/adobe.png',
  },
];

export const portfolioCategories: Array<{
  id: 'All' | ProjectCategory;
  label: string;
}> = [
    { id: 'All', label: 'All' },
    { id: 'Professional Works', label: 'Professional Works' },
    { id: 'Data Analytics', label: 'Data Analytics' },
    { id: 'Marketing & Strategy', label: 'Marketing & Strategy' },
    { id: 'Competition', label: 'Competition' },
  ];

export const caseStudies: CaseStudy[] = [
  // ======================== PROFESSIONAL WORKS ========================
  {
    id: 'optina-inalum',
    number: '01',
    category: 'Professional Works',
    categoryTags: ['Predictive ML DSS', 'Enterprise Analytics'],
    title: 'OPTINA: Current Efficiency Prediction & Monitoring DSS (PT INALUM)',
    organization: 'PT Indonesia Asahan Aluminium (INALUM)',
    year: 'Dec 2025 – Feb 2026',
    tagline:
      'Real-time electrolysis pot monitoring, H+1 Current Efficiency ML prediction, and automated rule-based operational recommendations serving ~150 operators.',
    highlightMetrics: [
      'R² = 0.72 (LightGBM)',
      '~150 Operators',
      'Rp 17.5M/yr Est. Benefit',
    ],
    background:
      'PT INALUM operates 340+ electrolysis pots where actual Current Efficiency (CE) is only available on H+1, delaying preventive intervention against pot degradation for ~150 production operators.',
    objectives: [
      'Predict H+1 Current Efficiency across 340+ electrolysis pots ahead of actual lab/daily confirmation.',
      'Deliver live pot health visibility and an automated rule-based recommendation engine for smelting operators.',
      'Manage end-to-end delivery across a 4-person cross-functional team using Agile SCRUM.',
    ],
    methodologySteps: [
      'Business process analysis across smelting & potroom operations (~150 operators)',
      'Data engineering (lag, rolling, and rolling slope features on Daily Result & Metal Quantity datasets)',
      'Model benchmarking (LightGBM vs XGBoost vs CatBoost with 80/20 time-based split)',
      'Full-stack React + FastAPI + PostgreSQL deployment delivered via SCRUM across a 4-person team',
    ],
    keyMetricsSummary:
      'LightGBM selected for production (R² = 0.72, MAE = 6.73, RMSE = 9.51), supporting ~150 operators across 340+ electrolysis pots and cutting daily monitoring by ~30 min/operator.',
    metricCards: [
      { label: 'Production Model', value: 'LightGBM', detail: 'R² 0.72 · MAE 6.73 · RMSE 9.51' },
      { label: 'Users Supported', value: '~150 Ops', detail: 'Monitoring 340+ electrolysis pots' },
      { label: 'Time Saved', value: '~30 min/day', detail: 'Per production operator' },
      { label: 'Est. Cost Benefit', value: 'Rp 17.5M/yr', detail: 'Delivered via 4-person SCRUM' },
    ],
    impact:
      'Enables preventive intervention before pot degradation across ~150 operators, reducing daily monitoring time by ~30 minutes/operator with an estimated annual operational cost benefit of Rp 17,500,000.',
    role: 'Data Analyst, Project Leader (4-person SCRUM team) & Frontend/Dashboard Developer.',
    stack: [
      'React.js',
      'Python',
      'FastAPI',
      'LightGBM',
      'PostgreSQL (Railway)',
      'SCRUM',
      'Vercel',
    ],
    image: '/images/inalum/inalum-08.jpeg',
    imageLabel: 'PT INALUM Data Analyst & OPTINA DSS Internship',
    gallery: [
      {
        src: '/images/inalum/inalum-01.jpeg',
        label: 'Day 1 at PT INALUM',
        caption:
          'Kickoff day starting the Data Analyst & DSS internship program at PT Indonesia Asahan Aluminium (INALUM).',
      },
      {
        src: '/images/inalum/inalum-02.jpeg',
        label: 'Division Onboarding',
        caption:
          'Initial project scoping and stakeholder onboarding session with Mr. Faisal, Head of Division.',
      },
      {
        src: '/images/inalum/inalum-03.jpeg',
        label: 'Smelting Field Visit',
        caption:
          'On-site operational field visit observing reduction pot (pot reduksi) operations directly on the plant floor.',
      },
      {
        src: '/images/inalum/inalum-04.jpeg',
        label: 'Carbon Plant Session',
        caption:
          'Technical discussion and process alignment at the PT INALUM Carbon Plant with Mr. Andika.',
      },
      {
        src: '/images/inalum/inalum-05.jpeg',
        label: 'Operational Alignment & Discovery',
        caption:
          'Field documentation with the PT INALUM intern team during business process discovery and data engineering alignment.',
      },
      {
        src: '/images/inalum/inalum-06.jpeg',
        label: 'Metal Tapping Scheduler Visit',
        caption:
          'Site visit and hands-on learning session on metal tapping scheduling workflows with Mr. Gratha and Mr. Dani.',
      },
      {
        src: '/images/inalum/inalum-07.jpeg',
        label: 'Anode Cracking Project Presentation',
        caption:
          'Presenting a supplementary analytical project on anode cracking with the Carbon Department.',
      },
      {
        src: '/images/inalum/inalum-08.jpeg',
        label: 'Final Project Team Collaboration',
        caption:
          'Cross-functional SCRUM team collaboration delivering the OPTINA Decision Support System.',
      },
    ],
    documents: [
      {
        label: 'OJT Report (PDF)',
        url: '/certificates/INALUM_OJT_Report.pdf',
        filename: 'INALUM_OJT_Report.pdf',
      },
      {
        label: 'MAGENTA Certificate (PDF)',
        url: '/certificates/INALUM_MAGENTA_Certificate.pdf',
        filename: 'INALUM_MAGENTA_Certificate.pdf',
      },
    ],
  },
  {
    id: 'aeris-pelindo',
    number: '02',
    category: 'Professional Works',
    categoryTags: ['Enterprise Governance', 'Full-Stack Data Platform'],
    title: 'AERIS: Automated Enterprise Records & Information System (PT Pelindo TPS)',
    organization: 'PT Pelindo Terminal Petikemas Surabaya',
    year: 'Aug 2026 – Oct 2026',
    tagline:
      'End-to-end enterprise ISO document governance platform standardizing 1,771 controlled documents across 14 departments and 4 document types.',
    highlightMetrics: [
      '1,771 ISO Docs',
      '14 Departments',
      'RLS & Approval Engine',
    ],
    background:
      'The Commercial & Management System division manually tracked 1,771+ ISO-controlled documents (ISO 9001, 14001, 45001) across 4 document types (Guidelines, Work Instructions, Procedures, Forms) in spreadsheets, resulting in 771 overdue records (~43%) and fragmented access control.',
    objectives: [
      'Cleanse and standardize 1,771 ISO documents spanning Guidelines, Work Instructions, Procedures, and Forms across 14 departments.',
      'Digitize end-to-end document upload, review, cross-department approval, and role/NIPP-based access control.',
      'Accelerate ISO compliance readiness with real-time overdue monitoring.',
    ],
    methodologySteps: [
      'ISO 9001, 14001 & 45001 compliance audit across 14 commercial & operational departments',
      'Data cleansing & standardization of 1,771 controlled records across 4 document types',
      'Power BI analytical prototype for executive validation',
      'Full-stack React 19 & Supabase platform with NIPP authentication, PostgreSQL Row-Level Security (RLS), and cross-department approval stepper',
      'User Acceptance Testing (UAT) & production rollout',
    ],
    keyMetricsSummary:
      '1,771+ ISO documents standardized across 4 document types and 14 departments, surfacing 774 Active (Ready) and 771 Overdue documents with live audit tracking.',
    metricCards: [
      { label: 'Standardized Docs', value: '1,771+', detail: 'Guidelines, WI, Procedures, Forms' },
      { label: 'Active (Ready)', value: '774', detail: 'Verified & audit-compliant' },
      { label: 'Overdue Tracked', value: '771 (~43%)', detail: 'Real-time compliance alerts' },
      { label: 'Org Coverage', value: '14 Depts', detail: 'NIPP Auth + PostgreSQL RLS' },
    ],
    impact:
      'Replaced manual Excel silos with a unified governance platform, enforcing confidential access control via RLS and accelerating cross-department ISO audit readiness.',
    role: 'End-to-End Analyst & Developer (data cleansing, Power BI prototype, React 19 & Supabase engineering, UAT).',
    stack: ['React 19', 'Supabase (PostgreSQL + RLS)', 'Power BI', 'Excel', 'Vercel'],
    image: '/images/pelindo/pelindo-01.jpg',
    imageLabel: 'PT Pelindo TPS Port Visit & AERIS Internship',
    gallery: [
      {
        src: '/images/pelindo/pelindo-01.jpg',
        label: 'Port Terminal Field Visit',
        caption:
          'First on-site field visit to the Surabaya container terminal, observing port operations and end-to-end business processes.',
      },
      {
        src: '/images/pelindo/pelindo-02.jpg',
        label: 'Management System Team Visit',
        caption:
          'Group documentation with the PT Pelindo Terminal Petikemas Management System division during our terminal visit.',
      },
      {
        src: '/images/pelindo/pelindo-03.jpg',
        label: 'System Downtime Contingency Simulation',
        caption:
          'Participating in an operational resilience drill simulating enterprise system downtime and emergency business continuity protocols.',
      },
      {
        src: '/images/pelindo/pelindo-04.jpg',
        label: 'Weekly Alignment Meeting',
        caption:
          'Weekly division progress meeting reviewing ISO document standardization milestones and AERIS platform development.',
      },
      {
        src: '/images/pelindo/pelindo-05.jpg',
        label: 'Post-Simulation Team Debrief',
        caption:
          'Management System team documentation following the successful completion of the system downtime contingency simulation.',
      },
      {
        src: '/images/pelindo/pelindo-06.jpg',
        label: 'Team Studio Session',
        caption:
          'Division photo studio session celebrating a warm, supportive, and collaborative team culture at PT Pelindo TPS.',
      },
      {
        src: '/images/pelindo/pelindo-07.jpg',
        label: 'Final Day at PT Pelindo TPS',
        caption:
          'Wrapping up the Data & Management System internship at PT Pelindo Terminal Petikemas Surabaya after delivering the AERIS platform.',
      },
    ],
    documents: [
      {
        label: 'Final Project Report (PDF)',
        url: '/certificates/PELINDO_Final_Project_Report.pdf',
        filename: 'PELINDO_Final_Project_Report.pdf',
      },
    ],
    liveUrl: 'https://tps-sisman.vercel.app/',
  },
  {
    id: 'bi-dashboard-blibli',
    number: '03',
    category: 'Professional Works',
    categoryTags: ['Business Intelligence', 'E-Commerce Analytics'],
    specialBadge: 'Top 3 Best Dashboard · HaKI Candidate (DJKI Kemenkumham RI)',
    title:
      'Business Intelligence Dashboard for IT & E-Commerce Performance (PT Blibli Case Study)',
    organization: 'PT Global Digital Niaga Tbk (Blibli) | Case Study',
    year: '2025',
    tagline:
      'Top-3 award-winning, HaKI-nominated dual-tier Power BI dashboard tracking IT-BSC & e-commerce KPIs across HQ and Branch operations.',
    highlightMetrics: [
      'Top 3 & HaKI Selected',
      '8-Member Team Lead',
      '4 IT-BSC Pillars',
    ],
    background:
      'Led an 8-member analytics team to architect dual-level executive (Headquarters) and operational (Branch Office) BI dashboards for PT Global Digital Niaga Tbk (Blibli), unifying IT Balanced Scorecard governance with e-commerce performance metrics.',
    objectives: [
      'Formulate SMART KPIs across all 4 IT-BSC perspectives alongside e-commerce operational health (order accuracy, logistics performance, digital channel adoption).',
      'Build a clean star-schema data model in Power BI with dynamic slicers by Branch, Quarter, Year, and Month.',
      'Deliver IP-worthy analytical clarity suitable for both C-level strategic reviews and daily branch operations.',
    ],
    methodologySteps: [
      'SMART KPI design across 4 IT-BSC pillars (Corporate Contribution, User Orientation, Operational Excellence, Future Orientation) & e-commerce KPIs',
      'Synthetic enterprise dataset generation (order accuracy, logistics SLA, digital channel adoption) using Python & Excel',
      'Power Query ETL pipeline & automated data cleansing',
      'Star-schema modeling (dim_time & branch dimensions) across dual HQ & Branch views',
      'Interactive Power BI authoring led across an 8-member project team',
    ],
    keyMetricsSummary:
      'Awarded Top 3 Best Dashboard and selected for HaKI (Intellectual Property Registration) by DJKI Kemenkumham RI; spans 4 IT-BSC pillars and core e-commerce KPIs with 4D interactive slicers.',
    metricCards: [
      { label: 'Recognition', value: 'Top 3 & HaKI', detail: 'Selected for DJKI IP registration' },
      { label: 'Team Leadership', value: '8 Members', detail: 'Project Lead & BI Architect' },
      { label: 'KPI Coverage', value: '4 IT-BSC', detail: 'Order accuracy, logistics, digital adoption' },
      { label: 'Architecture', value: 'HQ + Branch', detail: 'Star-schema Power Query ETL' },
    ],
    impact:
      'Recognized among the Top 3 Best Dashboards and nominated for official HaKI IP registration (DJKI Kemenkumham RI), empowering executives and branch leads to pinpoint logistics, order accuracy, and digital adoption gaps instantly.',
    role: 'Project Lead (8-member team), Power BI Online/Desktop setup, data model architect, and dashboard designer.',
    stack: ['Microsoft Power BI', 'Power Query (ETL)', 'Python', 'Excel', 'Star Schema'],
    image: '/images/blibli/blibli-01-hq-cc.png',
    imageLabel: 'PT Blibli IT-BSC Headquarters & Branch Power BI Dashboards',
    gallery: [
      {
        src: '/images/blibli/blibli-01-hq-cc.png',
        label: 'HQ Dashboard: Corporate Contribution (CC)',
        caption:
          'Cross-branch IT budget realization (87.8%), average IT maintenance cost (Rp 47.22M), IT stability (83.7%), and IT asset utilization (82.9%).',
      },
      {
        src: '/images/blibli/blibli-02-hq-uo.png',
        label: 'HQ Dashboard: User Orientation (UO)',
        caption:
          'Page response time (81.85%), Customer Satisfaction Index (90.97%), ticket response time, retention & click rate (47.54%), and internal digital adoption (86.44%).',
      },
      {
        src: '/images/blibli/blibli-03-hq-oe.png',
        label: 'HQ Dashboard: Operational Excellence (OE)',
        caption:
          'IT security audit compliance (83.47%), network stability (99.77%), incident handling effectiveness (83.94%), tracking & fulfillment accuracy (97.12%), and API success rate (99.48%).',
      },
      {
        src: '/images/blibli/blibli-04-hq-fo.jpeg',
        label: 'HQ Dashboard: Future Orientation (FO)',
        caption:
          'IT staff training participation (76.04%), validated prototypes (77.08%), Agile adoption (83.62%), AI/ML unit implementation (40.54%), and security patch compliance (95.59%).',
      },
      {
        src: '/images/blibli/blibli-05-branch-cc.png',
        label: 'Jakarta Branch: Corporate Contribution (CC)',
        caption:
          'Monthly branch IT budget realization (92%), maintenance spend tracking (Rp 36.69M), infrastructure stability (90%), and asset utilization (88%).',
      },
      {
        src: '/images/blibli/blibli-06-branch-uo.png',
        label: 'Jakarta Branch: User Orientation (UO)',
        caption:
          'Branch-level page load time trends, CSAT tracking, customer ticket response SLA, repeat purchase retention, and employee digital tool adoption.',
      },
      {
        src: '/images/blibli/blibli-07-branch-oe.png',
        label: 'Jakarta Branch: Operational Excellence (OE)',
        caption:
          'Branch security audit compliance, network stability monitoring, incident resolution effectiveness (88.7%), order fulfillment accuracy, and API success rate.',
      },
      {
        src: '/images/blibli/blibli-08-branch-fo.png',
        label: 'Jakarta Branch: Future Orientation (FO)',
        caption:
          'Branch training & certification completion, new feature rollouts, Agile project adoption, AI/ML solution implementation (80.17%), and security patch compliance.',
      },
    ],
    documents: [
      {
        label: 'HQ Final Report (PDF)',
        url: '/certificates/BLIBLI_HQ_Final_Report.pdf',
        filename: 'BLIBLI_HQ_Final_Report.pdf',
      },
      {
        label: 'Branch Final Report (PDF)',
        url: '/certificates/BLIBLI_Branch_Final_Report.pdf',
        filename: 'BLIBLI_Branch_Final_Report.pdf',
      },
    ],
  },

  // ======================== MARKETING & STRATEGY ========================
  {
    id: 'unilever-market-maker-2026',
    number: '08',
    category: 'Marketing & Strategy',
    categoryTags: ['FMCG Brand Strategy', 'Financial ROI Modeling'],
    specialBadge: 'Top 5 National Finalist · Out of 154 Teams',
    title:
      'Unilever U-Market Maker 2026: Dove Hairfall Biotin Brand & O2O Campaign',
    organization: 'PT Unilever Indonesia (Grha Unilever Final Pitch)',
    year: '2026',
    tagline:
      'Integrated Rp 8.27B O2O brand strategy shifting consumer mindset from #SalahFokus to #ScalpFokus ("Piece of Me") with ~55% projected ROI.',
    highlightMetrics: [
      'Top 5 / 154 Teams',
      'Rp 8.27B Plan · ~55% ROI',
      'n=111 Consumer Survey',
    ],
    background:
      'Primary research revealed 94% of consumers rely solely on shampoo for hair fall and 84.5% do not realize the root cause starts at the scalp. Built a comprehensive FMCG brand & financial plan for Dove Hairfall Biotin Series out of 154 competing teams.',
    objectives: [
      'Reframe category perception from strand-only care (#SalahFokus) to scalp-root care (#ScalpFokus).',
      'Combine analytical rigor (primary survey n=111, 6P competitive benchmarking, Rp 8.27B financial ROI model) with iconic O2O & experiential brand activations.',
      'Target high-propensity cohorts: Postpartum Moms, Hairfall Sufferers, and Hijabi Women.',
    ],
    methodologySteps: [
      'Primary quantitative consumer survey (n = 111) identifying the 94% shampoo-only & 84.5% scalp-awareness gap',
      '6P competitive benchmarking across 5 competing haircare brands',
      'Target cohort strategy (Postpartum Moms, Hairfall Sufferers, Hijabi Women)',
      'Integrated activation architecture: Bus Handle OOH, Paper Doll O2O & Dove Hair Fair experiential event',
      'Full P&L, ROI (~55%), NPV (Rp 4.58B) & 5.7-month payback modeling pitched at Grha Unilever',
    ],
    keyMetricsSummary:
      'Top 5 National Finalist out of 154 teams: Rp 8.27B investment, Rp 12.85B projected return (~55% ROI), Rp 4.58B NPV (5.7-month payback), 10–12M monthly commuter reach, 3,500+ product trials, and +30% projected brand awareness.',
    metricCards: [
      { label: 'Projected ROI', value: '~55%', detail: 'Rp 8.27B inv → Rp 12.85B return' },
      { label: 'Projected NPV', value: 'Rp 4.58B', detail: '5.7-month payback period' },
      { label: 'Consumer Survey', value: 'n = 111', detail: '6P benchmarking across 5 brands' },
      { label: 'Monthly Reach', value: '10–12M', detail: '3,500+ trials · +30% awareness' },
    ],
    highlightsSectionTitle: 'Integrated Brand Activations: "Pull, Play, Prove"',
    highlightsList: [
      'Bus Handle OOH Campaign across 1,200 TransJakarta units spanning 8 strategic commuter corridors (10–12M monthly reach).',
      'Tear-off Paper Doll O2O Campaign driving viral Instagram #ScalpFokus UGC and QR scan-to-redeem trials (3,500+ free trials).',
      'Dove Hair Fair Experiential Event featuring on-ground scalp diagnostics, product sampling, and community engagement.',
    ],
    impact:
      'Selected Top 5 National Finalist out of 154 teams and pitched live at Grha Unilever with a commercially defensible Rp 4.58B NPV growth blueprint.',
    role: 'Consumer research lead, 6P competitor analyst, campaign strategist, financial ROI modeler & final presenter.',
    stack: [
      'Consumer Insights',
      '6P Benchmarking',
      'Financial ROI Modeling',
      'OOH & O2O Activation',
      'Experiential Marketing',
    ],
    image: '/images/unilever/unilever-07.jpg',
    imageLabel: 'Unilever U-Market Maker 2026 Final Pitch at Grha Unilever',
    gallery: [
      {
        src: '/images/unilever/unilever-01.jpg',
        label: 'First Brainstorming with Team AMAN AJA',
        caption:
          'Initial kickoff meeting and strategic brainstorming session with Team AMAN AJA to frame the Dove Hairfall Biotin consumer challenge.',
      },
      {
        src: '/images/unilever/unilever-02.jpg',
        label: 'Suroboyo Bus OOH Campaign Shoot',
        caption:
          'On-location 3-minute campaign video shoot aboard Suroboyo Bus bringing the #ScalpFokus Bus Handle OOH activation concept to life.',
      },
      {
        src: '/images/unilever/unilever-03.jpg',
        label: 'Top 57 Semifinal Pitch Deck Submission',
        caption:
          'Completing and submitting our data-backed brand strategy and financial ROI pitch deck to advance among the Top 57 teams nationwide.',
      },
      {
        src: '/images/unilever/unilever-04.jpg',
        label: 'Late-Night Semifinal Video Production',
        caption:
          'Early-morning filming and production sprint preparing the semifinal case study video submission ahead of the national stage.',
      },
      {
        src: '/images/unilever/unilever-05.jpg',
        label: 'Arrival at Grha Unilever Indonesia',
        caption:
          'Arriving at Grha Unilever Indonesia headquarters in BSD for the national semifinal and final stages of U-Market Maker 2026.',
      },
      {
        src: '/images/unilever/unilever-06.jpg',
        label: 'Day 1 National Semifinalists Gathering',
        caption:
          'Group photo with fellow Unilever U-Market Maker 2026 national semifinalists on Day 1 at Grha Unilever.',
      },
      {
        src: '/images/unilever/unilever-07.jpg',
        label: 'Final Pitch for the Top 3 Stage',
        caption:
          'Delivering our final live presentation at Grha Unilever, pitching the Rp 8.27B #ScalpFokus O2O brand plan and ~55% projected ROI.',
      },
      {
        src: '/images/unilever/unilever-08.jpg',
        label: 'Unilever U-Market Maker 2026 Cohort',
        caption:
          'Closing celebration and group photo alongside all Unilever U-Market Maker 2026 finalists and Unilever Indonesia leaders.',
      },
    ],
    documents: [
      {
        label: 'Final Pitch Deck (PDF)',
        url: '/certificates/UNILEVER_UMM_Final_Deck_AMAN_AJA.pdf',
        filename: 'UNILEVER_UMM_Final_Deck_AMAN_AJA.pdf',
      },
      {
        label: 'Executive One-Pager (PDF)',
        url: '/certificates/UNILEVER_UMM_OnePager_AMAN_AJA.pdf',
        filename: 'UNILEVER_UMM_OnePager_AMAN_AJA.pdf',
      },
    ],
  },
  {
    id: 'rawat-kasih-gemastik',
    number: '10',
    category: 'Competition',
    categoryTags: ['Consumer-Validated UX', 'AI-Assisted Health Product'],
    specialBadge: 'National Gold Medalist · GEMASTIK XVIII 2025',
    title:
      'Rawat Kasih: Caregiver-Assistant Mobile App (Gold Medal UX Design, GEMASTIK XVIII 2025)',
    organization: 'GEMASTIK XVIII | Ministry of Education RI',
    year: '2025',
    tagline:
      'Consumer-validated elderly care app combining CNN-based physical exam photo auto-classification with shift & medication workflows.',
    highlightMetrics: [
      'National Gold Medal',
      'SUS 76 → 88+ (+16%)',
      'CNN Photo Auto-Classify',
    ],
    background:
      'Caregivers (pramurukti) in nursing homes (Panti Wreda) face manual log overload, complex medication schedules, and shift-handoff miscommunication, while families lack consistent visibility into elderly care.',
    objectives: [
      'Streamline caregiver shift handoffs and medication management through deeply empathetic UX research.',
      'Integrate CNN-based physical examination photo auto-classification to accelerate routine health checks.',
      'Validate usability rigorously using Nielsen’s 10 Heuristic Evaluation and iterative SUS benchmarking.',
    ],
    methodologySteps: [
      'Empathize: In-depth contextual interviews with caregivers (pramurukti), nursing home managers & families',
      'Define & Ideate: Synthesized shift-handoff breakdowns into caregiver-first mobile architecture',
      'High-Fidelity Prototyping featuring CNN-based physical exam photo auto-classification',
      'Nielsen’s 10 Heuristic Evaluation & 5-iteration Design Thinking refinement',
      'Iterative System Usability Scale (SUS) testing raising score from 76 to 88+ (+16%)',
    ],
    keyMetricsSummary:
      'Awarded National Gold Medalist at GEMASTIK XVIII 2025; validated via Nielsen’s 10 Heuristic Evaluation with SUS improving from 76 to 88+ (+16% Excellent / Acceptable).',
    metricCards: [
      { label: 'National Award', value: 'Gold Medal', detail: 'GEMASTIK XVIII UX Design 2025' },
      { label: 'SUS Improvement', value: '76 → 88+', detail: '+16% usability lift (Excellent)' },
      { label: 'AI Feature', value: 'CNN Vision', detail: 'Physical exam photo auto-classify' },
      { label: 'Evaluation', value: '10 Heuristics', detail: 'Nielsen Heuristics + 5 iterations' },
    ],
    highlightsSectionTitle: 'Key Product Features',
    highlightsList: [
      'CNN-Based Physical Examination Photo Auto-Classification: automated visual health classification from routine caregiver photos.',
      'Persona Oma Opa: unified elderly resident profiles with care preferences and medical history.',
      'Shift Notes (Catatan Shift): structured caregiver handoff logs eliminating cross-shift miscommunication.',
      'Real-Time Medication Manager (Kelola Obat): scheduled dosage checklists and verification tracking.',
      'Physical Condition Photo Gallery & Family Visit Log: transparent progress archive connecting families and caregivers.',
    ],
    impact:
      'Won the National Gold Medal at GEMASTIK XVIII 2025, demonstrating a +16% usability uplift (SUS 76 → 88+) validated directly with elderly-care stakeholders.',
    role: 'UX Researcher, Interaction Designer & Product Strategist (Design Thinking, Nielsen Heuristics & SUS testing).',
    stack: [
      'Figma',
      'Design Thinking',
      'UX Research',
      'Nielsen 10 Heuristics',
      'System Usability Scale (SUS)',
      'CNN Concept',
    ],
    image: '/images/gemastik/gemastik-08.jpg',
    imageLabel: 'Team INNOVATE, GEMASTIK XVIII 2025 UX Design Gold Medalists',
    gallery: [
      {
        src: '/images/gemastik/gemastik-01.jpg',
        label: 'Team INNOVATE Kickoff Meeting (February 2025)',
        caption:
          'First kickoff meeting of Team INNOVATE in February 2025, aligning on our GEMASTIK XVIII UX Design roadmap and defining our mission to support elderly caregivers.',
      },
      {
        src: '/images/gemastik/gemastik-02.jpg',
        label: 'First Nursing Home Field Visit (April 2025)',
        caption:
          'Initial contextual inquiry and empathetic field visit to a local Panti Wredha in April 2025, observing elderly care routines and interviewing caretakers on daily workflow challenges.',
      },
      {
        src: '/images/gemastik/gemastik-03.jpg',
        label: 'Research Site Finalization at Panti Wredha',
        caption:
          'Confirming our official research partner site while observing the extensive stacks of manual paper logbooks used to track daily elderly care and medication schedules.',
      },
      {
        src: '/images/gemastik/gemastik-04.jpg',
        label: 'Second Alignment Visit with Panti Wredha Surya Management',
        caption:
          'Second on-site alignment session with the management team of Rumah Usiawan Panti Surya to map institutional care protocols, caregiver shift handoffs, and stakeholder needs.',
      },
      {
        src: '/images/gemastik/gemastik-05.jpg',
        label: 'First Usability Testing with Caregivers (August 2025)',
        caption:
          'Conducting our inaugural hands-on usability testing session directly with caregivers (pramurukti) at Panti Wredha Surya to validate Rawat Kasih flows and collect SUS feedback.',
      },
      {
        src: '/images/gemastik/gemastik-06.jpg',
        label: 'Communal Mentoring & Progress Review',
        caption:
          'Communal progress review and mentoring session with our ITS faculty advisor, refining heuristic evaluation findings, CNN feature flows, and final competition pitch clarity.',
      },
      {
        src: '/images/gemastik/gemastik-07.jpg',
        label: 'Gold Medal UX Design GEMASTIK XVIII 2025',
        caption:
          'Alhamdulillah, Team INNOVATE was officially crowned National Gold Medalist (1st Place) in Division IV UX Design at the GEMASTIK XVIII 2025 National Finals.',
      },
      {
        src: '/images/gemastik/gemastik-08.jpg',
        label: 'Team INNOVATE, National Gold Medalists',
        caption:
          'Official studio portrait of Team INNOVATE representing Institut Teknologi Sepuluh Nopember (ITS) with our GEMASTIK XVIII 2025 UX Design Gold Medals.',
      },
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=vPSgJePathU',
    documents: [
      {
        label: 'Final Report (PDF)',
        url: '/certificates/GEMASTIK_RawatKasih_Final_Report.pdf',
        filename: 'GEMASTIK_RawatKasih_Final_Report.pdf',
      },
      {
        label: 'Exhibition Poster (PDF)',
        url: '/certificates/GEMASTIK_RawatKasih_Poster.pdf',
        filename: 'GEMASTIK_RawatKasih_Poster.pdf',
      },
    ],
  },
  {
    id: 'gerigi-ukm-expo-2025',
    number: '09',
    category: 'Marketing & Strategy',
    categoryTags: ['Marketing & Brand', 'Campaign Analytics'],
    title: 'GERIGI X UKM EXPO 2025: Multi-Platform Brand & Creative Campaign',
    organization: 'GERIGI X UKM EXPO ITS 2025',
    year: 'May 2025 – Oct 2025',
    tagline:
      'End-to-end digital campaign strategy and creative production leadership across Content, Media Production, and Design divisions.',
    highlightMetrics: ['21M+ Total Views', '890K+ Likes', '60K+ Shares'],
    background:
      'As ITS’s flagship orientation and student organization showcase, GERIGI X UKM EXPO 2025 required a cohesive multi-platform brand identity and high-velocity digital storytelling engine to captivate thousands of incoming freshmen and national audiences.',
    objectives: [
      'Direct unified creative strategy across 3 sub-divisions: Content, Media Production, and Design.',
      'Maximize organic multi-platform awareness, engagement, and shareability across Reels, TikTok, and Instagram Stories.',
      'Use ongoing content performance analytics to iterate hooks, formats, and posting cadences.',
    ],
    methodologySteps: [
      'Brand direction & visual identity alignment across Content, Media Production & Design teams',
      'Multi-platform editorial calendar engineering tailored to audience peak attention windows',
      'High-frequency storytelling sprints producing 460+ Instagram Stories & viral short-form video series',
      'Campaign performance tracking across views, likes, shares, and engagement velocity',
    ],
    keyMetricsSummary:
      'Generated 21M+ total views, 890K+ likes, 460+ Instagram stories, and 60K+ shares organically across digital channels while coordinating 3 specialized creative sub-divisions.',
    metricCards: [
      { label: 'Total Views', value: '21M+', detail: 'Multi-platform organic reach' },
      { label: 'Total Likes', value: '890K+', detail: 'High audience engagement' },
      { label: 'Instagram Stories', value: '460+', detail: 'Consistent live coverage' },
      { label: 'Total Shares', value: '60K+', detail: 'Organic viral amplification' },
    ],
    highlightsSectionTitle: 'Creative & Campaign Leadership Scope',
    highlightsList: [
      'Led 3 sub-divisions (Content, Media Production, Design) from ideation to final asset QA.',
      'Built repeatable short-form content frameworks driving 60K+ organic shares.',
      'Balanced brand consistency with rapid real-time event storytelling (460+ IG Stories).',
    ],
    impact:
      'Delivered record-scale organic visibility of 21M+ views and 890K+ likes, elevating campus brand equity and student engagement across ITS.',
    role: 'Vice Head of Creative Division (overseeing Content, Media Production, and Design sub-divisions).',
    stack: [
      'Brand Strategy',
      'Campaign Analytics',
      'Content Strategy',
      'Adobe Creative Suite',
      'Figma',
      'Cross-Functional Leadership',
    ],
    image: '/images/gerex/gerex-06.jpg',
    imageLabel: 'GERIGI X UKM EXPO 2025 Creative Division',
    gallery: [
      {
        src: '/images/gerex/gerex-01.jpg',
        label: 'GERIGI X UKM EXPO 2025 Teaser Production',
        caption:
          'On-location filming wrap with the cast and creative production crew for the official GERIGI X UKM EXPO 2025 teaser video, setting the visual tone and momentum for the multi-platform launch.',
      },
      {
        src: '/images/gerex/gerex-02.jpg',
        label: 'Cross-Division Video Content Collaboration',
        caption:
          'Behind-the-scenes shoot collaborating across committee divisions to co-produce engaging short-form video assets and narrative storytelling for Instagram Reels and TikTok.',
      },
      {
        src: '/images/gerex/gerex-03.jpg',
        label: 'Day 1 GERIGI X UKM EXPO 2025',
        caption:
          'Kickoff day with the Creative Division team coordinating real-time event documentation, rapid social media publishing, and live Instagram Story coverage across campus.',
      },
      {
        src: '/images/gerex/gerex-04.jpg',
        label: 'Day 2 GERIGI X UKM EXPO 2025',
        caption:
          'Creative Division team on the main outdoor stage during Day 2 of GERIGI X UKM EXPO 2025, capturing peak event highlights and high-velocity audience engagement.',
      },
      {
        src: '/images/gerex/gerex-05.jpg',
        label: 'Day 3 GERIGI X UKM EXPO 2025 Wrap-Up',
        caption:
          'Celebrating the successful conclusion of the three-day flagship event after delivering 460+ live Instagram Stories and driving 21M+ organic multi-platform views.',
      },
      {
        src: '/images/gerex/gerex-06.jpg',
        label: 'Creative Division Studio Portrait',
        caption:
          'Official studio photo session with the full Creative Division spanning the Content, Media Production, and Design sub-divisions behind GERIGI X UKM EXPO 2025.',
      },
    ],
  },
  {
    id: 'noomic-findit-2025',
    number: '11',
    category: 'Competition',
    categoryTags: ['Marketing & Consumer Research', 'Product Strategy'],
    specialBadge: 'National Semi-Finalist · FIND IT! 2025',
    title:
      'Noomic: Gamified Financial Literacy App (National Semi-Finalist, FIND IT! 2025)',
    organization: 'FIND IT! UGM 2025 | National Innovation Competition',
    year: '2025',
    tagline:
      'Consumer-researched gamified mobile app closing Indonesia’s teen financial literacy gap through behavioral nudges and modular engagement.',
    highlightMetrics: [
      'n = 76 Teen Survey',
      '52.6% Impulsive Spend',
      '5-App Comp. Audit',
    ],
    background:
      'According to SNLIK 2024, only 51.70% of Indonesian teenagers aged 15–17 possess basic financial literacy. Noomic bridges this behavioral and educational gap with gamified personal finance designed specifically for Gen-Z habits.',
    objectives: [
      'Validate real adolescent financial behaviors and pain points via primary quantitative consumer research.',
      'Benchmark existing personal finance apps to pinpoint whitespace in gamified youth engagement.',
      'Translate insights into a differentiated 4-module product positioning and go-to-market concept.',
    ],
    methodologySteps: [
      'Secondary market sizing (SNLIK 2024: 51.70% basic literacy among ages 15–17)',
      'Primary quantitative survey (n = 76 teens aged 12–19) revealing 46.1% lacked basic literacy & 52.6% showed impulsive spending',
      'Competitive feature & positioning audit across 5 apps (Money Lover, Monefy, Mint, FindMap, Sepran)',
      'Product strategy & gamified UX architecture across 4 core modules (NoomiLearn, NoomiTrack, NoomiRank, NoomiConnect)',
    ],
    keyMetricsSummary:
      'Primary survey (n=76 teens aged 12–19) exposed 46.1% lacking basic literacy and 52.6% exhibiting impulsive spending; 5-competitor audit informed 4 core modules advancing the team to National Semi-Finalist at FIND IT! 2025.',
    metricCards: [
      { label: 'National Benchmark', value: '51.70%', detail: 'SNLIK 2024 literacy (ages 15–17)' },
      { label: 'Primary Survey', value: 'n = 76', detail: 'Teens aged 12–19 quantified' },
      { label: 'Key Pain Points', value: '52.6%', detail: 'Impulsive spend · 46.1% low literacy' },
      { label: 'Competitive Audit', value: '5 Apps', detail: 'Money Lover, Monefy, Mint, FindMap, Sepran' },
    ],
    highlightsSectionTitle: '4 Core Product Modules',
    highlightsList: [
      'NoomiLearn: bite-sized, gamified financial literacy micro-modules tailored for teen attention spans.',
      'NoomiTrack: frictionless allowance and daily expense tracking targeting impulsive spending habits.',
      'NoomiRank: streak mechanics, badges, and peer leaderboards sustaining long-term retention.',
      'NoomiConnect: social savings challenges and safe youth community accountability.',
    ],
    impact:
      'Named National Semi-Finalist at FIND IT! 2025 with a quantitatively validated product positioning grounded in primary Gen-Z consumer research.',
    role: 'Consumer Researcher, Competitive Analyst & Product Strategist.',
    stack: [
      'Quantitative Research',
      'Competitive Benchmarking',
      'Product Positioning',
      'Gamification Design',
      'Figma',
    ],
    image: '/images/noomic/noomic-01.jpg',
    imageLabel: 'Team INNOVATE, FIND IT! 2025 Noomic Project',
    gallery: [
      {
        src: '/images/noomic/noomic-01.jpg',
        label: 'FIND IT! 2025 Strategy & Brainstorming Meetup',
        caption:
          'Team INNOVATE brainstorming session at campus to define Noomic’s flashcard-based gamification concept, Gen-Z survey framework, and core product modules for FIND IT! 2025.',
      },
      {
        src: '/images/noomic/noomic-02.jpg',
        label: 'Noomic Deliverable Video Production',
        caption:
          'Behind-the-scenes filming session producing the official Noomic product walkthrough and concept pitch video for the FIND IT! 2025 UX competition.',
      },
      {
        src: '/images/noomic/noomic-03.jpg',
        label: 'Final Submission Meetup',
        caption:
          'Late-night team meetup wrapping up the final video edit, UX proposal document, and competition deliverables ahead of the FIND IT! 2025 submission deadline.',
      },
    ],
    youtubeUrl: 'https://youtu.be/tgalUlG-vo8',
    documents: [
      {
        label: 'UX Competition Proposal (PDF)',
        url: '/certificates/FINDIT_Noomic_Proposal.pdf',
        filename: 'FINDIT_Noomic_Proposal.pdf',
      },
    ],
  },

  // ======================== DATA ANALYTICS ========================
  {
    id: 'smart-city-climate-forecasting',
    number: '04',
    category: 'Data Analytics',
    categoryTags: ['Time Series Forecasting', 'Deep Learning'],
    title: 'Smart City Climate Temperature Forecasting (Time Series & Deep Learning)',
    organization: 'Time Series & Deep Learning Modeling',
    year: '2024 – 2025',
    tagline:
      'Comparative Bi-LSTM, XGBoost, and DFNN+CatBoost ensemble forecasting benchmark for long-horizon urban climate mitigation.',
    highlightMetrics: [
      'Bi-LSTM RMSE 0.0347',
      '962-Day Horizon',
      'r = 0.84 Humidity Corr',
    ],
    background:
      'Urban temperature volatility directly impacts energy demand, public health, and smart city infrastructure. Accurate multi-horizon forecasting enables proactive urban climate mitigation.',
    objectives: [
      'Quantify meteorological feature correlations driving urban temperature dynamics.',
      'Benchmark deep sequential (Bi-LSTM), gradient boosting (XGBoost), and hybrid ensemble (DFNN + CatBoost) models.',
      'Balance short-term precision against long-term forecasting stability up to 962 days ahead.',
    ],
    methodologySteps: [
      'Correlation analysis identifying Specific Humidity as the strongest predictor (r = 0.84)',
      'Min-Max normalization & sliding-window time-series sequence engineering',
      'Training Bi-LSTM, XGBoost, and Ensemble Blending (DFNN + CatBoost)',
      '80/20 temporal split evaluation & 962-day horizon stability benchmarking via RMSE',
    ],
    keyMetricsSummary:
      'Bi-LSTM delivered the lowest short-term RMSE (0.0347), while Ensemble Blending (DFNN + CatBoost) achieved RMSE 0.1216 (0.13 test) with high multi-year stability across a 962-day forecast horizon; XGBoost recorded RMSE 0.3773.',
    metricCards: [
      { label: 'Bi-LSTM (Short-Term)', value: '0.0347', detail: 'Lowest short-term RMSE' },
      { label: 'Ensemble (DFNN+CatBoost)', value: '0.1216', detail: '0.13 test · 962-day stability' },
      { label: 'XGBoost Baseline', value: '0.3773', detail: 'RMSE on 80/20 split' },
      { label: 'Key Feature Corr', value: 'r = 0.84', detail: 'Specific Humidity vs Temp' },
    ],
    impact:
      'Establishes a clear model-selection playbook pairing Bi-LSTM for immediate operational alerts with DFNN+CatBoost blending for multi-year smart city climate resilience.',
    role: 'Data exploration, time-series modeling, Bi-LSTM evaluation, and result interpretation.',
    stack: ['Python', 'Bi-LSTM', 'XGBoost', 'CatBoost', 'Deep Feedforward NN'],
    image: '/images/smartcity/smartcity-cover.jpg',
    imageLabel: 'Smart City Temperature Time-Series Research Report',
    gallery: [],
    pdfPreview: {
      label: 'Full Research Report: Smart City Climate Temperature Forecasting (47 Pages)',
      url: '/certificates/SMARTCITY_Climate_Forecasting_Report.pdf',
      filename: 'SMARTCITY_Climate_Forecasting_Report.pdf',
    },
    documents: [
      {
        label: 'Full Research Report (PDF)',
        url: '/certificates/SMARTCITY_Climate_Forecasting_Report.pdf',
        filename: 'SMARTCITY_Climate_Forecasting_Report.pdf',
      },
    ],
  },
  {
    id: 'forest-fire-kalimantan',
    number: '05',
    category: 'Data Analytics',
    categoryTags: ['Geospatial ML', 'Gradient Boosting'],
    title:
      'Comparative Gradient Boosting Benchmark for Forest Fire Confidence in Kalimantan',
    organization: 'Geospatial & Machine Learning Research',
    year: '2024',
    tagline:
      'Spatial-temporal feature engineering and CatBoost/LightGBM/XGBoost benchmark for wildfire hotspot monitoring (Jun–Aug 2023).',
    highlightMetrics: [
      'CatBoost 95.60% CV',
      'XGBoost 98.42% Test',
      'Spatial-Temporal FE',
    ],
    background:
      'Reliable classification of wildfire hotspot confidence across Kalimantan is critical for environmental mitigation, resource prioritization, and rapid disaster response.',
    objectives: [
      'Engineer high-signal spatial-temporal composite features capturing regional and monthly fire patterns (Jun–Aug 2023).',
      'Benchmark CatBoost, LightGBM, and XGBoost with and without feature selection.',
      'Select the most generalizable classifier using Test Accuracy, Macro F1-Score, and k-fold Cross-Validation.',
    ],
    methodologySteps: [
      'Exploratory Data Analysis (EDA) on Jun–Aug 2023 Kalimantan wildfire hotspot dataset',
      'Spatial-temporal feature engineering (composite KabKota_Bulan, Kecamatan, Day, Hour)',
      'Systematic benchmarking of CatBoost, LightGBM, and XGBoost with/without Feature Selection',
      'Validation via Test Accuracy, Macro F1-Score, and k-fold Cross-Validation',
    ],
    keyMetricsSummary:
      'With feature selection, CatBoost achieved the most stable generalization (k-fold CV 95.60%, Test Acc 96.33%, F1 96%), alongside LightGBM (Test Acc 97.90%, CV 94.86%) and XGBoost (Test Acc 98.42%, CV 93.92%).',
    metricCards: [
      { label: 'CatBoost (Most Stable)', value: '95.60% CV', detail: 'Test Acc 96.33% · F1 96%' },
      { label: 'LightGBM', value: '97.90%', detail: 'Test Acc · 94.86% k-fold CV' },
      { label: 'XGBoost', value: '98.42%', detail: 'Test Acc · 93.92% k-fold CV' },
      { label: 'Top Predictors', value: 'Spatial-Time', detail: 'Kecamatan, KabKota_Bulan, Day, Hour' },
    ],
    impact:
      'Demonstrates that engineered spatial-temporal interaction features yield >95% reliable hotspot confidence classification for wildfire early-warning pipelines.',
    role: 'Team Leader, EDA, spatial-temporal feature engineering, LightGBM modeling & evaluation.',
    stack: ['Python', 'CatBoost', 'LightGBM', 'XGBoost', 'Scikit-learn'],
    image: '/images/kalimantan/kalimantan-cover.jpg',
    imageLabel: 'Kalimantan Wildfire Gradient Boosting Research Report',
    gallery: [],
    pdfPreview: {
      label: 'Full Research Report: Kalimantan Forest Fire Confidence Benchmark (42 Pages)',
      url: '/certificates/KALIMANTAN_Forest_Fire_Report.pdf',
      filename: 'KALIMANTAN_Forest_Fire_Report.pdf',
    },
    documents: [
      {
        label: 'Full Research Report (PDF)',
        url: '/certificates/KALIMANTAN_Forest_Fire_Report.pdf',
        filename: 'KALIMANTAN_Forest_Fire_Report.pdf',
      },
    ],
  },
  {
    id: 'sentiment-kris-bpjs',
    number: '06',
    category: 'Data Analytics',
    categoryTags: ['NLP & Social Listening', 'Deep Learning'],
    title: 'Public Sentiment Analysis & Social Listening of KRIS BPJS Policy (Bi-LSTM)',
    organization: 'NLP Policy Analytics & Social Listening',
    year: '2024',
    tagline:
      'Deep learning NLP & social listening pipeline classifying public discourse on Indonesia’s KRIS BPJS inpatient class regulation.',
    highlightMetrics: ['Bi-LSTM F1 0.72', '1,101 Tweets', '81.2% Positive'],
    background:
      'Presidential Regulation No. 59/2024 on KRIS BPJS triggered intense public conversation on Twitter/X regarding hospital facility readiness and premium adjustments.',
    objectives: [
      'Scrape and preprocess multi-year Indonesian Twitter discourse on "BPJS KRIS" (Dec 2021 – May 2024).',
      'Benchmark Bi-LSTM vs LSTM vs GRU neural classifiers on Word2Vec dense embeddings.',
      'Translate sentiment proportions and segmented Word Clouds into actionable public perception insights.',
    ],
    methodologySteps: [
      'Scraped 1,101 tweets ("BPJS KRIS", Dec 2021 – May 2024) via Twitter Harvest',
      'Indonesian NLP preprocessing (cleaning, normalization, stopword removal, stemming)',
      'Automated sentiment labeling using TextBlob & NLTK + Word2Vec embeddings (dim 100)',
      'Deep learning benchmark comparing Bi-LSTM vs LSTM vs GRU + sentiment Word Clouds',
    ],
    keyMetricsSummary:
      'Bi-LSTM outperformed baselines with F1-Score 0.72 and Precision 0.71 (vs LSTM/GRU F1 0.69, Precision 0.65). Sentiment split: 81.2% Positive (894), 15.9% Neutral (175), 2.9% Negative (32).',
    metricCards: [
      { label: 'Bi-LSTM Performance', value: '0.72 F1', detail: 'Precision 0.71 (vs 0.69 LSTM/GRU)' },
      { label: 'Positive Sentiment', value: '81.2%', detail: '894 tweets' },
      { label: 'Neutral Sentiment', value: '15.9%', detail: '175 tweets' },
      { label: 'Negative Sentiment', value: '2.9%', detail: '32 tweets (1,101 total)' },
    ],
    impact:
      'Provided an evidence-backed social listening map of public reactions to Presidential Regulation No. 59/2024, pinpointing sentiment themes around hospital readiness and premium fairness.',
    role: 'Team Leader, competition proposal strategist, NLP preprocessing, EDA, and model evaluation.',
    stack: ['Python', 'Bi-LSTM', 'Word2Vec', 'NLTK', 'TextBlob', 'NLP'],
    image: '/images/bpjs-nlp/bpjs-nlp-cover.jpg',
    imageLabel: 'KRIS BPJS Twitter Sentiment Analysis Paper',
    gallery: [],
    pdfPreview: {
      label: 'Full Research Paper: KRIS BPJS Public Sentiment Analysis (5 Pages)',
      url: '/certificates/KRIS_BPJS_Sentiment_Analysis_Report.pdf',
      filename: 'KRIS_BPJS_Sentiment_Analysis_Report.pdf',
    },
    documents: [
      {
        label: 'Full Research Paper (PDF)',
        url: '/certificates/KRIS_BPJS_Sentiment_Analysis_Report.pdf',
        filename: 'KRIS_BPJS_Sentiment_Analysis_Report.pdf',
      },
    ],
  },
  {
    id: 'health-clustering-id',
    number: '07',
    category: 'Data Analytics',
    categoryTags: ['Unsupervised ML', 'Cost Efficiency'],
    title:
      'Indonesian Healthcare Analytics: Cost Efficiency & Patient Recovery Clustering',
    organization: 'Information Systems Data Analytics, ITS',
    year: '2024',
    tagline:
      'PCA and K-Means unsupervised learning evaluating healthcare expenditure efficiency against patient recovery outcomes in Indonesia.',
    highlightMetrics: [
      'Optimal k = 3',
      'PCA + K-Means (R)',
      '3 Cost-Recovery Segments',
    ],
    background:
      'Rising medical costs in Indonesia do not consistently translate into superior recovery outcomes. This study uncovers latent cost-to-recovery efficiency segments.',
    objectives: [
      'Evaluate statistical correlation between healthcare cost levels and patient recovery scores.',
      'Segment healthcare observations into interpretable efficiency profiles via PCA and K-Means clustering.',
      'Surface systemic cost inefficiencies to guide healthcare allocation reviews.',
    ],
    methodologySteps: [
      'Data cleaning, Min-Max scaling & One-Hot Encoding on Indonesian healthcare Kaggle dataset',
      'Dimensionality reduction via Principal Component Analysis (PCA)',
      'Optimal cluster validation via Elbow (WSS) & Silhouette scores (optimal k = 3)',
      'K-Means clustering & segment profiling visualization in R / RStudio',
    ],
    keyMetricsSummary:
      'Uncovered 3 distinct segments: Cluster 1 (Low cost, high recovery; n=63), Cluster 2 (High cost, moderate recovery; n=63), and Cluster 3 (Dominant: Standard cost, low recovery; n=66), showing a very weak negative cost-recovery correlation.',
    metricCards: [
      { label: 'Cluster 1 (Efficient)', value: 'n = 63', detail: 'Low cost, high recovery' },
      { label: 'Cluster 2 (Premium)', value: 'n = 63', detail: 'High cost, moderate recovery' },
      { label: 'Cluster 3 (Dominant)', value: 'n = 66', detail: 'Standard cost, low recovery' },
      { label: 'Optimal Clusters', value: 'k = 3', detail: 'Validated via WSS & Silhouette' },
    ],
    impact:
      'Exposes systemic cost-to-outcome inefficiency inside the largest patient segment, establishing a quantitative foundation for healthcare budget allocation.',
    role: 'Team Leader (workflow planning, statistical coordination, task delegation).',
    stack: ['R', 'RStudio', 'PCA', 'K-Means Clustering', 'Data Visualization'],
    image: '/images/healthcare/healthcare-cover.jpg',
    imageLabel: 'Indonesia Healthcare PCA & K-Means Research Report',
    gallery: [],
    pdfPreview: {
      label: 'Full Research Report: Indonesian Healthcare Cost & Recovery Clustering (20 Pages)',
      url: '/certificates/HEALTHCARE_Cost_Efficiency_Clustering_Report.pdf',
      filename: 'HEALTHCARE_Cost_Efficiency_Clustering_Report.pdf',
    },
    documents: [
      {
        label: 'Full Research Report (PDF)',
        url: '/certificates/HEALTHCARE_Cost_Efficiency_Clustering_Report.pdf',
        filename: 'HEALTHCARE_Cost_Efficiency_Clustering_Report.pdf',
      },
    ],
  },
];

const unifiedProjectOrder: string[] = [
  'optina-inalum',
  'aeris-pelindo',
  'bi-dashboard-blibli',
  'smart-city-climate-forecasting',
  'forest-fire-kalimantan',
  'sentiment-kris-bpjs',
  'health-clustering-id',
  'unilever-market-maker-2026',
  'gerigi-ukm-expo-2025',
  'rawat-kasih-gemastik',
  'noomic-findit-2025',
];

export const projectOrderByTrack: Record<PortfolioTrack, string[]> = {
  all: unifiedProjectOrder,
  data: unifiedProjectOrder,
  marketing: unifiedProjectOrder,
};

export function getSortedCaseStudies(track: PortfolioTrack): CaseStudy[] {
  const order = projectOrderByTrack[track];
  const orderMap = new Map(order.map((id, idx) => [id, idx]));
  return [...caseStudies].sort((a, b) => {
    const idxA = orderMap.get(a.id) ?? 999;
    const idxB = orderMap.get(b.id) ?? 999;
    return idxA - idxB;
  });
}

export function getOrderedCertifications(
  track: PortfolioTrack
): ExecutiveCertification[] {
  if (track === 'data') {
    return [...executiveCertifications].sort((a) =>
      a.id === 'sap-s4hana' ? -1 : 1
    );
  }
  return [...executiveCertifications].sort((a) =>
    a.id === 'unsw-unilever' ? -1 : 1
  );
}
