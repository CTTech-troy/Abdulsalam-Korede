export type SkillGroup = {
  title: string
  description: string
  /** Technical skills stated in the supplied CV and its experience sections. */
  core: string[]
  /** Items explicitly marked as in view in the CV. */
  familiar?: string[]
  /** Related experience; does not claim every listed tool was used in every project. */
  usedIn: string[]
}

/** Source: the supplied original CV, including Core Technology and Professional Experience. */
export const skillGroups: SkillGroup[] = [
  {
    "title": "Languages",
    "description": "Languages listed in my CV.",
    "core": [
      "TypeScript",
      "JavaScript (ES6+)",
      "C#",
      "Python",
      "PHP",
      "Java"
    ],
    "familiar": [
      "Go (in view)"
    ],
    "usedIn": [
      "Brij.ng",
      "Propitix",
      "Ajowise",
      "Darey.io",
      "Tixevent.App"
    ]
  },
  {
    "title": "AI Engineering",
    "description": "LLM applications, agent workflows and evaluation.",
    "core": [
      "LLMs",
      "Retrieval-Augmented Generation (RAG)",
      "AI agents (tool/API calling)",
      "Prompt orchestration",
      "Embeddings and vector search",
      "pgvector",
      "Pinecone",
      "LangChain",
      "LlamaIndex",
      "Schema-validated outputs (JSON Schema / Zod)",
      "Chunking strategies",
      "Reranking pipelines",
      "Evaluation frameworks",
      "LLM observability"
    ],
    "usedIn": [
      "Turing.com",
      "Darey.io"
    ]
  },
  {
    "title": "Frontend & mobile",
    "description": "Web and mobile interfaces from my CV and project experience.",
    "core": [
      "React.js",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "React Native",
      "Expo",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Chakra UI"
    ],
    "usedIn": [
      "Tixevent.App",
      "Darey.io",
      "Checmate",
      "Brij.ng",
      "Propitix"
    ]
  },
  {
    "title": "Backend & architecture",
    "description": "Services and architecture described in my CV.",
    "core": [
      "C# / .NET",
      "ASP.NET Core",
      "Node.js",
      "NestJS",
      "Python",
      "Java / Spring Boot",
      "REST APIs",
      "Backend-for-Frontend (BFF)",
      "Microservices",
      "Kafka",
      "Redis",
      "OAuth",
      "JWT",
      "Role-based access control",
      "CASL"
    ],
    "usedIn": [
      "Brij.ng",
      "Propitix",
      "Ajowise",
      "Darey.io",
      "Tixevent.App"
    ]
  },
  {
    "title": "Databases",
    "description": "Database design and performance.",
    "core": [
      "PostgreSQL",
      "SQL",
      "Schema design",
      "Indexing",
      "Query optimization",
      "MongoDB"
    ],
    "usedIn": [
      "Ajowise",
      "Yetland",
      "Propitix",
      "Darey.io"
    ]
  },
  {
    "title": "Cloud & DevOps",
    "description": "Cloud platforms, containers and delivery.",
    "core": [
      "AWS",
      "GCP",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "GitHub Actions",
      "GitLab CI",
      "Git"
    ],
    "usedIn": [
      "Brij.ng",
      "Yetland",
      "Darey.io"
    ]
  },
  {
    "title": "Cybersecurity",
    "description": "Secure engineering and penetration-testing tools.",
    "core": [
      "OWASP Top 10",
      "Penetration testing",
      "Burp Suite",
      "Nmap",
      "Metasploit",
      "OWASP ZAP"
    ],
    "usedIn": [
      "Xstream Videos",
      "Checmate",
      "Darey.io"
    ]
  },
  {
    "title": "Testing",
    "description": "Testing tools and practices listed in my CV.",
    "core": [
      "Jest",
      "React Testing Library",
      "Postman",
      "API contract testing",
      "Automated testing",
      "Unit testing",
      "Integration testing"
    ],
    "usedIn": [
      "Ajowise"
    ]
  },
  {
    "title": "Observability",
    "description": "Tracing and observability tools listed in my CV.",
    "core": [
      "Distributed tracing",
      "OpenTelemetry",
      "ELK Stack"
    ],
    "usedIn": []
  },
  {
    "title": "Tooling",
    "description": "Day-to-day engineering tools.",
    "core": [
      "Git",
      "GitHub",
      "GitLab",
      "Jira",
      "Linear",
      "Figma handoff",
      "VS Code",
      "Postman"
    ],
    "usedIn": []
  }
]

export const practices = [
  'Scrum',
  'Code reviews',
  'CI/CD',
  'Automated testing',
  'Unit testing',
  'Integration testing',
  'Microservices',
  'Distributed tracing',
]

export const tools = ['Git', 'GitHub', 'GitLab', 'Jira', 'Linear', 'Figma handoff', 'VS Code', 'Postman']
