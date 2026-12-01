export type ProjectCategory =
  | 'Professional Works'
  | 'Data Analytics'
  | 'Competition & Strategy';

export interface HeroKpi {
  value: string;
  label: string;
  accent: string;
}

export interface ExperienceItem {
  organization: string;
  period: string;
  role: string;
  type: 'professional' | 'organizational';
  highlight?: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  subtitle: string;
  badge: string;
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
}

export const personalInfo = {
  fullName: 'Muhammad Ridho Utomo',
  nickname: 'Mario',
  displayName: 'Muhammad Ridho Utomo (Mario)',
  eyebrow:
    'Final-Year Information Systems Student @ ITS · Data, Product & Marketing Strategy',
  headline: "Hi, I'm Muhammad Ridho Utomo (Mario)",
  subheadline:
    'Bridging data analytics, enterprise information systems, and brand marketing strategy to build measurable digital & business impact.',
  bio: 'Saya merupakan mahasiswa final year Sistem Informasi ITS dengan minat kuat pada bisnis, teknologi, dan marketing, khususnya pengambilan keputusan berbasis data, strategi brand marketing, pengembangan sistem informasi, serta pemecahan masalah visual dan analitis. Berpengalaman dalam analisis data, perancangan solusi digital, serta penyusunan strategi brand marketing berbasis real case, dengan penyampaian gagasan strategis melalui pendekatan visual dan sistematis. Aktif dalam organisasi dan kepemimpinan lintas fungsi, dengan etos kerja yang berlandaskan tanggung jawab, komitmen, dan disiplin.',
  profileImage: '/images/profile-mario.jpg',
  cvUrl: '/cv/CV-Muhammad-Ridho-Utomo.pdf',
  location: 'Surabaya, Indonesia',
  availability: 'Open to Full-Time & Project Collaborations',
  contact: {
    headline: "Let's Connect & Collaborate!",
    subtext:
      'Open to opportunities in Data Analytics, Business Intelligence, Product/System Development, and Brand Marketing Strategy.',
    linkedin: 'https://linkedin.com/in/muhammadru/',
    linkedinLabel: 'linkedin.com/in/muhammadru',
    email: 'muhammadrdh369@gmail.com',
    instagram: 'https://instagram.com/muhammad_ru_',
    instagramHandle: '@muhammad_ru_',
  },
};

export const heroKpis: HeroKpi[] = [
  {
    value: '3.77 / 4.00',
    label: 'GPA, Information Systems ITS',
    accent: 'Academic Excellence',
  },
  {
    value: 'Gold Medalist',
    label: 'GEMASTIK XVIII UX Design 2025',
    accent: 'National Winner',
  },
  {
    value: 'Top 5 Finalist',
    label: 'Unilever Market Maker 2026',
    accent: 'Out of 151 Teams',
  },
  {
    value: '2 Enterprise Internships',
    label: 'PT INALUM & PT Pelindo Petikemas',
    accent: 'BUMN Impact',
  },
];

export const educationInfo = {
  institution: 'Institut Teknologi Sepuluh Nopember (ITS), Surabaya',
  degree: 'Bachelor of Engineering in Information Systems',
  period: '2023 – Present',
  gpa: '3.77 / 4.00',
  focus:
    'Data Analytics, Enterprise Information Systems, Business Intelligence & Digital Strategy',
};

export const achievements: AchievementItem[] = [
  {
    year: '2026',
    title: 'Unilever Market Maker — Top 5 National Finalist',
    subtitle: 'Dove Hairfall Biotin Integrated O2O Campaign (151 Competing Teams)',
    badge: 'Brand Strategy',
  },
  {
    year: '2025',
    title: 'GEMASTIK XVIII — National Gold Medalist in UX Design',
    subtitle: 'Rawat Kasih Caregiver-Assistant Mobile Application (SUS 89)',
    badge: 'Gold Medal',
  },
];

export const professionalExperiences: ExperienceItem[] = [
  {
    organization: 'PT Pelindo Terminal Petikemas Surabaya',
    period: 'Aug 2026 – Oct 2026',
    role: 'Management System Intern',
    type: 'professional',
    highlight: 'Built AERIS ISO document governance platform across 14 departments (1,802 records).',
  },
  {
    organization: 'PT Indonesia Asahan Aluminium / INALUM',
    period: 'Dec 2025 – Feb 2026',
    role: 'Data Analyst Intern',
    type: 'professional',
    highlight: 'Led OPTINA ML-powered Current Efficiency DSS for 340+ electrolysis pots.',
  },
  {
    organization: 'Ganesha Creative',
    period: 'Jun 2022 – Jan 2026',
    role: 'Freelance Creative',
    type: 'professional',
    highlight: 'Delivered visual communication, creative production, and digital brand assets.',
  },
];

