export type Category =
  | 'Fintech & Financial Systems'
  | 'Logistics'
  | 'Education Technology'
  | 'Media & Content'
  | 'Mobile Applications'
  | 'Business & Enterprise'
  | 'Web Applications'
  | 'Application Security'

export type Layer = { name: string; role: string; tech: string }

export type Section = { title: string; body: string[]; points?: string[] }

export type Project = {
  slug: string
  name: string
  industry: string
  categories: Category[]
  role: string
  period: string
  engagement: 'Employment' | 'Contract' | 'Independent'
  /** One sentence for cards and lists. */
  contribution: string
  summary: string
  metrics: { value: string; label: string }[]
  stack: string[]
  depth: 'case-study' | 'archive'
  context: string
  problem: string
  objectives: string[]
  responsibilities: string[]
  teamNote?: string
  architecture: { title: string; layers: Layer[]; note: string }
  sections: Section[]
  confidentiality: string
  links: { label: string; href: string }[]
  related: string[]
  seoDescription: string
}

export const featuredSlugs = [
  'tixevent',
  'xstream-videos',
  'brij-logistics',
  'propitix',
  'ajowise',
  'darey-io',
  'checmate',
  'yetland-school-management',
  'anchornews',
]

const PRIVATE =
  'This is client work in a private codebase. It is described at the level of architecture and responsibility only: no source code, credentials, internal endpoints, customer data or proprietary rules are published.'

