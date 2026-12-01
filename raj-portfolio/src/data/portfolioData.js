export const PROFILE = {
  name: 'Raj Sharma',
  role: 'Java Backend Developer',
  location: 'India',
  email: 'rajx07dev@gmail.com',
  github: 'https://github.com/RajSharma-java',
  githubWork: 'https://github.com/rajsharmahexawarre',
  linkedin: 'https://www.linkedin.com/in/rajkumar-296531216/',
  resumeUrl: '/assets/Rajkumar-Sharma-Resume.pdf',
};

export const GITHUB_ACCOUNTS = [
  { username: 'RajSharma-java', label: 'Personal', url: 'https://github.com/RajSharma-java' },
  { username: 'rajsharmahexawarre', label: 'Hexawarre', url: 'https://github.com/rajsharmahexawarre' },
];

export const NAV_ITEMS = [
  { id: 'work', label: 'Work', num: '01' },
  { id: 'about', label: 'About', num: '02' },
  { id: 'experience', label: 'Experience', num: '03' },
  { id: 'stack', label: 'Stack', num: '04' },
];

export const HERO_FACTS = [
  { label: 'Experience', value: '2+ years' },
  { label: 'Production work', value: '4+ projects' },
  { label: 'Focus', value: 'Backend systems' },
];

export const TOOLKIT_ITEMS = [
  { label: 'Java', icon: 'code' },
  { label: 'Spring Boot', icon: 'box' },
  { label: 'Spring Security', icon: 'shield' },
  { label: 'MySQL', icon: 'database' },
  { label: 'Docker', icon: 'layers' },
  { label: 'AWS S3', icon: 'cloud' },
  { label: 'Git', icon: 'branch' },
  { label: 'Postman', icon: 'terminal' },
];

export const FLOW_KEYS = [
  { key: 'auth', label: 'Auth' },
  { key: 'match', label: 'Match' },
  { key: 'consult', label: 'Consult' },
];

export const FLOWS = {
  auth: {
    method: 'POST',
    path: '/api/auth/verify-otp',
    steps: [
      { node: 'client', path: 'path-client', text: 'Client submits email/mobile + OTP' },
      { node: 'security', path: 'path-security', text: 'Spring Security validates the OTP challenge' },
      { node: 'service', path: null, text: 'Auth service issues a JWT access token' },
      { node: 'db', path: 'path-db', text: 'MySQL persists the refresh-token record' },
      { node: 'integrations', path: 'path-integrations', text: 'Third-party OTP provider confirms delivery' },
    ],
    response: { status: 'authenticated', token: 'demo.jwt.token', role: 'USER' },
  },
  match: {
    method: 'POST',
    path: '/api/matches',
    steps: [
      { node: 'client', path: 'path-client', text: 'Client sends a like for another profile' },
      { node: 'security', path: 'path-security', text: 'JWT + RBAC check passes' },
      { node: 'service', path: null, text: 'Match service checks for a mutual like' },
      { node: 'db', path: 'path-db', text: 'MySQL writes the match in a transaction' },
      { node: 'integrations', path: 'path-integrations', text: 'FCM push + WebSocket event notify both users' },
    ],
    response: { match: true, notified: true, channel: 'websocket + fcm' },
  },
  consult: {
    method: 'POST',
    path: '/api/consultations/start',
    steps: [
      { node: 'client', path: 'path-client', text: 'User requests a live consultation' },
      { node: 'security', path: 'path-security', text: 'JWT + role check authorizes the session' },
      { node: 'service', path: null, text: 'Wallet service reserves balance at per-minute rate' },
      { node: 'db', path: 'path-db', text: 'MySQL records the session and wallet ledger' },
      { node: 'integrations', path: 'path-integrations', text: 'WebSocket signaling connects chat / voice / video' },
    ],
    response: { session: 'started', billing: 'per-minute', signaling: 'websocket' },
  },
};