export const organizationalExperiences: ExperienceItem[] = [
  {
    organization: 'Himpunan Mahasiswa Sistem Informasi (HMSI) ITS',
    period: 'Feb 2026 – Nov 2026',
    role: 'Vice President',
    type: 'organizational',
  },
  {
    organization: 'Gerigi X UKM Expo ITS 2025',
    period: 'Jun 2025 – Aug 2025',
    role: 'Vice Head of Creative',
    type: 'organizational',
  },
  {
    organization: 'Elite X Pesraf FTEIC',
    period: 'Mar 2025 – Sep 2025',
    role: 'Head of Media Production',
    type: 'organizational',
  },
  {
    organization: 'Ini Lho ITS! 2025',
    period: 'Sep 2024 – Feb 2025',
    role: 'Expert Staff of Regional Event',
    type: 'organizational',
  },
  {
    organization: 'ITS TV',
    period: 'Dec 2023 – Dec 2025',
    role: 'Expert Staff of Technician',
    type: 'organizational',
  },
];

export const skillsData = {
  hardSkills: [
    'Data Analysis',
    'Business Intelligence',
    'Data Visualization',
    'SQL Querying',
    'Data Storytelling',
    'Brand Marketing Strategy',
    'Consumer Insight',
    'Marketing Analytics',
    'Analytical Thinking',
  ],
  softSkills: [
    'Problem Solving',
    'Effective Communication',
    'Leadership',
    'Collaborative',
    'Commitment',
    'Humble to Learn',
  ],
  techStack: [
    { name: 'Python', group: 'Data & ML' },
    { name: 'R', group: 'Data & ML' },
    { name: 'PostgreSQL', group: 'Database' },
    { name: 'Supabase', group: 'Backend & Auth' },
    { name: 'React.js', group: 'Frontend' },
    { name: 'FastAPI', group: 'Backend API' },
    { name: 'Microsoft Power BI', group: 'BI & Analytics' },
    { name: 'Microsoft Excel', group: 'Analytics' },
    { name: 'Figma', group: 'UI/UX Design' },
    { name: 'Adobe Creative Suite', group: 'Creative' },
    { name: 'Vercel', group: 'Deployment' },
    { name: 'Railway', group: 'Cloud Infra' },
  ],
};

export const portfolioCategories: Array<{
  id: 'All' | ProjectCategory;
  label: string;
}> = [
  { id: 'All', label: 'All' },
  { id: 'Professional Works', label: 'Professional Works' },
  { id: 'Data Analytics', label: 'Data Analytics' },
  { id: 'Competition & Strategy', label: 'Competition & Strategy' },
];

