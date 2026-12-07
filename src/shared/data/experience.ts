export type Role = {
  company: string
  title: string
  domain: string
  period: string
  arrangement: string
  engagement: 'Employment' | 'Contract'
  short: string
  overview: string
  contributions: string[]
  focus: string[]
  outcome?: string
  caseStudy?: string
  /** Optional links: leave unset or blank to hide their icons. */
  githubUrl?: string
  websiteUrl?: string
  note?: string
}

/** Employment history, most recent first, as stated in the CV. */
export const experience: Role[] = [
  {
    "company": "Tixevent.App",
    "title": "Full-Stack & Mobile Application Developer",
    "domain": "Event Ticketing & E-commerce",
    "period": "Sep 2026 – Nov 2026",
    "arrangement": "Remote",
    "engagement": "Employment",
    "short": "Built connected web, mobile and admin experiences for event discovery, ticketing and e-commerce, integrating React and React Native interfaces with ASP.NET Core REST APIs and server-verified Paystack checkout.",
    "overview": "Developed the public website, iOS and Android app, organizer workspaces, merchandise marketplace and standalone admin dashboard for Tixevent.App. The work connected event discovery, ticket purchase, admission, shopping and operational support across web and mobile.",
    "contributions": [
      "Developed iOS and Android applications with React Native, Expo and TypeScript, integrating event discovery, ticket booking, QR ticket display, merchandise shopping and organizer tools with ASP.NET Core REST APIs.",
      "Built the public React and TypeScript website with discovery by state, city and category, plus event, organizer, venue and product pages, search metadata, social previews and legacy URL redirects.",
      "Built guest checkout and free registration with ticket inventory holds, server-verified Paystack payments, duplicate-safe ticket issuance and recovery for interrupted payments. Added email ticket delivery, order-specific recovery links and ticket support tools.",
      "Developed organizer onboarding, event creation, ticket pricing, publishing, sales reporting and team invitations. Built camera-based QR scanning, admission records, and Paystack checkout for Pro and Business plans with server-enforced limits.",
      "Built a merchandise marketplace across web and mobile, covering seller onboarding, listings, shopping bags, checkout, customer reviews, promotions, order management and parcel tracking.",
      "Developed a standalone admin dashboard for role-based staff access, account management, event and merchandise approvals, purchase history and payment investigation."
    ],
    "focus": [
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "ASP.NET Core API integration",
      "Paystack",
      "QR admissions",
      "E-commerce"
    ],
    "outcome": "Delivered connected ticketing, commerce, organizer and staff workflows across web and mobile.",
    "caseStudy": "tixevent"
  },
  {
    company: 'Propitix',
    githubUrl: '',
    title: 'Senior Software Engineer',
    domain: 'Real Estate Banking',
    period: 'May 2026 – Aug 2026',
    arrangement: 'Remote',
    engagement: 'Employment',
    short:
      'Architected and delivered a full-stack real estate banking platform handling over ₦100M in property-related financial activity, spanning React, Node.js and C#/.NET wallet and payment services.',
    overview:
      'Propitix is a real estate banking and wealth platform. I worked across the frontend, backend, payment infrastructure, wallet services, database and transaction systems, connecting them through structured REST APIs.',
    contributions: [
      'Engineered React frontend functionality for property workflows and user operations.',
      'Developed Node.js backend services covering authentication, authorisation, property workflows and transaction processing.',
      'Designed and implemented C#/.NET payment and wallet services: wallet creation, balance management, payment validation and transaction processing.',
      'Managed financial state transitions so every transaction moves through defined, validated states.',
      'Integrated React, Node.js, C#/.NET, PostgreSQL and external payment infrastructure through structured REST APIs.',
    ],
    focus: ['Financial application architecture', 'Wallet infrastructure', 'Payment processing', 'Transaction consistency', 'Authentication and authorisation'],
    outcome: '₦100M+ in property-related financial activity handled by the platform.',
    caseStudy: 'propitix',
  },
  {
    company: 'Darey.io',
    githubUrl: '',
    title: 'Full Stack Developer',
    domain: 'EdTech',
    period: 'Jan 2026 – Jul 2026',
    arrangement: 'Remote',
    engagement: 'Employment',
    short:
      'Built React features and Node.js services for a learning platform serving 20,000+ learners, including JWT authentication and role-based access control, in a four-person engineering team.',
    overview:
      'Darey.io is an educational technology platform serving learners in Nigeria and international markets. I contributed production features across frontend and backend as one of a four-person cross-functional engineering team.',
    contributions: [
      'Developed production React features: responsive, accessible, high-performance learning interfaces.',
      'Developed Node.js backend services and REST APIs supporting core platform operations.',
      'Implemented business logic and platform integrations.',
      'Implemented JWT-based authentication workflows and role-based access control to secure user accounts and administrative resources.',
    ],
    focus: ['React', 'Node.js', 'REST APIs', 'JWT', 'RBAC', 'Frontend performance'],
    outcome: 'Platform serves 20,000+ learners.',
    caseStudy: 'darey-io',
  },
  {
    company: 'Checmate (with Darey.io)',
    githubUrl: '',
    title: 'Mobile Application Developer',
    domain: 'Safety & Meeting Verification',
    period: 'Jan 2026',
    arrangement: 'Remote',
    engagement: 'Employment',
    short:
      'Architected and shipped a React Native safety app for Android and iOS: QR session verification, JWT and OTP authentication, a Paystack-funded wallet, real-time chat and emergency location tracking.',
    overview:
      'Checmate is a React Native safety platform that verifies in-person meetings. It links identity, time-bound sessions, a credit wallet and emergency monitoring in one app.',
    contributions: [
      'Architected and shipped the React Native application for Android and iOS.',
      'Implemented QR-based session verification with time-bound session security.',
      'Developed JWT and OTP authentication.',
      'Built a Node.js wallet system with Paystack integration so users can buy the credits required to create sessions.',
      'Built in-app chat, real-time notifications and session-based data synchronisation.',
      'Implemented emergency tracking with real-time location monitoring when activated.',
    ],
    focus: ['React Native', 'Node.js', 'Paystack', 'QR verification', 'Real-time communication', 'Location tracking'],
    caseStudy: 'checmate',
  },
  {
    company: 'Ajowise',
    githubUrl: '',
    title: 'Software Developer',
    domain: 'Fintech',
    period: 'Jul 2025 – Dec 2025',
    arrangement: 'Remote',
    engagement: 'Employment',
    short:
      'Engineered wallet, funding, transfer and transaction-history modules in React and Java over PostgreSQL, with double-entry ledger validation, rule-based fraud detection and full audit trails for 5,000+ monthly transactions.',
    overview:
      'Ajowise runs financial management systems supporting more than 5,000 transactions a month. My work centred on the wallet and transaction core and the database underneath it.',
    contributions: [
      'Engineered financial management modules using React and Java: digital wallets, account funding, balance queries and transaction history.',
      'Designed and optimised PostgreSQL schemas, applying targeted indexes to speed transaction reads while keeping write performance under concurrent load.',
      'Developed an inter-wallet transfer engine with rule-based fraud detection and double-entry ledger validation.',
      'Maintained transactional consistency and complete financial audit trails.',
      'Built and documented REST APIs for payment and account management; diagnosed them in Postman and validated endpoints against automated test suites before each release.',
    ],
    focus: ['Java', 'PostgreSQL', 'Double-entry ledgers', 'Fraud rules', 'Indexing', 'API testing'],
    outcome: '5,000+ monthly financial transactions.',
    caseStudy: 'ajowise',
  },
  {
    company: 'Brij.ng',
    title: 'Software Developer',
    domain: 'Logistics',
    period: 'Mar 2023 – Jun 2025',
    arrangement: 'Hybrid',
    engagement: 'Employment',
    short:
      'Owned the architecture and delivery of a production logistics platform — an ASP.NET Core backend, React admin and React Native mobile app — serving 25+ B2B clients across Lagos, Abuja, Abeokuta and Warri.',
    overview:
      'Brij.ng is a logistics and third-party logistics business. I took its management platform from conception to production and owned system architecture, technical implementation and product delivery.',
    contributions: [
      'Architected and delivered the production logistics management platform from conception to production.',
      'Engineered the backend in C# and ASP.NET Core with secure REST APIs, authentication, authorisation, business logic and database integrations.',
      'Developed business management modules used by more than 25 B2B clients.',
      'Integrated three core applications: the ASP.NET Core backend, React administrative applications and React Native mobile applications.',
      'Managed AWS deployment and production releases.',
    ],
    focus: ['C#', 'ASP.NET Core', 'React', 'React Native', 'AWS', 'System architecture'],
    outcome: '25+ B2B clients across four cities.',
    caseStudy: 'brij-logistics',
  },
]