export const FILTER_OPTIONS = [
  { id: 'all', label: 'All work', count: 4 },
  { id: 'consumer', label: 'Consumer platforms', count: 2 },
  { id: 'enterprise', label: 'Enterprise systems', count: 2 },
];

export const PROJECT_CARDS = [
  {
    id: 'vynk',
    category: 'consumer',
    variant: 'large',
    delayClass: '',
    coverType: 'vynk',
    coverChip: 'Connection engine',
    coverIndex: '01 / 04',
    coverFlow: ['OTP auth', 'Profiles', 'Match', 'Real-time chat', 'Subscriptions'],
    domain: 'Consumer platform · 2026',
    role: 'Backend built from scratch',
    title: 'Vynk — Dating Application Backend',
    summary:
      'Authentication, matching, chat, subscriptions, and payments — connected into one Spring Boot backend designed for real-time interaction.',
    tags: ['Spring Boot', 'WebSocket/STOMP', 'MySQL', 'Firebase/FCM', 'AWS S3'],
    ctaLabel: 'Read the case study',
  },
  {
    id: 'astrology',
    category: 'consumer',
    variant: 'large',
    delayClass: 'delay-1',
    coverType: 'astrology',
    coverChip: 'Consultation platform',
    coverIndex: '02 / 04',
    coverFlow: ['Onboarding', 'Wallet', 'Live session', 'Kundli services', 'Commerce'],
    domain: 'Consumer platform · 2026',
    role: 'Multi-role backend',
    title: 'Astrology Consultation Platform',
    summary:
      'A multi-role system for astrologer onboarding, per-minute consultations, wallet deductions, live communication, bookings, and astrology services.',
    tags: ['Spring Boot', 'WebSocket', 'Razorpay', 'MySQL', 'RBAC'],
    ctaLabel: 'Read the case study',
  },
  {
    id: 'enterprise',
    category: 'enterprise',
    variant: 'wide',
    delayClass: '',
    wideIcon: 'layers',
    wideIconTone: 'icon-green',
    domain: 'Enterprise systems · 2024–2026',
    role: 'ERP · HRMS · Ziavii',
    title: 'Enterprise Operations Backends',
    summary:
      'REST APIs, database entities, business logic, and workflow automation across ERP, HRMS, and salon-management products — with secure access and optimized MySQL data layers.',
    tags: ['Spring Boot', 'Spring Security', 'JPA/Hibernate', 'MySQL', 'RBAC'],
    ctaLabel: 'Case study',
  },
  {
    id: 'reports',
    category: 'enterprise',
    variant: 'wide',
    delayClass: '',
    wideIcon: 'sparkles',
    wideIconTone: 'icon-violet',
    domain: 'AI-assisted reporting · 2026',
    role: 'Zensacle APS',
    title: 'AI Production Report Summaries',
    summary:
      'An AI-powered summarization feature that turns textile production data into actionable insights, reducing manual reporting effort within a production-planning workflow.',
    tags: ['Java', 'OpenAI', 'Spring Boot', 'MySQL'],
    ctaLabel: 'Case study',
  },
];

