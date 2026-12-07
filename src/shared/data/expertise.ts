export const expertise = [
  {
    title: 'Backend Engineering',
    summary:
      'Services that hold business rules: authentication, workflow state, transaction processing and integrations, written in Node.js, ASP.NET Core and Java.',
    detail:
      'I design backend services around the operations a business actually runs — a delivery being scheduled, a wallet being funded, a result being published — and make the rules for those operations explicit in code rather than scattered across clients.',
    evidence: ['Brij.ng', 'Propitix', 'Ajowise', 'Xstream Videos'],
  },
  {
    title: 'Full-Stack Development',
    summary:
      'End-to-end features from React and React Native clients through APIs into the database, so a feature ships whole rather than in halves.',
    detail:
      'Working on both sides of the API means I can shape contracts that are easy for the client to consume and safe for the server to enforce, and trace a bug across the whole request path.',
    evidence: ['Darey.io', 'Propitix', 'Xstream Videos', 'AnchorNews'],
  },
  {
    title: 'Financial Systems',
    summary:
      'Wallets, account funding, inter-wallet transfers, double-entry ledger validation, fraud rules and audit trails — systems where a wrong balance is not acceptable.',
    detail:
      'Every movement of money is recorded as balanced ledger entries, validated before it commits and kept auditable afterwards. Financial state transitions are explicit so a payment can never be half-done.',
    evidence: ['Ajowise', 'Propitix', 'Xstream Videos', 'Checmate'],
  },
  {
    title: 'API Architecture',
    summary:
      'Structured REST APIs that connect several applications and services — web, mobile, admin and financial services — behind consistent contracts.',
    detail:
      'I document APIs, test them in Postman and against automated suites before release, and design them so separate clients (an admin dashboard and a driver app, for example) share one source of truth.',
    evidence: ['Brij.ng', 'Propitix', 'Ajowise', 'Yetland'],
  },
  {
    title: 'Application Security',
    summary:
      'JWT and OTP authentication, role-based access control, time-bound sessions and OWASP-aligned secure coding, backed by a cybersecurity degree.',
    detail:
      'I treat access control and session design as architecture. I’m familiar with penetration-testing tools such as Burp Suite, OWASP ZAP, Nmap and Metasploit, and use that attacker’s view when reviewing financial and identity endpoints.',
    evidence: ['Xstream Videos', 'Checmate', 'Darey.io', 'Yetland'],
  },
  {
    title: 'Database Engineering',
    summary:
      'PostgreSQL schema design, indexing and query tuning for transaction-heavy and reporting-heavy workloads.',
    detail:
      'Indexes are chosen per query pattern and weighed against write cost. At Yetland, indexing and query tuning improved dashboard and reporting performance by more than 60%.',
    evidence: ['Ajowise', 'Yetland', 'Propitix'],
  },
  {
    title: 'Cloud and DevOps',
    summary:
      'Production deployment and release management on AWS with Docker, plus CI/CD through GitHub Actions and GitLab, and Vercel, Railway and Supabase for lighter workloads.',
    detail:
      'I have owned production releases end to end, keeping systems running through live academic years and active client operations.',
    evidence: ['Brij.ng', 'Yetland'],
  },
  {
    title: 'Mobile Engineering',
    summary:
      'React Native and Expo apps for Android and iOS that share APIs with web and admin products: authentication, payments, real-time chat and location.',
    detail:
      'Mobile clients are designed against the same backend as the web, with secure token storage, session restoration and real-time features built in.',
    evidence: ['Checmate', 'Brij.ng', 'TixEvent'],
  },
]