export const caseStudies: CaseStudy[] = [
  // ======================== PROFESSIONAL WORKS ========================
  {
    id: 'optina-inalum',
    number: '04',
    category: 'Professional Works',
    title: 'OPTINA: Current Efficiency Prediction & Monitoring DSS — PT INALUM',
    organization: 'PT Indonesia Asahan Aluminium (INALUM)',
    year: '2025 – 2026',
    tagline:
      'Real-time electrolysis pot monitoring, H+1 Current Efficiency ML prediction, and automated rule-based recommendations.',
    highlightMetrics: ['R² = 0.72 (LightGBM)', '340+ Pots Monitored', '~Rp 7.5M/yr Saved'],
    background:
      'PT INALUM operates 340+ electrolysis pots where actual Current Efficiency (CE) is only available on H+1, delaying preventive intervention against pot degradation.',
    objectives: [
      'Predict H+1 Current Efficiency across 340+ electrolysis pots ahead of actual lab/daily confirmation.',
      'Surface real-time pot health visibility and automated rule-based operational recommendations for engineers.',
      'Reduce manual spreadsheet monitoring overhead for potroom operators and supervisors.',
    ],
    methodologySteps: [
      'Business process analysis across smelting & potroom operations',
      'Data engineering (lag, rolling, and rolling slope features on Daily Result & Metal Quantity datasets)',
      'Model benchmarking (LightGBM vs XGBoost vs CatBoost with 80/20 time-based split)',
      'Full-stack React + FastAPI + PostgreSQL deployment on Vercel & Railway',
    ],
    keyMetricsSummary:
      'LightGBM selected as the production model (R² = 0.72, MAE = 6.73, RMSE = 9.51), powering live monitoring and H+1 predictions across 340+ electrolysis pots.',
    metricCards: [
      { label: 'Selected Model', value: 'LightGBM', detail: '80/20 time-based split' },
      { label: 'R² Score', value: '0.72', detail: 'MAE 6.73 · RMSE 9.51' },
      { label: 'Operational Scope', value: '340+ Pots', detail: 'Real-time CE tracking' },
      { label: 'Efficiency Gain', value: '30 min/day', detail: '~Rp 7.5M/yr per operator' },
    ],
    impact:
      'Enables preventive action before pot degradation occurs and saves 30 minutes/day per operator (equivalent to ~Rp 7.5M/year per operator).',
    role: 'Project Leader & Frontend/Dashboard Developer (UI design to React.js implementation).',
    stack: [
      'React.js',
      'Python',
      'FastAPI',
      'LightGBM',
      'PostgreSQL (Railway)',
      'Vercel',
    ],
    image: '/images/project-04-optina.png',
    imageLabel: 'OPTINA Current Efficiency DSS Dashboard Mockup',
    gallery: [
      {
        src: '/images/project-04-optina.png',
        label: 'Primary DSS Dashboard',
        caption: 'Real-time pot monitoring & H+1 Current Efficiency forecasting view.',
      },
      {
        src: '/images/project-04-optina-detail.png',
        label: 'Model Performance & Recommendations',
        caption: 'Optional secondary screenshot: LightGBM metrics & rule-based action triggers.',
      },
    ],
  },
  {
    id: 'aeris-pelindo',
    number: '05',
    category: 'Professional Works',
    title: 'AERIS: Automated Enterprise Records & Information System — PT Pelindo TPS',
    organization: 'PT Pelindo Terminal Petikemas Surabaya',
    year: '2026',
    tagline:
      'End-to-end enterprise document governance web platform replacing manual spreadsheets across 14 departments.',
    highlightMetrics: ['1,802 ISO Documents', '14 Departments', 'RLS & NIPP Auth'],
    background:
      'Commercial & Management System division managed 1,771–1,802 ISO-controlled documents (ISO 9001, 14001, 45001) manually in Excel, resulting in 771 overdue documents (~43%) and no centralized access control or approval tracking.',
    objectives: [
      'Centralize and cleanse 1,802 ISO 9001, 14001, and 45001 controlled records into a single source of truth.',
      'Enforce strict enterprise document confidentiality using NIPP authentication and PostgreSQL Row-Level Security (RLS).',
      'Digitize cross-department document approval workflows and real-time overdue compliance tracking.',
    ],
    methodologySteps: [
      'Business & ISO compliance audit (ISO 9001, 14001, 45001)',
      'Data cleansing & standardization across 1,802 document records',
      'Power BI analytical prototype for stakeholder validation',
      'Full-stack web app with NIPP auth, Row-Level Security (RLS), time-limited confidential access requests & cross-department approval stepper workflow',
      'User Acceptance Testing (UAT) & Production deployment',
    ],
    keyMetricsSummary:
      '1,802 total documents centralized across 14 departments, surfacing 774 Active (Ready) and 771 Overdue documents in real time.',
    metricCards: [
      { label: 'Total Centralized', value: '1,802', detail: 'ISO 9001 / 14001 / 45001' },
      { label: 'Active (Ready)', value: '774', detail: 'Verified & compliant' },
      { label: 'Overdue Tracked', value: '771 (~43%)', detail: 'Real-time alert visibility' },
      { label: 'Org Coverage', value: '14 Depts', detail: 'Role & NIPP-based RLS' },
    ],
    impact:
      'Eliminated fragmented Excel tracking, secured confidential documents via role/NIPP-based RLS, and accelerated ISO audit readiness.',
    role: 'End-to-End Analyst & Developer (requirements, data cleansing, Power BI prototype, React 19 & Supabase implementation, UAT).',
    stack: ['React 19', 'Supabase (PostgreSQL + RLS)', 'Power BI', 'Excel', 'Vercel'],
    image: '/images/project-05-aeris.png',
    imageLabel: 'AERIS ISO Document Governance Platform',
    gallery: [
      {
        src: '/images/project-05-aeris.png',
        label: 'AERIS Compliance Overview',
        caption: 'Centralized ISO records monitoring across 14 departments.',
      },
      {
        src: '/images/project-05-aeris-workflow.png',
        label: 'Approval Stepper & Access Control',
        caption: 'Optional secondary screenshot: NIPP access requests & approval stepper.',
      },
    ],
  },
  {
    id: 'bi-dashboard-blibli',
    number: '06',
    category: 'Professional Works',
    title: 'Business Intelligence Dashboard for IT Performance Monitoring — PT Blibli (Case Study)',
    organization: 'PT Global Digital Niaga Tbk (Blibli) — Case Study',
    year: '2025',
    tagline:
      'Dual-level HQ & Branch interactive Power BI dashboards built on the IT Balanced Scorecard (IT-BSC) framework.',
    highlightMetrics: ['4 IT-BSC Pillars', 'Dual HQ & Branch', 'Star-Schema ETL'],
    background:
      'Designed dual-tier BI reporting for PT Global Digital Niaga Tbk (Blibli): Headquarters dashboard for cross-branch strategic decisions and Branch Office dashboard for daily operational KPI tracking.',
    objectives: [
      'Translate IT strategic alignment into SMART KPIs spanning all 4 IT Balanced Scorecard perspectives.',
      'Architect a clean star-schema data model with dynamic slicers by Branch, Quarter, Year, and Month.',
      'Deliver distinct executive (HQ) and operational (Branch) views to detect performance gaps rapidly.',
    ],
    methodologySteps: [
      'SMART KPI formulation across 4 IT-BSC perspectives (Corporate Contribution, User Orientation, Operational Excellence, Future Orientation)',
      'Realistic mock-up dataset generation using Python & Excel',
      'Power Query ETL pipeline & data cleaning',
      'Star-schema data modeling (dim_time & branch dimensions)',
      'Interactive Power BI Desktop & Online dashboard authoring with dynamic slicers',
    ],
    keyMetricsSummary:
      'Covers 4 IT-BSC strategic pillars across a dual HQ & Branch BI architecture with full dynamic filtering by Branch, Quarter, Year, and Month.',
    metricCards: [
      { label: 'Framework', value: '4 IT-BSC Pillars', detail: 'Corporate, User, Ops, Future' },
      { label: 'Architecture', value: 'Dual-Tier', detail: 'HQ Strategic + Branch Ops' },
      { label: 'Data Model', value: 'Star Schema', detail: 'dim_time & branch dimensions' },
      { label: 'Interactivity', value: '4D Slicers', detail: 'Branch, Quarter, Year, Month' },
    ],
    impact:
      'Identifies cross-branch performance gaps, tracks real-time operational deviations, and equips branch managers & executives with data-driven insights.',
    role: 'Project Lead, Power BI Online/Desktop setup, mock-up data architect, and dashboard designer.',
    stack: ['Microsoft Power BI', 'Power Query (ETL)', 'Python', 'Excel'],
    image: '/images/project-06-blibli.png',
    imageLabel: 'PT Blibli IT-BSC Power BI Dashboard',
    gallery: [
      {
        src: '/images/project-06-blibli.png',
        label: 'Headquarters Executive View',
        caption: 'Cross-branch IT Balanced Scorecard comparison dashboard.',
      },
      {
        src: '/images/project-06-blibli-branch.png',
        label: 'Branch Operational View',
        caption: 'Optional secondary screenshot: Daily operational KPI monitoring view.',
      },
    ],
  },

  // ======================== DATA ANALYTICS ========================
  {
    id: 'health-clustering-id',
    number: '01',
    category: 'Data Analytics',
    title:
      'Analisis Data Kesehatan Indonesia: Clustering Efisiensi Biaya & Pemulihan Pasien (2024)',
    organization: 'Information Systems Data Analytics — ITS',
    year: '2024',
    tagline:
      'Unsupervised learning analysis evaluating healthcare cost efficiency versus patient recovery outcomes in Indonesia.',
    highlightMetrics: ['Optimal k = 3', 'PCA + K-Means', '3 Cost-Recovery Segments'],
    background:
      'Rising healthcare costs in Indonesia do not always correspond with better recovery outcomes. This project uncovers cost-to-recovery efficiency segments.',
    objectives: [
      'Assess whether higher medical expenditure correlates with improved patient recovery rates.',
      'Segment healthcare records into interpretable cost-efficiency profiles using PCA and K-Means clustering.',
      'Surface systemic inefficiencies to inform healthcare resource and cost-allocation evaluation.',
    ],
    methodologySteps: [
      'Data cleaning, Min-Max scaling & One-Hot Encoding on Kaggle healthcare dataset',
      'Dimensionality reduction using Principal Component Analysis (PCA)',
      'Optimal cluster selection via Elbow (WSS) & Silhouette evaluation (optimal k = 3)',
      'K-Means Clustering & segment profiling visualization in R',
    ],
    keyMetricsSummary:
      'Identified 3 distinct segments — Cluster 1 (Low cost, high recovery; n=63), Cluster 2 (High cost, moderate recovery; n=63), Cluster 3 (Dominant: Standard cost, low recovery; n=66) — revealing a very weak negative correlation between cost and recovery.',
    metricCards: [
      { label: 'Cluster 1 (Efficient)', value: 'n = 63', detail: 'Low cost, high recovery' },
      { label: 'Cluster 2 (Premium)', value: 'n = 63', detail: 'High cost, moderate recovery' },
      { label: 'Cluster 3 (Dominant)', value: 'n = 66', detail: 'Standard cost, low recovery' },
      { label: 'Optimal Clusters', value: 'k = 3', detail: 'Validated via WSS & Silhouette' },
    ],
    impact:
      'Highlights systemic inefficiency in the dominant cluster, providing a data-backed foundation for cost allocation evaluation.',
    role: 'Team Leader (workflow planning, analysis coordination, task delegation).',
    stack: ['R', 'PCA', 'K-Means Clustering', 'Data Visualization'],
    image: '/images/project-01-health-clustering.png',
    imageLabel: 'Indonesia Healthcare PCA & K-Means Cluster Analysis',
    gallery: [
      {
        src: '/images/project-01-health-clustering.png',
        label: 'Cluster Segmentation Plot',
        caption: 'PCA projection of the 3 cost-efficiency & recovery clusters.',
      },
    ],
  },
  {
    id: 'smart-city-climate-forecasting',
    number: '02',
    category: 'Data Analytics',
    title: 'Peramalan Temperatur pada Smart City Climate Data (Time Series Forecasting)',
    organization: 'Time Series & Deep Learning Modeling',
    year: '2024 – 2025',
    tagline:
      'Comparative deep learning and ensemble forecasting models for urban climate mitigation.',
    highlightMetrics: ['Bi-LSTM RMSE 0.0347', '962-Day Horizon', 'r = 0.84 Humidity Corr'],
    background:
      'Urban temperature volatility impacts energy, health, and city infrastructure. This project forecasts future temperature trends using historical smart city climate variables.',
    objectives: [
      'Identify key meteorological drivers influencing urban temperature dynamics.',
      'Benchmark deep sequential (Bi-LSTM), gradient boosting (XGBoost), and hybrid ensemble (DFNN + CatBoost) architectures.',
      'Evaluate both short-term accuracy and long-horizon forecasting stability up to 962 days ahead.',
    ],
    methodologySteps: [
      'Correlation analysis (Specific Humidity shows strong 0.84 correlation with temperature)',
      'Normalization & Sliding Window sequence formatting',
      'Model training: Bi-LSTM, XGBoost, and Ensemble Blending (DFNN + CatBoost)',
      '80/20 temporal split evaluation & long-term horizon benchmarking via RMSE',
    ],
    keyMetricsSummary:
      'Bi-LSTM achieved the lowest short-term RMSE (0.0347), while Ensemble Blending (DFNN + CatBoost) achieved RMSE 0.1216 (0.13 on test split) with superior long-term stability forecasting up to 962 days ahead; XGBoost recorded RMSE 0.3773.',
    metricCards: [
      { label: 'Bi-LSTM (Short-Term)', value: '0.0347', detail: 'Lowest short-term RMSE' },
      { label: 'Ensemble (DFNN+CatBoost)', value: '0.1216', detail: '0.13 test · 962-day stability' },
      { label: 'XGBoost Baseline', value: '0.3773', detail: 'RMSE on 80/20 split' },
      { label: 'Top Feature Corr', value: '0.84', detail: 'Specific Humidity vs Temp' },
    ],
    impact:
      'Demonstrates complementary strengths of Bi-LSTM for immediate operational alerts and DFNN+CatBoost blending for multi-year urban climate resilience planning.',
    role: 'Data exploration, time-series modeling, Bi-LSTM evaluation, and result interpretation.',
    stack: ['Python', 'Bi-LSTM', 'XGBoost', 'CatBoost', 'Deep Feedforward NN'],
    image: '/images/project-02-smartcity.png',
    imageLabel: 'Smart City Temperature Time-Series Forecast Curves',
    gallery: [
      {
        src: '/images/project-02-smartcity.png',
        label: 'Forecast Comparison Plot',
        caption: 'Bi-LSTM vs Ensemble Blending vs XGBoost temperature predictions.',
      },
    ],
  },
  {
    id: 'forest-fire-kalimantan',
    number: '03',
    category: 'Data Analytics',
    title:
      'Comparative Analysis of Gradient Boosting Models for Forest Fire Confidence Classification in Kalimantan',
    organization: 'Geospatial & Machine Learning Research',
    year: '2024',
    tagline:
      'Spatial-temporal feature engineering and gradient boosting benchmark for wildfire monitoring (Jun–Aug 2023).',
    highlightMetrics: ['CatBoost 95.60% CV', 'XGBoost 98.42% Test', 'Spatial-Temporal FE'],
    background:
      'Accurate classification of forest fire hotspot confidence in Kalimantan is critical for environmental mitigation and early response.',
    objectives: [
      'Engineer high-signal spatial-temporal features capturing regional and monthly wildfire dynamics in Kalimantan (Jun–Aug 2023).',
      'Systematically benchmark CatBoost, LightGBM, and XGBoost with and without feature selection.',
      'Identify the most generalizable classifier using Accuracy, Macro F1-Score, and k-fold Cross-Validation.',
    ],
    methodologySteps: [
      'Exploratory Data Analysis (EDA) on Jun–Aug 2023 Kalimantan hotspot observations',
      'Spatial-temporal feature engineering (composite KabKota_Bulan, Kecamatan, Day, Hour)',
      'Benchmarking CatBoost, LightGBM, and XGBoost with and without Feature Selection',
      'Evaluation via Test Accuracy, Macro F1-Score, and k-fold Cross-Validation',
    ],
    keyMetricsSummary:
      'With feature selection, CatBoost achieved the most stable generalization (k-fold CV 95.60%, Test Acc 96.33%, F1 96%), alongside LightGBM (Test Acc 97.90%, k-fold 94.86%) and XGBoost (Test Acc 98.42%, k-fold 93.92%). Spatial-temporal features (Kecamatan, KabKota_Bulan, Day, Hour) proved most influential.',
    metricCards: [
      { label: 'CatBoost (Most Stable)', value: '95.60% CV', detail: 'Test Acc 96.33% · F1 96%' },
      { label: 'LightGBM', value: '97.90%', detail: 'Test Acc · 94.86% k-fold CV' },
      { label: 'XGBoost', value: '98.42%', detail: 'Test Acc · 93.92% k-fold CV' },
      { label: 'Top Predictors', value: 'Spatial-Time', detail: 'Kecamatan, KabKota_Bulan, Day, Hour' },
    ],
    impact:
      'Proves that engineered spatial-temporal interaction features drive >95% reliable hotspot confidence classification, strengthening wildfire early-warning pipelines.',
    role: 'Team Leader, EDA, spatial-temporal feature engineering, LightGBM modeling & evaluation.',
    stack: ['Python', 'CatBoost', 'LightGBM', 'XGBoost', 'Scikit-learn'],
    image: '/images/project-03-forestfire.png',
    imageLabel: 'Kalimantan Wildfire Gradient Boosting Benchmark',
    gallery: [
      {
        src: '/images/project-03-forestfire.png',
        label: 'Model Benchmark & Feature Importance',
        caption: 'CatBoost, LightGBM & XGBoost comparison with spatial-temporal predictors.',
      },
    ],
  },

  // ======================== COMPETITION & STRATEGY ========================
  {
    id: 'rawat-kasih-gemastik',
    number: '07',
    category: 'Competition & Strategy',
    title:
      'Rawat Kasih — Caregiver-Assistant Mobile App (Gold Medal UX Design, GEMASTIK XVIII 2025)',
    organization: 'GEMASTIK XVIII — National UX Design Competition',
    year: '2025',
    tagline:
      'Human-centered mobile app streamlining elderly medication management and family transparency in nursing homes (Panti Wreda).',
    highlightMetrics: ['Gold Medal National', 'SUS 76 → 87 → 89', '5 Design Iterations'],
    background:
      'Caregivers (pramurukti) struggle with manual logs, complex medication schedules, and shift handoff miscommunication, while families lack regular updates on their elderly parents.',
    objectives: [
      'Eliminate manual shift-handoff errors and medication tracking friction for Panti Wreda caregivers.',
      'Provide elderly residents’ families with reassuring, structured transparency on daily care and visits.',
      'Validate usability rigorously through iterative testing with real stakeholders until reaching Excellent SUS benchmarks.',
    ],
    methodologySteps: [
      'Empathize: In-depth interviews with caregivers (pramurukti), nursing home managers & families',
      'Define: Synthesized care workflow pain points and shift handoff breakdowns',
      'Ideate: Information architecture and caregiver-first mobile workflows',
      'High-Fidelity Prototyping in Figma across 5 structured Design Thinking iterations',
      'Iterative Usability Testing using System Usability Scale (SUS) & Heuristic Evaluation',
    ],
    keyMetricsSummary:
      'Awarded National Gold Medalist at GEMASTIK XVIII 2025; System Usability Scale (SUS) scores improved consistently across iterations: 76 → 87 → 89 (Excellent / Acceptable).',
    metricCards: [
      { label: 'National Award', value: 'Gold Medal', detail: 'GEMASTIK XVIII UX Design 2025' },
      { label: 'Final SUS Score', value: '89 / 100', detail: 'Excellent / Acceptable grade' },
      { label: 'SUS Progression', value: '76 → 87 → 89', detail: 'Across usability test cycles' },
      { label: 'Design Process', value: '5 Iterations', detail: 'Design Thinking + Heuristics' },
    ],
    highlightsSectionTitle: 'Key Product Features',
    highlightsList: [
      'Persona Oma Opa — unified elderly resident profiles with care preferences and medical context.',
      'Shift Notes (Catatan Shift) — structured caregiver handoff logs preventing cross-shift miscommunication.',
      'Real-time Medication Manager (Kelola Obat) — scheduled dosage checklists and verification tracking.',
      'Physical Condition Photo Gallery — visual health progression archive for caregivers and families.',
      'Automated Health Check Classification — instant indicator summaries from routine vital logs.',
      'Family Visit Log — transparent visit scheduling and family communication trail.',
    ],
    impact:
      'Won the National Gold Medal at GEMASTIK XVIII 2025 and validated an accessible, high-usability digital workflow (SUS 89) tailored for Indonesian elderly care facilities.',
    role: 'UX Researcher, Interaction Designer & Prototype Strategist (end-to-end Design Thinking & SUS validation).',
    stack: ['Figma', 'Design Thinking', 'UX Research', 'System Usability Scale (SUS)'],
    image: '/images/project-07-rawatkasih.png',
    imageLabel: 'Rawat Kasih Mobile App High-Fidelity Prototype',
    gallery: [
      {
        src: '/images/project-07-rawatkasih.png',
        label: 'Caregiver & Medication UI Flows',
        caption: 'High-fidelity Figma prototype for Persona Oma Opa, Kelola Obat & Catatan Shift.',
      },
    ],
  },
  {
    id: 'unilever-market-maker-2026',
    number: '08',
    category: 'Competition & Strategy',
    title:
      'Unilever U-Market Maker 2026 — Dove Hairfall Biotin Campaign (Top 5 National Finalist)',
    organization: 'PT Unilever Indonesia (Grha Unilever Final Pitch)',
    year: '2026',
    tagline:
      'Integrated O2O brand marketing strategy shifting consumer perception from #SalahFokus to #ScalpFokus ("Piece of Me").',
    highlightMetrics: ['Top 5 / 151 Teams', 'ROI ~55% · NPV Rp 4.58B', '10–12M Monthly Reach'],
    background:
      '94% of consumers rely solely on shampoo for hair fall, and 84.5% don’t realize the root cause starts at the scalp. Designed a full-scale campaign for Dove Hairfall Biotin Series out of 151 competing teams.',
    objectives: [
      'Re-educate Indonesian hairfall consumers from strand-only care (#SalahFokus) to scalp-root care (#ScalpFokus).',
      'Build an iconic, shareable O2O experiential activation targeting Postpartum Moms, Hairfall Sufferers, and Hijabi Women.',
      'Deliver a commercially sound budget and financial ROI model defensible at Grha Unilever.',
    ],
    methodologySteps: [
      'Primary consumer survey (n = 111) uncovering the 94% shampoo-only & 84.5% scalp-awareness gap',
      '6P competitive landscape analysis across 5 competing haircare brands',
      'Cohort segmentation (Postpartum Moms, Hairfall Sufferers, Hijabi Women)',
      '2-in-1 O2O experiential campaign design ("Pull, Play, Prove")',
      'Full P&L, ROI, NPV & Payback financial modeling pitched live at Grha Unilever',
    ],
    keyMetricsSummary:
      'Top 5 National Finalist out of 151 teams: Rp 8.27B investment, Rp 12.85B projected return, ~55% ROI, Rp 4.58B NPV (5.7-month payback), 10–12M monthly commuter reach, 3,500+ free trials, and +30% projected brand awareness.',
    metricCards: [
      { label: 'Projected ROI', value: '~55%', detail: 'Rp 8.27B inv → Rp 12.85B return' },
      { label: 'Projected NPV', value: 'Rp 4.58B', detail: '5.7-month payback period' },
      { label: 'Monthly Reach', value: '10–12M', detail: '1,200 TransJakarta units' },
      { label: 'Awareness & Trial', value: '+30% Lift', detail: '3,500+ free product trials' },
    ],
    highlightsSectionTitle: 'Proposed Solutions — 2-in-1 Campaign "Pull, Play, Prove"',
    highlightsList: [
      'Bus Handle Campaign across 1,200 TransJakarta units spanning 8 strategic commuter corridors (10–12M monthly reach).',
      'Tear-off Paper Doll Campaign sparking viral Instagram #ScalpFokus UGC and QR scan-to-redeem product trials (3,500+ trials).',
      'Precision cohort messaging tailored for Postpartum Moms, Hairfall Sufferers, and Hijabi Women.',
    ],
    impact:
      'Selected as Top 5 National Finalist out of 151 teams and presented directly at Grha Unilever with a commercially viable Rp 4.58B NPV growth plan.',
    role: 'Consumer research, competitor analysis, campaign strategist, and pitch deck & final presenter.',
    stack: [
      'Consumer Insight',
      '6P Marketing Framework',
      'Financial ROI Modeling',
      'Campaign Activation',
    ],
    image: '/images/project-08-umm.png',
    imageLabel: 'Dove Hairfall Biotin #ScalpFokus Campaign Visuals',
    gallery: [
      {
        src: '/images/project-08-umm.png',
        label: 'Campaign Key Visual & O2O Activation',
        caption: 'TransJakarta Bus Handle & Tear-off Paper Doll #ScalpFokus campaign.',
      },
    ],
  },
  {
    id: 'sentiment-kris-bpjs',
    number: '09',
    category: 'Competition & Strategy',
    title: 'Sentiment Analysis of KRIS BPJS Policy on Twitter using Bi-LSTM',
    organization: 'NLP Policy Analytics Competition',
    year: '2024',
    tagline:
      'Deep learning NLP pipeline classifying public sentiment toward Indonesia’s standard inpatient class (KRIS) policy.',
    highlightMetrics: ['Bi-LSTM F1 0.72', '1,101 Tweets', '81.2% Positive'],
    background:
      'Presidential Regulation No. 59/2024 on KRIS BPJS sparked widespread public debate on Twitter regarding facility readiness and premiums.',
    objectives: [
      'Collect and clean multi-year Indonesian Twitter discourse around "BPJS KRIS" (Dec 2021 – May 2024).',
      'Benchmark sequential deep learning models (Bi-LSTM vs LSTM vs GRU) on Word2Vec embeddings.',
      'Quantify sentiment distribution and surface key thematic drivers via sentiment-segmented Word Clouds.',
    ],
    methodologySteps: [
      'Scraped 1,101 tweets ("BPJS KRIS", Dec 2021 – May 2024) via Twitter Harvest',
      'Indonesian text preprocessing (cleaning, normalization, stopword removal, stemming)',
      'Automated sentiment labeling using TextBlob & NLTK',
      'Word2Vec dense embedding representation (vector size 100)',
      'Deep learning benchmark comparing Bi-LSTM vs LSTM vs GRU + Word Cloud analysis',
    ],
    keyMetricsSummary:
      'Bi-LSTM outperformed baselines with F1-Score 0.72 and Precision 0.71 (vs LSTM/GRU F1 0.69, Precision 0.65). Sentiment breakdown: 81.2% Positive (894), 15.9% Neutral (175), 2.9% Negative (32).',
    metricCards: [
      { label: 'Bi-LSTM Performance', value: '0.72 F1', detail: 'Precision 0.71 (vs 0.69 LSTM/GRU)' },
      { label: 'Positive Sentiment', value: '81.2%', detail: '894 tweets' },
      { label: 'Neutral Sentiment', value: '15.9%', detail: '175 tweets' },
      { label: 'Negative Sentiment', value: '2.9%', detail: '32 tweets (out of 1,101)' },
    ],
    impact:
      'Delivered an evidence-based public perception map of Presidential Regulation No. 59/2024, highlighting dominant public concerns on hospital readiness and premium fairness.',
    role: 'Team Leader, competition proposal strategist, data preprocessing, EDA, and model evaluation.',
    stack: ['Python', 'Bi-LSTM', 'Word2Vec', 'NLTK', 'TextBlob', 'NLP'],
    image: '/images/project-09-bpjs-nlp.png',
    imageLabel: 'KRIS BPJS Twitter Sentiment & Word Cloud Dashboard',
    gallery: [
      {
        src: '/images/project-09-bpjs-nlp.png',
        label: 'Bi-LSTM Results & Word Clouds',
        caption: 'Sentiment distribution (1,101 tweets) and Bi-LSTM vs LSTM/GRU benchmark.',
      },
    ],
  },
];