export const PROJECT_DETAILS = {
  vynk: {
    kicker: 'Consumer platform · 2026 · Hexawarre',
    title: 'Vynk — Dating Application Backend',
    overview:
      'A complete Spring Boot dating-platform backend built from scratch. The system connects secure onboarding, dynamic profiles, mutual matching, real-time chat, subscriptions, and in-app purchase verification into one coherent service layer.',
    responsibilities: [
      'Email/mobile OTP authentication with third-party API integration for secure login and registration.',
      'Dynamic profile management with AWS S3 for scalable profile-image uploads.',
      'Like/match algorithm with Firebase push notifications that fire when mutual likes occur.',
      'WebSocket-based real-time chat between matched users.',
      'Subscription plan management with scheduler jobs for expiry checks.',
      'Google Play and Apple In-App payment webhooks for purchase verification.',
      'API rate limiting to reduce abuse and keep usage fair.',
    ],
    architecture: [
      'Client',
      'Spring Security + JWT',
      'Auth / Profile / Match services',
      'MySQL',
      'S3 · FCM · WebSocket · Payment webhooks',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'MySQL',
      'JPA/Hibernate',
      'WebSocket/STOMP',
      'AWS S3',
      'Firebase/FCM',
      'Scheduler',
      'Rate limiting',
    ],
    note: 'Private production work. Architecture is a simplified summary of the résumé scope, not a claim about deployment topology.',
  },
  astrology: {
    kicker: 'Consumer platform · 2026 · Hexawarre',
    title: 'Astrology Consultation Platform',
    overview:
      'A multi-role backend for users, astrologers, and admins. It supports astrologer onboarding and verification, wallet-funded consultations over chat/voice/video, per-minute billing, Pooja slot booking, Kundli services, and astrology-related commerce.',
    responsibilities: [
      'Dual onboarding flows: astrologer registration, interview-based verification, profile setup, and per-minute pricing; plus user registration.',
      'Wallet-based consultation system with real-time balance deduction based on per-minute charges.',
      'WebSocket communication for live chat, call signaling, and consultation session management.',
      'Admin-managed Pooja slot creation, user booking requests, and approval workflows.',
      'Kundli generation, Panchang, and Kundli Matching through third-party astrology APIs.',
      'E-commerce product module with Razorpay payment integration.',
      'REST APIs, database schemas, and service layers for multi-role operations.',
    ],
    architecture: [
      'User / Astrologer / Admin',
      'RBAC + JWT',
      'Consultation / Wallet / Booking services',
      'MySQL',
      'WebSocket · Astrology APIs · Razorpay',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'RBAC',
      'MySQL',
      'WebSocket',
      'Razorpay',
      'Third-party astrology APIs',
      'PDF/report generation',
    ],
    note: 'Private production work. Details are summarized from the résumé; no client identifiers or proprietary implementation details are published.',
  },
  enterprise: {
    kicker: 'Enterprise systems · 2024–2026 · Papaya Coders & Hexawarre',
    title: 'Enterprise Operations Backends',
    overview:
      'Backend modules across ERP, HRMS, and Ziavii salon-management products. The work centers on REST APIs, database entities, business logic, workflow automation, secure access, and a MySQL data layer tuned for performance and consistency.',
    responsibilities: [
      'ERP backend modules: REST APIs, database entities, business logic, and workflow automation for enterprise operations.',
      'HRMS and Ziavii RESTful APIs supporting enterprise-level workflows.',
      'MySQL integration and query optimization, improving data performance and consistency by 25%.',
      'Spring Security, JWT authentication, RBAC, and service-layer validations.',
      'Troubleshooting production issues, database constraints, API failures, and deployment-related problems.',
    ],
    architecture: [
      'Enterprise clients',
      'Spring Security + RBAC',
      'ERP / HRMS / Ziavii modules',
      'JPA/Hibernate',
      'MySQL',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring JPA',
      'Spring Security',
      'JWT',
      'RBAC',
      'MySQL',
      'JPA/Hibernate',
      'SQL',
    ],
    note: 'The 25% figure is reported in the résumé for MySQL query design at Papaya Coders. It is not presented as a benchmark measured on this site.',
  },
  reports: {
    kicker: 'AI-assisted reporting · 2026 · Singhora Textile (Zensacle)',
    title: 'AI Production Report Summaries',
    overview:
      'An AI-powered report summarization feature for the APS project on the Zensacle platform. It converts textile production data into actionable insights so teams spend less time assembling manual reports, within a broader production-planning workflow.',
    responsibilities: [
      'Developed the AI-powered report summarization feature for textile production data.',
      'Converted production data into actionable insights to reduce manual reporting effort.',
      'Contributed to production-planning modules for textile manufacturing workflows.',
      'Supported operational efficiency and automation in the APS workflow.',
    ],
    architecture: [
      'APS production data',
      'Spring Boot service',
      'Report summarization',
      'OpenAI integration',
      'Actionable insights',
    ],
    stack: ['Java', 'Spring Boot', 'OpenAI', 'MySQL', 'REST APIs'],
    note: 'Scope is summarized from the résumé. No accuracy, latency, or cost-reduction metrics are claimed because none were provided.',
  },
};