export const projects: Project[] = [
  {
    "slug": "tixevent",
    "name": "Tixevent.App",
    "industry": "Event ticketing & e-commerce",
    "categories": [
      "Web Applications",
      "Mobile Applications",
      "Business & Enterprise",
      "Application Security"
    ],
    "role": "Full-Stack & Mobile Application Developer",
    "period": "Sep 2026 – Nov 2026",
    "engagement": "Employment",
    "contribution": "Built connected web, mobile and admin experiences for event discovery, ticketing and e-commerce, integrating React and React Native interfaces with ASP.NET Core REST APIs and server-verified Paystack checkout.",
    "summary": "A connected event ticketing and merchandise platform spanning a public React website, an iOS and Android app, organizer workspaces and a standalone admin dashboard. I developed the web and mobile experiences and integrated ASP.NET Core REST APIs for discovery, checkout, tickets, admissions, shopping and operational support.",
    "metrics": [],
    "stack": [
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "ASP.NET Core REST APIs",
      "Paystack",
      "QR ticketing",
      "Firebase Auth",
      "Expo Router"
    ],
    "depth": "case-study",
    "context": "Tixevent.App brings event discovery, ticket purchases, admission and merchandise into one product. Attendees use the website and mobile app, organizers manage events and sales, event staff scan tickets, and administrators manage accounts, approvals and payment support.",
    "problem": "The platform needed connected journeys from event discovery to verified payment, ticket delivery and admission. Checkout also needed recovery for interrupted payments and duplicate-safe ticket issuance, while organizers, sellers and support staff needed their own operational workspaces.",
    "objectives": [
      "Build consistent event discovery, ticketing and merchandise experiences across web and mobile.",
      "Support guest checkout, free registration, inventory holds and server-verified Paystack payments.",
      "Keep interrupted purchases recoverable through order-specific links and ticket delivery tools.",
      "Provide organizer workflows, camera-based QR admissions, sales reporting and plan limits.",
      "Deliver seller tools and an admin dashboard with role-based staff access."
    ],
    "responsibilities": [
      "Developed iOS and Android applications with React Native, Expo and TypeScript, integrating event discovery, ticket booking, QR ticket display, merchandise shopping and organizer tools with ASP.NET Core REST APIs.",
      "Built the public React and TypeScript website with discovery by state, city and category, plus event, organizer, venue and product pages, search metadata, social previews and legacy URL redirects.",
      "Built guest checkout and free registration with ticket inventory holds, server-verified Paystack payments, duplicate-safe ticket issuance and recovery for interrupted payments. Added email ticket delivery, order-specific recovery links and ticket support tools.",
      "Developed organizer onboarding, event creation, ticket pricing, publishing, sales reporting and team invitations. Built camera-based QR scanning, admission records, and Paystack checkout for Pro and Business plans with server-enforced limits.",
      "Built a merchandise marketplace across web and mobile, covering seller onboarding, listings, shopping bags, checkout, customer reviews, promotions, order management and parcel tracking.",
      "Developed a standalone admin dashboard for role-based staff access, account management, event and merchandise approvals, purchase history and payment investigation."
    ],
    "architecture": {
      "title": "Web, mobile and operations connected through REST APIs",
      "layers": [
        {
          "name": "Public website",
          "role": "Discovery, checkout, merchandise and organizer workspaces",
          "tech": "React · TypeScript"
        },
        {
          "name": "Mobile application",
          "role": "iOS and Android discovery, QR tickets, shopping and organizer tools",
          "tech": "React Native · Expo"
        },
        {
          "name": "Application APIs",
          "role": "REST integration, ticketing workflows, access control and plan limits",
          "tech": "ASP.NET Core"
        },
        {
          "name": "Payment provider",
          "role": "Server-verified purchases and Pro / Business plan checkout",
          "tech": "Paystack"
        }
      ],
      "note": "The web and mobile clients integrate with ASP.NET Core REST APIs. Paystack payments are verified on the server; ticket issuance and recovery workflows connect payment state to the tickets delivered to customers. The admin dashboard provides staff access to accounts, approvals, purchase history and payment investigation."
    },
    "sections": [
      {
        "title": "Web discovery and search visibility",
        "body": [
          "I built the public React and TypeScript website with event discovery by state, city and category. Event, organizer, venue and product pages give visitors a route from browsing to the relevant event or merchandise.",
          "The web work also included search metadata, social sharing previews and redirects for legacy URLs."
        ]
      },
      {
        "title": "Mobile application",
        "body": [
          "I developed the iOS and Android application with React Native, Expo and TypeScript, building reusable UI components and integrating them with ASP.NET Core REST APIs.",
          "The app covers event discovery, ticket booking, QR ticket display, merchandise shopping and organizer tools, keeping these workflows available on mobile alongside the public website."
        ]
      },
      {
        "title": "Checkout, payments and ticket recovery",
        "body": [
          "Guest checkout and free registration use ticket inventory holds and server-verified Paystack payments. Ticket issuance is duplicate-safe, and interrupted payments have recovery flows.",
          "Email ticket delivery and order-specific recovery links help customers recover their purchases. Support tools allow staff to track and resend tickets when help is needed."
        ]
      },
      {
        "title": "Organizer workspaces and admissions",
        "body": [
          "Organizer workspaces cover onboarding, event creation, ticket pricing, publishing, sales reporting and team invitations.",
          "For event staff, I built camera-based QR scanning and admission records. Pro and Business plans use one-time Paystack checkout with plan limits enforced on the server."
        ]
      },
      {
        "title": "Merchandise marketplace",
        "body": [
          "The merchandise marketplace spans web and mobile, with seller onboarding, product listings, shopping bags, checkout, customer reviews and promotions.",
          "Order management and parcel tracking connect the shopping experience to the work required after a purchase."
        ]
      },
      {
        "title": "Administration and support",
        "body": [
          "I developed a standalone admin dashboard with role-based staff access and user account management.",
          "Staff workflows include event and merchandise approvals, customer purchase history and payment investigation, giving the operations team tools to manage the platform and support customers."
        ]
      },
      {
        "title": "Mobile authentication",
        "body": [
          "The mobile client uses protected navigation, Firebase identity and backend token exchange. Pending verification and signed-out users stay outside the authenticated app routes, including through deep links.",
          "The mobile authentication boundary is separate from the public website, which supports guest checkout and free registration."
        ]
      }
    ],
    "confidentiality": "",
    "links": [
      {
        "label": "Mobile app repository",
        "href": "https://github.com/CTTech-troy/Tixevent-APP"
      },
      {
        "label": "Backend repository",
        "href": "https://github.com/CTTech-troy/backend-ticket-app"
      },
      {
        "label": "Live website",
        "href": "https://tixevent.app/"
      }
    ],
    "related": [
      "checmate",
      "propitix",
      "brij-logistics"
    ],
    "seoDescription": "Tixevent.App case study: React web and React Native mobile development, ASP.NET Core REST API integration, Paystack checkout, QR admissions, merchandise and administration."
  },
  {
    slug: 'xstream-videos',
    name: 'Xstream Videos',
    industry: 'Media & video streaming',
    categories: ['Media & Content', 'Fintech & Financial Systems', 'Application Security', 'Web Applications'],
    role: 'Full-Stack Software Developer (contract)',
    period: 'Sep 2026',
    engagement: 'Contract',
    contribution:
      'Upload, adaptive streaming, moderation and creator analytics for a 369,915-video library, plus a C#/.NET payment service on Flutterwave with double-entry ledger validation.',
    summary:
      'A large-scale video publishing and streaming platform. I engineered and maintained full-stack functionality across the media lifecycle — upload, approval, moderation, delivery and analytics — and built the C#/.NET payment service that sells premium subscriptions and tokens.',
    metrics: [
      { value: '369,915+', label: 'active videos' },
      { value: '2.17B+', label: 'page views' },
    ],
    stack: ['React', 'C#/.NET', 'Flutterwave', 'Adaptive streaming', 'RBAC', 'OWASP Top 10'],
    depth: 'case-study',
    context:
      'At hundreds of thousands of videos and billions of page views, every part of a media platform is a scale problem. Uploads arrive continuously from creators, each video has to be reviewed before it is public, and viewers expect playback to start immediately on any connection. On top of that, the platform sells premium subscriptions and tokens, which brings real money into a system that was built around content.',
    problem:
      'The platform needed media workflows that stay secure and moderated at very high volume, playback that starts quickly, insight for creators into how their content performs, and a payment path for subscriptions and token purchases that is as trustworthy as any fintech product — on endpoints that are attractive targets.',
    objectives: [
      'Accept creator uploads securely and route them through an approval workflow before publication.',
      'Deliver video adaptively and reduce time-to-first-frame for viewers.',
      'Give moderators the tools to review content, and creators the analytics to understand it.',
      'Take subscription and token payments through Flutterwave with every transaction validated against a double-entry ledger.',
      'Harden financial endpoints and restrict privileged actions by role.',
    ],
    responsibilities: [
      'Engineered and maintained full-stack platform functionality.',
      'Developed secure media upload workflows and video-publishing approval workflows.',
      'Worked on adaptive video streaming and optimised asset delivery to reduce time-to-first-frame.',
      'Implemented creator analytics and content moderation functionality.',
      'Built scalable backend services supporting high-volume content delivery.',
      'Developed the C#/.NET payment service, integrating Flutterwave for premium subscriptions and token purchases.',
      'Implemented double-entry ledger validation and role-based access control, and applied OWASP-aligned secure coding across financial endpoints.',
    ],
    architecture: {
      title: 'Content and payments, as two paths through one platform',
      layers: [
        { name: 'Web client', role: 'Viewing, uploads, creator analytics, moderation tools', tech: 'React' },
        { name: 'Platform services', role: 'Upload, approval workflow, moderation, analytics, RBAC', tech: 'Backend services' },
        { name: 'Media delivery', role: 'Adaptive streams, optimised assets, time-to-first-frame', tech: 'Streaming & asset delivery' },
        { name: 'Payment service', role: 'Subscriptions, tokens, ledger validation', tech: 'C#/.NET' },
        { name: 'Payment provider', role: 'Card and bank payments', tech: 'Flutterwave' },
      ],
      note: 'Content flows from creator upload through approval and moderation to adaptive delivery. Money flows from the web client into a dedicated .NET payment service, which talks to Flutterwave and records every purchase as balanced ledger entries before access is granted.',
    },
    sections: [
      {
        title: 'Media upload and publishing',
        body: [
          'Uploads are the platform’s widest entry point, so the upload workflow is built defensively: only authenticated creators can upload, and an uploaded video is not public until it has passed the publishing approval workflow. This separates “a file exists” from “a video is live”, which is the line moderation needs.',
          'The approval workflow gives each video an explicit state, so moderators, creators and the delivery layer all agree on whether it can be shown.',
        ],
      },
      {
        title: 'Adaptive streaming and asset delivery',
        body: [
          'Viewers arrive on everything from fast fibre to congested mobile data. Adaptive streaming serves the video at a quality the connection can sustain and adjusts as conditions change, instead of stalling on a single fixed file.',
          'The first seconds matter most: a viewer who waits for a black frame leaves. I optimised asset delivery specifically to reduce time-to-first-frame — the moment playback visibly starts — because that is the metric viewers feel.',
        ],
      },
      {
        title: 'Moderation and creator analytics',
        body: [
          'With a library of 369,915+ active videos, moderation has to be part of the publishing pipeline rather than a manual afterthought. I implemented content moderation functionality alongside the approval workflow, and protected moderation actions with role-based access control so only authorised staff can approve or remove content.',
          'Creator analytics give uploaders visibility into how their content performs, which keeps the supply side of the platform engaged.',
        ],
      },
      {
        title: 'Payment service',
        body: [
          'Subscriptions and token purchases run through a dedicated C#/.NET payment service integrated with Flutterwave. Keeping payments in their own service isolates financial logic from content logic: it can be reviewed, secured and changed on its own terms.',
          'Every purchase is validated against a double-entry ledger. Each transaction is written as matching debit and credit entries, so the books must balance before a subscription or a token balance changes — an inconsistent state fails validation instead of silently granting access.',
        ],
      },
      {
        title: 'Security',
        body: [
          'Financial endpoints on a high-traffic consumer platform are a natural target. I applied OWASP Top 10-aligned secure coding practices across them, and used role-based access control to restrict privileged operations across the platform.',
        ],
      },
      {
        title: 'Business impact',
        body: [
          'The platform hosts more than 369,915 active videos and has generated more than 2.17 billion page views. My work supported the content pipeline that feeds that library, the delivery path viewers experience, and the payment service that turns viewers into subscribers.',
        ],
      },
    ],
    confidentiality: '',
    links: [
      { label: 'Backend repository', href: 'https://github.com/CTTech-troy/PornsiteBackend' },
      { label: 'Live website', href: 'https://www.xstreamvideos.site/' },
    ],
    related: ['propitix', 'anchornews', 'ajowise'],
    seoDescription:
      'Case study: full-stack and C#/.NET payment engineering for a video platform with 369,915+ active videos and 2.17B+ page views — adaptive streaming, moderation, Flutterwave payments and ledger validation.',
  },
  {
    slug: 'brij-logistics',
    name: 'Brij.ng Logistics Platform',
    industry: 'Logistics & 3PL',
    categories: ['Logistics', 'Business & Enterprise', 'Mobile Applications', 'Web Applications'],
    role: 'Software Developer — architecture owner',
    period: 'Mar 2023 – Jun 2025',
    engagement: 'Employment',
    contribution:
      'Took a three-application logistics platform from conception to production: an ASP.NET Core backend shared by a React admin and a React Native mobile app, deployed on AWS for 25+ B2B clients.',
    summary:
      'Brij.ng runs logistics for business clients across four Nigerian cities. I architected and delivered its production management platform from conception to production, owning the system architecture, the technical implementation and product delivery.',
    metrics: [
      { value: '25+', label: 'B2B clients' },
      { value: '4', label: 'cities: Lagos, Abuja, Abeokuta, Warri' },
      { value: '3', label: 'integrated applications' },
    ],
    stack: ['C#', 'ASP.NET Core', 'React', 'React Native', 'REST APIs', 'AWS'],
    depth: 'case-study',
    context:
      'A logistics business serving companies rather than individuals works through several kinds of user at once: staff managing clients and operations from a desk, people in the field working from a phone, and business clients whose deliveries depend on both. Brij.ng operates across Lagos, Abuja, Abeokuta and Warri, so the same operations have to stay consistent across cities.',
    problem:
      'Brij needed one system of record for its business operations, used by different people on different devices, secure enough for B2B client data and dependable enough to run daily operations in production.',
    objectives: [
      'Design an architecture where one backend serves every application, so operations data has a single source of truth.',
      'Give staff an administrative application and field users a mobile application, both working from the same APIs.',
      'Secure every API with authentication and role-based authorisation.',
      'Deploy and release the platform reliably on AWS.',
    ],
    responsibilities: [
      'Owned system architecture, technical implementation and product delivery from conception to production.',
      'Engineered the backend in C# and ASP.NET Core.',
      'Implemented secure REST APIs, authentication and authorisation.',
      'Implemented business logic, database integrations and the business management modules.',
      'Integrated the backend with React administrative applications and React Native mobile applications.',
      'Managed AWS deployment and production releases.',
    ],
    architecture: {
      title: 'Three applications, one backend',
      layers: [
        { name: 'Admin application', role: 'Staff manage clients, operations and business modules', tech: 'React' },
        { name: 'Mobile application', role: 'Field users work from Android and iOS', tech: 'React Native' },
        { name: 'Platform API', role: 'Auth, authorisation, business logic, modules', tech: 'C# · ASP.NET Core' },
        { name: 'Database', role: 'Single system of record for operations', tech: 'Relational database' },
        { name: 'Hosting', role: 'Deployment and production releases', tech: 'AWS' },
      ],
      note: 'Both clients are thin: they authenticate, call the same REST APIs and render what comes back. Business rules live once, in the ASP.NET Core backend, so a rule changed there applies on the desk and in the field at the same moment.',
    },
    sections: [
      {
        title: 'Why one backend for three applications',
        body: [
          'The core design decision was to put every business rule in a single ASP.NET Core service and keep the React admin and React Native mobile apps as clients of it. If the mobile app and the dashboard each encoded their own rules, the two would drift, and operations staff would see a different picture from people in the field.',
          'With one backend, a change to how a business process works ships once and reaches both clients. It also means there is a single place to enforce security.',
        ],
      },
      {
        title: 'Backend implementation',
        body: [
          'I engineered the backend in C# with ASP.NET Core, exposing secure REST APIs to both clients. It holds the platform’s business logic and its database integrations, and it implements the business management modules that Brij’s 25+ B2B clients depend on.',
          'ASP.NET Core’s strongly typed models and dependency injection suit a system that has to grow module by module without breaking what already runs in production.',
        ],
      },
      {
        title: 'Authentication and authorisation',
        body: [
          'Three applications means several kinds of user with different rights. Every request is authenticated, and authorisation is enforced on the server for each operation, so what a user can see or change is decided by the backend — never by which app they happen to be using.',
        ],
      },
      {
        title: 'Admin and mobile clients',
        body: [
          'The React administrative application is where staff run the business. The React Native application puts the same platform in the hands of people working away from a desk, on Android and iOS. I integrated both against the backend’s APIs so they share data models and behaviour.',
          'Brij’s public marketing website — a React and Vite site with service pages, a contact form and a pickup scheduling widget — is a separate, public codebase I also designed and built.',
        ],
      },
      {
        title: 'Deployment and releases',
        body: [
          'I managed the platform’s deployment on AWS and its production releases. With three applications depending on one API, the backend contract is the thing every release has to protect: a change that breaks it breaks the desk and the field at once.',
        ],
      },
      {
        title: 'Business impact',
        body: [
          'The platform runs in production for more than 25 B2B clients across Lagos, Abuja, Abeokuta and Warri. I carried it from conception to production and through more than two years of operation.',
        ],
      },
    ],
    confidentiality:
      'The operations platform is private client software, described here at the architecture level only. The public marketing site is linked below.',
    links: [
      { label: 'Public marketing site repository', href: 'https://github.com/CTTech-troy/brij.ng' },
      { label: 'Live website', href: 'https://brij.ng/' },
    ],
    related: ['asap-logistics', 'propitix', 'checmate'],
    seoDescription:
      'Case study: architecting a three-application logistics platform — ASP.NET Core backend, React admin, React Native mobile — on AWS for 25+ B2B clients across four Nigerian cities.',
  },
  {
    slug: 'propitix',
    name: 'Propitix',
    industry: 'Real estate banking',
    categories: ['Fintech & Financial Systems', 'Business & Enterprise', 'Web Applications'],
    role: 'Senior Software Engineer',
    period: 'May 2026 – Aug 2026',
    engagement: 'Employment',
    contribution:
      'Architected a full-stack real estate banking platform — React, Node.js and C#/.NET wallet and payment services over PostgreSQL — handling ₦100M+ in property-related financial activity.',
    summary:
      'Propitix is a real estate banking and wealth platform. I architected and delivered its full-stack platform, working across the frontend, backend, payment infrastructure, wallet services, database and transaction systems.',
    metrics: [{ value: '₦100M+', label: 'property-related financial activity' }],
    stack: ['React', 'Node.js', 'C#/.NET', 'PostgreSQL', 'REST APIs', 'Payment infrastructure'],
    depth: 'case-study',
    context:
      'Property is the largest purchase most people make, and a real estate banking platform moves that money through wallets, payments and multi-step property workflows. Users need to see accurate balances, and the business needs to know that every naira that moved is accounted for.',
    problem:
      'Propitix needed a platform where property workflows and user operations sit on top of financial infrastructure that cannot be wrong: wallets that hold accurate balances, payments that are validated before they settle, and transactions that always end in a known state.',
    objectives: [
      'Separate product workflows from financial operations so each can be secured and reasoned about on its own.',
      'Provide wallet creation and balance management that stays consistent under real use.',
      'Validate payments and manage financial state transitions explicitly.',
      'Connect frontend, backend, financial services, database and payment providers through structured REST APIs.',
    ],
    responsibilities: [
      'Engineered React frontend functionality.',
      'Developed Node.js backend services, including authentication and authorisation, property workflows, user operations and transaction processing.',
      'Designed and implemented the C#/.NET payment and wallet services: wallet creation, balance management, payment validation and transaction processing.',
      'Managed financial state transitions.',
      'Integrated React, Node.js, C#/.NET, PostgreSQL and external payment infrastructure through structured REST APIs.',
    ],
    architecture: {
      title: 'Product services in front, financial services behind',
      layers: [
        { name: 'Web client', role: 'Property workflows, wallets, user operations', tech: 'React' },
        { name: 'Application API', role: 'Auth, authorisation, property workflows, orchestration', tech: 'Node.js' },
        { name: 'Wallet & payment services', role: 'Wallets, balances, validation, state transitions', tech: 'C#/.NET' },
        { name: 'Database', role: 'Accounts, wallets, transaction records', tech: 'PostgreSQL' },
        { name: 'Payment infrastructure', role: 'External payment processing', tech: 'Payment provider' },
      ],
      note: 'The React client only talks to the Node.js API. The API owns identity and product workflows, and delegates anything that moves money to the .NET financial services, which alone change balances and talk to the payment provider.',
    },
    sections: [
      {
        title: 'How the services divide the work',
        body: [
          'The frontend is responsible for presenting property workflows and wallet information clearly and collecting user intent. It never decides whether money moves.',
          'The Node.js backend owns authentication and authorisation, property workflows and user operations. When a workflow needs a financial action — funding a wallet, paying toward a property — it calls the financial services over a structured REST API rather than changing balances itself.',
          'The C#/.NET services own wallets and payments: creating wallets, managing balances, validating payments and processing transactions. Concentrating that logic in one service means there is exactly one code path that can change a balance, which is the property a financial system most needs.',
        ],
      },
      {
        title: 'Wallets and financial state',
        body: [
          'A payment is not a single event; it moves through states such as initiated, validated, processing and settled or failed. I managed these financial state transitions explicitly, so a transaction can only move along allowed paths and always ends in a known state. That prevents the worst outcomes in financial software: a balance credited for a payment that failed, or a payment taken with no record of it.',
          'Payment validation happens before balances change, and balance management is handled by the wallet service, which keeps the PostgreSQL record of each wallet consistent with the transactions applied to it.',
        ],
      },
      {
        title: 'API design and security',
        body: [
          'Each boundary — client to API, API to financial services, financial services to the payment provider — is a structured REST contract. Requests are authenticated and authorised at the Node.js layer, and financial operations are only reachable through the backend, never directly from the browser.',
        ],
      },
      {
        title: 'Business impact',
        body: [
          'The platform has handled more than ₦100 million in property-related financial activity. My role spanned the full stack, from the React interface to the .NET services that hold users’ money.',
        ],
      },
    ],
    confidentiality: PRIVATE,
    links: [{ label: 'Live website', href: 'https://propitix.com/' }],
    related: ['ajowise', 'xstream-videos', 'brij-logistics'],
    seoDescription:
      'Case study: architecting a real estate banking platform with React, Node.js and C#/.NET wallet and payment services over PostgreSQL, handling ₦100M+ in property-related financial activity.',
  },
  {
    slug: 'ajowise',
    name: 'Ajowise',
    industry: 'Fintech',
    categories: ['Fintech & Financial Systems', 'Web Applications'],
    role: 'Software Developer',
    period: 'Jul 2025 – Dec 2025',
    engagement: 'Employment',
    contribution:
      'Built the wallet core — funding, balances, history and an inter-wallet transfer engine with fraud rules and double-entry validation — in React, Java and PostgreSQL for 5,000+ monthly transactions.',
    summary:
      'Ajowise runs financial management systems supporting more than 5,000 transactions a month. I engineered the wallet and transaction modules in React and Java, designed and tuned the PostgreSQL schema beneath them, and built and documented the REST APIs for payments and account management.',
    metrics: [{ value: '5,000+', label: 'financial transactions a month' }],
    stack: ['React', 'Java', 'PostgreSQL', 'REST APIs', 'Double-entry ledger', 'Postman'],
    depth: 'case-study',
    context:
      'In a wallet product, users judge the whole company by whether their balance is right. Every funding, transfer and withdrawal must be recorded, traceable and impossible to apply twice, while the history screen users check most often has to load quickly.',
    problem:
      'Ajowise needed wallet operations that are correct under concurrent use, transfers protected against fraud, a full audit trail, and transaction reads that stay fast without slowing down the writes that record money moving.',
    objectives: [
      'Implement wallets, account funding, balance queries and transaction history.',
      'Build an inter-wallet transfer engine that validates every transfer against a double-entry ledger.',
      'Screen transfers with rule-based fraud detection.',
      'Keep transaction reads fast under concurrent write load.',
      'Ship documented, tested REST APIs for payment and account management.',
    ],
    responsibilities: [
      'Engineered financial management modules using React and Java.',
      'Implemented digital wallets, account funding, balance queries and transaction history.',
      'Designed and optimised PostgreSQL schemas with targeted indexing.',
      'Developed the inter-wallet transfer engine with rule-based fraud detection and double-entry ledger validation.',
      'Maintained transactional consistency and complete financial audit trails.',
      'Built and documented REST APIs; diagnosed them in Postman and validated them against automated test suites before release.',
    ],
    architecture: {
      title: 'A ledger at the centre',
      layers: [
        { name: 'Web client', role: 'Wallets, funding, transfers, history', tech: 'React' },
        { name: 'Financial services', role: 'Funding, transfers, fraud rules, ledger validation', tech: 'Java' },
        { name: 'Payments API', role: 'Documented payment and account endpoints', tech: 'REST' },
        { name: 'Ledger & accounts', role: 'Balanced entries, audit trail, indexed history', tech: 'PostgreSQL' },
      ],
      note: 'Every movement of money becomes balanced ledger entries inside one database transaction. Balances and history are derived from — and checked against — that ledger, which is also the audit trail.',
    },
    sections: [
      {
        title: 'Wallet operations',
        body: [
          'I implemented the core wallet operations users rely on: funding an account, querying a balance and reading transaction history. Each is backed by the same ledger, so what a user sees in their history always explains their balance.',
        ],
      },
      {
        title: 'Inter-wallet transfers and double-entry validation',
        body: [
          'A transfer between wallets is the operation most likely to go wrong: two balances change, and they must change together or not at all. The transfer engine records each transfer as a debit from one account and an equal credit to another, and validates that the entries balance before committing. A transfer that would unbalance the ledger fails rather than half-applying.',
          'Before a transfer is executed, rule-based fraud detection screens it, so suspicious movements are stopped before money leaves an account rather than investigated afterwards.',
        ],
      },
      {
        title: 'Audit trails and consistency',
        body: [
          'Financial software has to answer “what happened to this money, and when?” long after the fact. I maintained complete financial audit trails alongside transactional consistency, so every balance can be reconstructed from its history.',
        ],
      },
      {
        title: 'Database performance',
        body: [
          'Transaction history is read far more often than it is written, but writes are the money itself. I designed and optimised the PostgreSQL schemas and applied targeted indexes matched to the balance and history read patterns rather than indexing broadly. Each index speeds a read but adds cost to every insert, so I chose them to make reads fast while keeping write performance steady under concurrent workloads.',
        ],
      },
      {
        title: 'APIs and testing',
        body: [
          'I built and documented the REST APIs for payment and account-management operations, used Postman for API diagnostics, and validated endpoints against automated test suites before each release cycle — so a regression in a money-moving endpoint is caught before users see it.',
        ],
      },
      {
        title: 'Business impact',
        body: ['The systems support more than 5,000 financial transactions every month.'],
      },
    ],
    confidentiality: PRIVATE,
    links: [{ label: 'Live website', href: 'https://www.ajowise.com/' }],
    related: ['propitix', 'xstream-videos', 'checmate'],
    seoDescription:
      'Case study: wallet, transfer and ledger engineering in React, Java and PostgreSQL — double-entry validation, fraud rules, indexing and audit trails for 5,000+ monthly transactions.',
  },
  {
    slug: 'darey-io',
    name: 'Darey.io',
    industry: 'EdTech',
    categories: ['Education Technology', 'Web Applications', 'Application Security'],
    role: 'Full Stack Developer',
    period: 'Jan 2026 – Jul 2026',
    engagement: 'Employment',
    contribution:
      'Production React features and Node.js services for a learning platform with 20,000+ learners, including JWT authentication and role-based access control, as part of a four-person team.',
    summary:
      'Darey.io is an educational technology platform serving more than 20,000 learners in Nigeria and international markets. As one of a four-person cross-functional engineering team, I built production features across the React frontend and Node.js backend, including the platform’s authentication and access control.',
    metrics: [
      { value: '20,000+', label: 'learners on the platform' },
      { value: '4', label: 'engineers on the team' },
    ],
    stack: ['React', 'Node.js', 'REST APIs', 'JWT', 'RBAC'],
    depth: 'case-study',
    teamNote:
      'Darey.io was built by a four-person cross-functional engineering team. The work below is my contribution to it, not the platform as a whole.',
    context:
      'A learning platform at this scale serves learners on a wide range of devices and connections, alongside staff who manage content and learners. Both groups use the same product with very different rights.',
    problem:
      'The platform needed learning interfaces that are fast and accessible for every learner, backend services that support its core operations, and an access model that keeps learner accounts and administrative resources properly separated.',
    objectives: [
      'Ship responsive, accessible, high-performance learning interfaces.',
      'Build Node.js services and REST APIs for core platform operations.',
      'Secure accounts with JWT authentication and role-based access control.',
    ],
    responsibilities: [
      'Developed production-ready React features and learning interfaces.',
      'Developed scalable Node.js backend services and REST APIs supporting core operations.',
      'Implemented business logic and platform integrations.',
      'Developed authentication workflows with JWT and implemented role-based access control.',
      'Contributed production features across frontend and backend within the team.',
    ],
    architecture: {
      title: 'Learning platform request path',
      layers: [
        { name: 'Learning interface', role: 'Responsive, accessible learner and admin UI', tech: 'React' },
        { name: 'Auth layer', role: 'JWT issue and verification, role checks', tech: 'JWT · RBAC' },
        { name: 'Platform services', role: 'Business logic, integrations, core operations', tech: 'Node.js · REST' },
      ],
      note: 'Every API request carries a JWT. The backend verifies it, resolves the user’s role, and checks that role against the resource before any business logic runs.',
    },
    sections: [
      {
        title: 'Frontend',
        body: [
          'I developed production React features for the learning experience, built to be responsive across devices, accessible, and fast — learners in many markets reach the platform on modest hardware and connections, so performance is part of accessibility.',
        ],
      },
      {
        title: 'Backend services',
        body: [
          'On the backend I developed Node.js services and REST APIs that support the platform’s core operations, implementing business logic and integrations with other platform services.',
        ],
      },
      {
        title: 'Authentication and access control',
        body: [
          'I implemented JWT-based authentication workflows and role-based access control. Tokens identify the user statelessly on each request; roles determine what that user may do. Separating learners from administrators at the API — not just in the interface — means administrative resources stay protected even if someone calls the API directly.',
        ],
      },
      {
        title: 'Working in the team',
        body: [
          'In a four-person cross-functional team, features cross the frontend–backend line constantly. Contributing on both sides let me take features from interface to API to data without hand-offs.',
        ],
      },
    ],
    confidentiality: PRIVATE,
    links: [{ label: 'Live website', href: 'https://darey.io/' }],
    related: ['checmate', 'yetland-school-management', 'acad-lens'],
    seoDescription:
      'Case study: React and Node.js engineering with JWT authentication and RBAC for Darey.io, an EdTech platform with 20,000+ learners.',
  },
  {
    slug: 'checmate',
    name: 'Checmate',
    industry: 'Personal safety',
    categories: ['Mobile Applications', 'Application Security', 'Fintech & Financial Systems'],
    role: 'Mobile Application Developer',
    period: 'Jan 2026',
    engagement: 'Employment',
    contribution:
      'Architected and shipped a React Native safety app: QR-verified time-bound sessions, JWT and OTP auth, a Paystack-funded credit wallet, real-time chat and emergency location tracking.',
    summary:
      'Checmate is a React Native safety platform for Android and iOS that helps people verify in-person meetings. I architected and shipped the app and built its Node.js backend services, connecting identity, session verification, a credit wallet, communication and emergency monitoring.',
    metrics: [{ value: 'iOS + Android', label: 'from one React Native codebase' }],
    stack: ['React Native', 'Node.js', 'Paystack', 'JWT', 'OTP', 'QR verification', 'Real-time'],
    depth: 'case-study',
    context:
      'Meeting someone in person carries risk. Checmate lets both parties verify they are meeting the person they expect, within a defined window, with a way to raise an alarm if something goes wrong.',
    problem:
      'The app had to tie together identity, a verified meeting session, payment for that session, live communication and emergency location — and do it securely, because the data involved is sensitive.',
    objectives: [
      'Verify meetings with QR codes that only work for the right session at the right time.',
      'Authenticate users with JWT and OTP.',
      'Let users buy the credits that sessions require, through Paystack.',
      'Support in-app chat, real-time notifications and session data sync.',
      'Share location in real time only when emergency tracking is activated.',
    ],
    responsibilities: [
      'Architected and shipped the React Native app for Android and iOS.',
      'Implemented QR-based session verification and time-bound session security.',
      'Developed JWT and OTP authentication.',
      'Built the Node.js wallet system and integrated Paystack for credit purchases and session-related transactions.',
      'Built in-app chat, real-time notifications and session-based data synchronisation.',
      'Implemented emergency tracking with real-time location monitoring.',
    ],
    architecture: {
      title: 'Identity, session, wallet and safety',
      layers: [
        { name: 'Mobile app', role: 'QR scan, chat, wallet, emergency trigger', tech: 'React Native' },
        { name: 'Auth', role: 'OTP verification, JWT sessions', tech: 'JWT · OTP' },
        { name: 'Session & real-time', role: 'Time-bound sessions, chat, notifications, location', tech: 'Node.js' },
        { name: 'Wallet', role: 'Credits, session transactions', tech: 'Node.js' },
        { name: 'Payments', role: 'Credit purchases', tech: 'Paystack' },
      ],
      note: 'Creating a session spends wallet credits; a session produces a QR code valid only for its time window; chat and notifications are scoped to the session; location is only streamed after the emergency trigger.',
    },
    sections: [
      {
        title: 'QR verification and time-bound sessions',
        body: [
          'A QR code is only as safe as what it proves. Each code is tied to a specific session and is only valid within that session’s time window, so a screenshot shared later, or a code from another meeting, does not verify. The server — not the device — decides whether a scan is valid.',
        ],
      },
      {
        title: 'Authentication',
        body: [
          'Users verify with a one-time password, then receive a JWT that authenticates their requests. OTP proves control of a contact channel at sign-in; the token keeps subsequent requests stateless and fast. Together with time-bound sessions, this limits how long any credential is useful if it leaks.',
        ],
      },
      {
        title: 'Wallet and Paystack',
        body: [
          'Sessions cost credits. I built a Node.js wallet system and integrated Paystack so users can buy credits, and implemented the transaction management that deducts credits when a session is created. Keeping credits in a wallet rather than charging per session keeps the in-the-moment experience fast.',
        ],
      },
      {
        title: 'Real-time communication and emergency tracking',
        body: [
          'In-app chat, real-time notifications and session-based data synchronisation keep both parties in sync during a meeting. Emergency tracking streams the user’s location in real time only once it is activated — location monitoring is opt-in by design, because continuous tracking of a safety app’s users would itself be a risk.',
        ],
      },
    ],
    confidentiality:
      'No user locations, safety records or session data are shown or described. The architecture is described at a high level only.',
    links: [{ label: 'Live website', href: 'https://checmate.app/' }],
    related: ['darey-io', 'tixevent', 'ajowise'],
    seoDescription:
      'Case study: a React Native safety app with QR session verification, JWT and OTP authentication, a Paystack wallet, real-time chat and emergency location tracking.',
  },
  {
    slug: 'yetland-school-management',
    name: 'Yetland School Management System',
    industry: 'Education administration',
    categories: ['Education Technology', 'Business & Enterprise', 'Web Applications'],
    role: 'Contract Software Developer',
    period: 'Sep 2021',
    engagement: 'Contract',
    contribution:
      'Architected and deployed a school management platform for 700+ students and 15+ teachers; PostgreSQL indexing and query tuning made dashboards and reports more than 60% faster.',
    summary:
      'A complete school management platform for Yetland Group of Schools, covering enrolment, academic records, results and administration. I architected and deployed it, then ran it in production through the academic year.',
    metrics: [
      { value: '700+', label: 'active students' },
      { value: '15+', label: 'teachers' },
      { value: '60%+', label: 'faster dashboards and reports' },
    ],
    stack: ['PostgreSQL', 'SQL', 'REST APIs', 'RBAC', 'Docker', 'AWS', 'Git'],
    depth: 'case-study',
    context:
      'A school’s records are a mix of long-lived data (who a student is, which class they are in) and bursts of activity (enrolment season, end-of-term results). Administrators, teachers and students all need different views of the same records.',
    problem:
      'The school needed enrolment, academic records and results in one system with proper access control, result processing that does not depend on manual spreadsheets, and dashboards fast enough to use during the busiest periods.',
    objectives: [
      'Manage enrolment, academic records and results in one platform.',
      'Restrict each user to what their role allows.',
      'Automate result processing.',
      'Make administrative dashboards and reports fast.',
      'Deploy reliably and keep shipping through the academic year.',
    ],
    responsibilities: [
      'Architected and deployed the full platform.',
      'Implemented role-based access control.',
      'Built enrolment workflows and REST APIs for enrolment.',
      'Implemented academic records management, result management and automated result processing.',
      'Developed real-time administrative dashboards.',
      'Designed and optimised PostgreSQL schemas with indexing and query tuning.',
      'Managed deployment with Git, Docker and AWS.',
    ],
    architecture: {
      title: 'School records platform',
      layers: [
        { name: 'Dashboards', role: 'Admin, teacher and student views', tech: 'Web application' },
        { name: 'Platform API', role: 'Enrolment, records, results, RBAC', tech: 'REST APIs' },
        { name: 'Database', role: 'Students, classes, records, results', tech: 'PostgreSQL' },
        { name: 'Infrastructure', role: 'Containerised deployment', tech: 'Docker · AWS' },
      ],
      note: 'Each role sees a different slice of the same records. Result processing runs on the server against the database, and dashboards read from indexed, tuned queries.',
    },
    sections: [
      {
        title: 'Records, enrolment and results',
        body: [
          'I built enrolment workflows and the REST APIs behind them, academic records management, and result management. Result processing is automated: once scores are in, results are computed by the system rather than assembled by hand, which removes a slow and error-prone step at the end of every term.',
        ],
      },
      {
        title: 'Access control',
        body: [
          'Administrators, teachers and students need different rights over the same records. Role-based access control enforces that at the API, so a student can see their results without being able to see anyone else’s, and only authorised staff can change records.',
        ],
      },
      {
        title: 'Making dashboards 60% faster',
        body: [
          'Administrative dashboards and reports aggregate across hundreds of students and many records, which is where slow queries show up first. I designed and optimised the PostgreSQL schemas, added indexes on the columns those queries filter and join on, and tuned the queries themselves.',
          'Together these improved dashboard and reporting performance by more than 60% — the difference between waiting on a report and simply reading it.',
        ],
      },
      {
        title: 'Deployment and operations',
        body: [
          'The platform is containerised with Docker and deployed on AWS, with Git for version control. I maintained its security and kept delivering features throughout the academic year, while it was in daily use.',
        ],
      },
    ],
    confidentiality: 'No student, teacher or academic records are shown or described.',
    links: [
      { label: 'Backend repository', href: 'https://github.com/CTTech-troy/ymsbackend' },
      { label: 'Live website', href: 'https://yetlandgroupofschool.com.ng/' },
    ],
    related: ['darey-io', 'acad-lens', 'brij-logistics'],
    seoDescription:
      'Case study: a school management platform for 700+ students and 15+ teachers, with RBAC, automated results and PostgreSQL tuning that made dashboards 60%+ faster.',
  },
  {
    slug: 'anchornews',
    name: 'AnchorNews',
    industry: 'Global news',
    categories: ['Media & Content', 'Web Applications'],
    role: 'Contract Software Developer',
    period: 'Jun 2026',
    engagement: 'Contract',
    contribution:
      'An automated pipeline that turns external RSS feeds into parsed, categorised, stored and published articles, with SEO-focused structure, metadata and internal linking.',
    summary:
      'AnchorNews is a global news platform. I engineered its automated RSS aggregation system and the backend processes that take a story from an external feed to a published, search-ready article, and maintained full-stack platform functionality.',
    metrics: [],
    stack: ['RSS aggregation', 'Backend workflows', 'Content processing', 'Database storage', 'SEO metadata'],
    depth: 'case-study',
    context:
      'A news platform that covers the world cannot staff a desk to copy every story by hand. The content already exists in publishers’ feeds; the work is turning it into consistent, categorised, discoverable articles quickly.',
    problem:
      'Manual ingestion is slow and inconsistent. The platform needed feeds pulled, parsed, cleaned, categorised, stored and published automatically, with article structure and metadata that search engines can index well.',
    objectives: [
      'Ingest external news feeds automatically.',
      'Parse and process content into a consistent article shape.',
      'Categorise articles and publish them without manual steps.',
      'Structure articles, metadata and internal links for search.',
    ],
    responsibilities: [
      'Engineered the automated RSS aggregation system and feed ingestion workflows.',
      'Implemented feed parsing, content processing and categorisation.',
      'Built automated publishing workflows.',
      'Developed SEO-focused workflows: article structure, metadata, indexing and internal linking.',
      'Developed and maintained full-stack platform functionality for discovery, delivery and publishing.',
    ],
    architecture: {
      title: 'From feed to published article',
      layers: [
        { name: 'External feeds', role: 'Publishers’ RSS sources', tech: 'RSS' },
        { name: 'Ingestion', role: 'Fetch feeds on a schedule', tech: 'Backend workflow' },
        { name: 'Parsing & processing', role: 'Normalise entries into articles', tech: 'Content processing' },
        { name: 'Categorisation', role: 'Assign sections', tech: 'Rules' },
        { name: 'Storage', role: 'Persist articles and metadata', tech: 'Database' },
        { name: 'Publishing', role: 'SEO metadata, internal links, live pages', tech: 'Publishing workflow' },
      ],
      note: 'Each stage hands a cleaner, richer record to the next. Nothing in the path needs an editor to act for a story to go live.',
    },
    sections: [
      {
        title: 'Ingestion and parsing',
        body: [
          'Feeds differ in structure and quality. The ingestion workflow pulls external feeds and the parser normalises each entry — title, body, source, date — into one internal article shape, so everything downstream can rely on consistent data regardless of where a story came from.',
        ],
      },
      {
        title: 'Categorisation and publishing',
        body: [
          'Processed articles are categorised into sections and stored, then published by an automated workflow. Connecting these stages into backend processes removes the manual newsroom steps of copying, tagging and posting each story.',
        ],
      },
      {
        title: 'SEO architecture',
        body: [
          'A news article only matters if people can find it. The publishing workflow structures each article and its metadata for search, and supports indexing and internal linking so related stories reinforce each other and readers move between them.',
        ],
      },
    ],
    confidentiality: '',
    links: [
      { label: 'GitHub repository', href: 'https://github.com/CTTech-troy/global-pulse-news' },
      { label: 'Live website', href: 'https://www.anchornews.click/' },
    ],
    related: ['xstream-videos', 'brij-logistics'],
    seoDescription:
      'Case study: an automated RSS news aggregation pipeline — ingestion, parsing, categorisation, storage and SEO-focused publishing — for the AnchorNews platform.',
  },

  // ——— Archive: smaller or independent projects verified from public repositories ———

  {
    slug: 'acad-lens',
    name: 'Acad Lens',
    industry: 'Education',
    categories: ['Education Technology', 'Web Applications'],
    role: 'Developer',
    period: '2026',
    engagement: 'Independent',
    contribution:
      'A TypeScript web application with a PostgreSQL (PL/pgSQL) data layer, deployed on Vercel.',
    summary:
      'An education-focused web application written in TypeScript with database logic in PL/pgSQL, live on Vercel. Parts of the codebase were generated with Lovable and extended by hand.',
    metrics: [],
    stack: ['TypeScript', 'PostgreSQL', 'PL/pgSQL', 'Vercel'],
    depth: 'archive',
    context: 'An independent EdTech web application.',
    problem: 'Described from the public repository only.',
    objectives: [],
    responsibilities: ['Developed and deployed the application, extending AI-generated scaffolding with my own commits.'],
    architecture: {
      title: 'Web app and database',
      layers: [
        { name: 'Web app', role: 'User interface', tech: 'TypeScript' },
        { name: 'Database logic', role: 'Data and functions', tech: 'PostgreSQL · PL/pgSQL' },
        { name: 'Hosting', role: 'Deployment', tech: 'Vercel' },
      ],
      note: 'Languages and hosting as shown in the public repository.',
    },
    sections: [],
    confidentiality: '',
    links: [
      { label: 'Live application', href: 'https://acad-lens.vercel.app' },
      { label: 'Source on GitHub', href: 'https://github.com/CTTech-troy/acad-lens' },
    ],
    related: ['darey-io', 'yetland-school-management'],
    seoDescription: 'Acad Lens: a TypeScript and PostgreSQL education web application deployed on Vercel.',
  },
  {
    slug: 'asap-logistics',
    name: 'ASAP Logistics',
    industry: 'Logistics',
    categories: ['Logistics', 'Web Applications', 'Mobile Applications'],
    role: 'Developer',
    period: '2026',
    engagement: 'Independent',
    contribution:
      'A logistics product split across three repositories: a JavaScript backend, a TypeScript web application and a companion mobile app.',
    summary:
      'A logistics product built as three coordinated codebases — backend, web and app — following the same single-backend pattern as the Brij.ng platform.',
    metrics: [],
    stack: ['JavaScript', 'TypeScript', 'Node.js'],
    depth: 'archive',
    context: 'An independent logistics product.',
    problem: 'Described from the public repositories only.',
    objectives: [],
    responsibilities: ['Developed the backend, web and app repositories.'],
    architecture: {
      title: 'Three repositories, one product',
      layers: [
        { name: 'Web', role: 'Customer and operations UI', tech: 'TypeScript' },
        { name: 'App', role: 'Mobile client', tech: 'Mobile' },
        { name: 'Backend', role: 'Shared API', tech: 'JavaScript' },
      ],
      note: 'Grouped from the asaplogistics, asaplogistics-APP and asaplogistics-backend repositories.',
    },
    sections: [],
    confidentiality: '',
    links: [
      { label: 'Web repository', href: 'https://github.com/CTTech-troy/asaplogistics' },
      { label: 'Backend repository', href: 'https://github.com/CTTech-troy/asaplogistics-backend' },
    ],
    related: ['brij-logistics'],
    seoDescription: 'ASAP Logistics: a logistics product split across backend, web and mobile codebases.',
  },
  {
    slug: 'yetland-montessori-website',
    name: 'Yetland Montessori Website',
    industry: 'Education',
    categories: ['Education Technology', 'Web Applications'],
    role: 'Developer',
    period: '2025',
    engagement: 'Independent',
    contribution:
      'The public website for Yetland Montessori School: academics, admissions, team, blog and contact, in React with Firebase and Netlify.',
    summary:
      'A public school website presenting the Montessori philosophy, academic programmes and admissions steps, with a blog and contact enquiries.',
    metrics: [],
    stack: ['React', 'React Router', 'Tailwind CSS', 'Firebase', 'Netlify'],
    depth: 'archive',
    context: 'The public-facing site for the same school group whose management system appears above.',
    problem: 'Parents need a clear way to understand the school and start admissions.',
    objectives: [],
    responsibilities: ['Built the home, academics, admissions, team, blog and contact pages.'],
    architecture: {
      title: 'Public site',
      layers: [
        { name: 'Site', role: 'Pages and routing', tech: 'React · Tailwind' },
        { name: 'Backend', role: 'Content and enquiries', tech: 'Firebase' },
        { name: 'Hosting', role: 'Deployment', tech: 'Netlify' },
      ],
      note: 'Stack as documented in the public repository.',
    },
    sections: [],
    confidentiality: '',
    links: [
      { label: 'Live site', href: 'https://yetlandmontessori.org' },
      { label: 'Source on GitHub', href: 'https://github.com/CTTech-troy/YMS' },
    ],
    related: ['yetland-school-management'],
    seoDescription: 'Yetland Montessori School public website built with React, Tailwind, Firebase and Netlify.',
  },
]

export const categories: Category[] = [
  'Fintech & Financial Systems',
  'Logistics',
  'Education Technology',
  'Media & Content',
  'Mobile Applications',
  'Business & Enterprise',
  'Web Applications',
  'Application Security',
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