/** Contract engagements, kept apart from employment. */
export const contracts: Role[] = [
  {
    company: 'Xstream Videos',
    title: 'Full-Stack Software Developer',
    domain: 'Video Streaming',
    period: 'Sep 2026',
    arrangement: 'Remote',
    engagement: 'Contract',
    short:
      'Full-stack work on a platform with 369,915+ active videos and 2.17B+ page views: upload, adaptive streaming, moderation, creator analytics and a C#/.NET payment service on Flutterwave.',
    overview:
      'A large-scale video publishing and streaming platform. I engineered and maintained full-stack functionality across media workflows and built its payment service.',
    contributions: [
      'Developed secure media upload workflows and video-publishing approval workflows.',
      'Worked on adaptive video streaming and optimised asset delivery to reduce time-to-first-frame.',
      'Implemented creator analytics and content moderation functionality.',
      'Built scalable backend services supporting high-volume content delivery.',
      'Developed a C#/.NET payment service integrating Flutterwave for premium subscriptions and token purchases, with double-entry ledger validation.',
      'Applied OWASP-aligned secure coding practices across financial endpoints and implemented role-based access control.',
    ],
    focus: ['C#/.NET', 'Flutterwave', 'Adaptive streaming', 'Moderation', 'RBAC', 'OWASP Top 10'],
    outcome: '369,915+ active videos, 2.17B+ page views.',
    caseStudy: 'xstream-videos',
  },
  {
    company: 'AnchorNews',
    title: 'Contract Software Developer',
    domain: 'Global News',
    period: 'Jun 2026',
    arrangement: 'Remote',
    engagement: 'Contract',
    short:
      'Engineered an automated RSS aggregation pipeline — ingestion, parsing, categorisation, storage and publishing — with SEO-focused article structure and metadata.',
    overview:
      'A global news platform. I built the backend automation that turns external feeds into categorised, published, search-ready articles, and maintained full-stack platform functionality.',
    contributions: [
      'Built workflows to ingest external news feeds, parse them and process content.',
      'Developed content categorisation and automated publishing workflows.',
      'Developed SEO-focused workflows: article structure, metadata, indexing and internal linking.',
      'Connected RSS ingestion, processing, database storage, categorisation and publishing into automated backend processes.',
    ],
    focus: ['RSS aggregation', 'Backend workflows', 'SEO architecture', 'Publishing automation'],
    caseStudy: 'anchornews',
  },
  {
    company: 'Yetland Group of Schools',
    title: 'Contract Software Developer',
    domain: 'School Management',
    period: 'Sep 2021',
    arrangement: 'Contract',
    engagement: 'Contract',
    short:
      'Architected and deployed a school management platform for 700+ students and 15+ teachers; indexing and query tuning improved dashboard and reporting performance by more than 60%.',
    overview:
      'A full school management platform covering enrolment, academic records, results and administration, run in production through an academic year.',
    contributions: [
      'Architected and deployed the platform with role-based access control.',
      'Built enrolment workflows and REST APIs, academic records management and automated result processing.',
      'Developed real-time administrative dashboards.',
      'Designed and optimised PostgreSQL schemas; indexing and query tuning improved dashboard and reporting performance by more than 60%.',
      'Managed production deployment with Git, Docker and AWS, maintaining security and continuous feature delivery through the academic year.',
    ],
    focus: ['PostgreSQL', 'Query optimisation', 'RBAC', 'Docker', 'AWS'],
    outcome: '700+ students, 15+ teachers, 60%+ faster reporting.',
    caseStudy: 'yetland-school-management',
  },
]