export const EXPERIENCE = [
  {
    company: 'Hexawarre Software Pvt. Ltd.',
    alias: null,
    role: 'Java Developer',
    period: 'May 2026 – Present',
    location: 'Lucknow, U.P.',
    current: true,
    points: [
      'Backend work on 4+ production projects across ERP, dating, and astrology domains using Java, Spring Boot, REST APIs, MySQL, JPA/Hibernate, and Spring Security.',
      'Built a dating platform backend from scratch: auth, profiles, likes/matches, subscriptions, payments, notifications, and real-time chat over WebSocket/STOMP.',
      'Built two astrology backends from scratch: REST APIs, database architecture, third-party astrology integrations, Kundli generation, and PDF/report generation.',
      'Integrated Razorpay, Firebase/FCM, AWS S3, OAuth2, JWT, and RBAC; troubleshot production issues, database constraints, API failures, and deployment problems.',
    ],
  },
  {
    company: 'Singhora Textile Private Limited',
    alias: '(Zensacle)',
    role: 'Java Developer',
    period: 'Mar 2026 – May 2026',
    location: 'Ludhiana, Punjab',
    current: false,
    points: [
      'Worked on the APS project for the Zensacle platform, contributing to production-planning modules for textile manufacturing workflows.',
      'Developed an AI-powered report summarization feature that converts textile production data into actionable insights and reduces manual reporting effort.',
    ],
  },
  {
    company: 'Papaya Coders Private Limited',
    alias: null,
    role: 'Java Developer',
    period: 'Jan 2024 – Feb 2026',
    location: 'Lucknow, Uttar Pradesh',
    current: false,
    points: [
      'Developed and maintained Spring Boot REST APIs for HRMS and Ziavii salon-management applications supporting enterprise workflows.',
      'Integrated and optimized MySQL databases with efficient query design, improving data performance and consistency by 25%.',
      'Implemented Spring Security, JWT authentication, RBAC, and service-layer validations for secure, reliable backend solutions.',
    ],
  },
];

export const STACK_CATEGORIES = [
  {
    title: 'Build',
    icon: 'code',
    iconTone: 'icon-amber',
    core: true,
    delayClass: '',
    description: 'Object-oriented Java services with clear layers and documented APIs.',
    items: [
      'Core Java',
      'OOP',
      'Advanced Java',
      'JDBC',
      'Spring Boot',
      'Spring MVC',
      'Spring JPA',
      'Microservices',
      'REST APIs',
      'Swagger',
    ],
  },
  {
    title: 'Secure',
    icon: 'shield',
    iconTone: 'icon-blue',
    core: false,
    delayClass: 'delay-1',
    description: 'Authentication, authorization, and validation at the boundary.',
    items: [
      'Spring Security',
      'JWT',
      'OAuth2',
      'RBAC',
      'Rate limiting',
      'Service-layer validation',
    ],
  },
  {
    title: 'Store & model',
    icon: 'database',
    iconTone: 'icon-green',
    core: false,
    delayClass: '',
    description: 'Relational schemas, entity relationships, and query performance.',
    items: [
      'MySQL',
      'SQL',
      'JPA/Hibernate',
      'Database design',
      'Normalization',
      'Query optimization',
    ],
  },
  {
    title: 'Integrate & ship',
    icon: 'cloud',
    iconTone: 'icon-violet',
    core: false,
    delayClass: 'delay-1',
    description: 'Payments, notifications, storage, AI, and the tools around the code.',
    items: [
      'Docker',
      'AWS S3',
      'Razorpay',
      'Firebase/FCM',
      'WebSocket/STOMP',
      'OpenAI',
      'Git/GitHub',
      'Postman',
      'IntelliJ IDEA',
      'VS Code',
      'Eclipse',
      'HTML/CSS',
      'Bootstrap',
    ],
  },
];
