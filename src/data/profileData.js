export const profile = {
  name: 'Premjeet Singh',
  shortName: '<PS/>',
  role: 'Senior Full Stack Engineer',
  specialty: 'Backend & AI Systems',
  headlineRole: 'Senior Full Stack Engineer | Backend & AI Systems',
  location: 'New Delhi, India',
  phone: '+91 8851961652',
  phoneHref: 'tel:+918851961652',
  email: 'premjeet121997@gmail.com',
  emailHref: 'mailto:premjeet121997@gmail.com',
  linkedin: 'https://linkedin.com/in/premjeet-dev',
  linkedinLabel: 'linkedin.com/in/premjeet-dev',
  github: 'https://github.com/premjeetcodes',
  githubLabel: 'github.com/premjeetcodes',
  whatsapp: 'https://wa.me/918851961652',
  instagram: 'https://www.instagram.com/premjeetcodes/',
  yearsExperience: '7+',
  summary:
    'Senior Full Stack and Backend Engineer with 7+ years of experience architecting scalable distributed applications, RESTful microservices, and high-throughput data processing systems using PHP (Laravel, Slim), Node.js, and React.js. Hands-on expertise in PostgreSQL, MySQL, and MongoDB database design, alongside cloud deployments across AWS and GCP. Proven track record building enterprise AI capabilities, including Retrieval-Augmented Generation (RAG) with Pinecone, Model Context Protocol (MCP) integrations, and real-time streaming interfaces. Solid background in SOLID principles, design patterns, asynchronous queue processing, caching strategies, and performance tuning.',
  shortSummary:
    'Architecting scalable distributed backends, RESTful microservices, and production AI systems — from RAG with Pinecone and MCP integrations to high-throughput enterprise platforms.',
};

export const heroMetrics = [
  { value: '7+', label: 'Years Experience', sub: 'Full Stack & Backend' },
  { value: '40%', label: 'Ingestion Overhead Cut', sub: 'Bulk Data Queues' },
  { value: '30%', label: 'Faster API Responses', sub: 'SQL & Redis Caching' },
  { value: '25%', label: 'Throughput Increased', sub: 'Data Pipelines & Ops' },
  { value: '20%', label: 'Compute Cost Reduced', sub: 'Query & Index Tuning' },
];

export const trustItems = [
  { name: 'NIIT', detail: 'Senior SWE · Current', logo: `${import.meta.env.BASE_URL}logos/niit.svg` },
  { name: 'Maxmite Global', detail: 'Multi-Tenant SaaS', logo: `${import.meta.env.BASE_URL}logos/maxmite.png` },
  { name: 'Ayka Tech & Systems', detail: 'Trading & ERP', logo: `${import.meta.env.BASE_URL}logos/ayka.png` },
  { name: 'Jagdamba Software', detail: 'Business Apps', logo: `${import.meta.env.BASE_URL}logos/jagdamba.png` },
  { name: 'Enterprise CRM & AI', detail: 'MCP & RAG' },
  { name: 'High-Frequency Trading', detail: 'Low-Latency Streams' },
];

export const experiences = [
  {
    id: 'niit',
    role: 'Senior Software Engineer',
    company: 'NIIT',
    client: null,
    logo: `${import.meta.env.BASE_URL}logos/niit.svg`,
    logoWide: true,
    project: 'Enterprise CRM & AI Automation Suite',
    period: 'May 2023 – Present',
    location: 'Gurgaon, India',
    current: true,
    impactBadges: ['40% Lower Overhead', '20% Compute Saved', 'Sub-Second Analytics'],
    highlights: [
      'Architected a modular, Salesforce-style enterprise CRM supporting lead pipelines, role-based account hierarchies, and automated business workflows using Laravel and React.js.',
      'Designed and implemented an AI Interaction Panel leveraging the Model Context Protocol (MCP) to execute backend workflows and business operations via natural language prompts.',
      'Integrated ANAM conversational video AI and LLM APIs to deliver dynamic, avatar-driven audio/video explanations of technical API responses.',
      'Developed a Smart Bulk Data Ingestion engine using Slim Framework and background queues, reducing large dataset processing overhead by 40%.',
      'Built the CXP real-time analytics engine integrating KoolReport and ElasticSearch for sub-second query performance across high-volume log streams.',
      'Refactored backend query execution plans and database indexing strategies, reducing infrastructure compute costs by 20%.',
    ],
    stack: ['Laravel', 'Slim Framework', 'React.js', 'MCP', 'ANAM Video AI', 'ElasticSearch', 'KoolReport', 'Background Queues'],
  },
  {
    id: 'maxmite',
    role: 'Senior Software Engineer',
    company: 'Maxmite Global Pvt. Ltd.',
    client: null,
    logo: `${import.meta.env.BASE_URL}logos/maxmite.png`,
    logoWide: false,
    project: 'Multi-Tenant Enterprise Operations Platform',
    period: 'May 2022 – May 2023',
    location: 'Delhi, India',
    current: false,
    impactBadges: ['25% Higher Throughput', 'ACID Transactions', 'Stateless RBAC'],
    highlights: [
      'Led end-to-end backend engineering for enterprise web platforms using Node.js, Express, and MySQL, delivering core product milestones on schedule.',
      'Designed relational schemas with foreign-key constraints, indexed views, and ACID transaction boundaries to prevent concurrency bottlenecks.',
      'Built secure, stateless RESTful APIs utilizing JWT and role-based access control (RBAC) to handle multi-tenant administrative permissions.',
      'Optimized backend data pipelines and deployment workflows, increasing operational throughput by 25%.',
    ],
    stack: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'RBAC', 'REST APIs'],
  },
  {
    id: 'ayka',
    role: 'Senior PHP Developer',
    company: 'Ayka Tech and Systems Pvt. Ltd.',
    client: null,
    logo: `${import.meta.env.BASE_URL}logos/ayka.png`,
    logoWide: true,
    project: 'High-Frequency Trading & Enterprise ERP Platform',
    period: 'Apr 2019 – Feb 2022',
    location: 'Delhi / Noida, India',
    current: false,
    impactBadges: ['30% Faster APIs', 'Low-Latency Streams', 'Resilient Webhooks'],
    highlights: [
      'Engineered a real-time market data streaming platform using Node.js, Socket.IO, and Zerodha KITE APIs for low-latency quote propagation and order execution.',
      'Developed comprehensive ERP modules integrated with Google Workspace APIs and GCP infrastructure, serving active enterprise deployments.',
      'Optimized complex SQL joins, batch queries, and Redis caching layers, improving backend API response times by 30%.',
      'Implemented webhook listeners and resilient retry mechanisms to process third-party payment and trade status callbacks securely.',
    ],
    stack: ['PHP', 'Node.js', 'Socket.IO', 'Zerodha KITE API', 'Redis', 'GCP', 'Google Workspace APIs'],
  },
  {
    id: 'jagdamba',
    role: 'Junior Developer',
    company: 'Jagdamba Software Solutions Pvt. Ltd.',
    client: null,
    logo: `${import.meta.env.BASE_URL}logos/jagdamba.png`,
    logoWide: false,
    project: 'Business Web Applications',
    period: 'Sep 2018 – Mar 2019',
    location: 'Delhi, India',
    current: false,
    impactBadges: ['REST CRUD', 'Query Tuning'],
    highlights: [
      'Developed responsive frontend interfaces and CRUD REST endpoints using PHP, CodeIgniter, MySQL, and JavaScript.',
      'Assisted in database debugging, query performance tuning, and cross-browser functional testing.',
    ],
    stack: ['PHP', 'CodeIgniter', 'MySQL', 'JavaScript'],
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    skills: ['PHP', 'Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'Node.js'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Platforms',
    skills: ['Laravel', 'Slim Framework', 'Express.js', 'CodeIgniter', 'React.js', 'Salesforce'],
  },
  {
    id: 'ai',
    title: 'AI & LLM Technologies',
    skills: [
      'Model Context Protocol (MCP)',
      'Retrieval-Augmented Generation (RAG)',
      'Pinecone',
      'OpenAI API',
      'Claude API',
      'Claude Code',
      'Antigravity',
      'Flowise',
      'Vapi Voice AI',
      'ANAM Video AI',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Caching',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Query Optimization', 'Indexing', 'Transactions'],
  },
  {
    id: 'architecture',
    title: 'Architecture',
    skills: ['RESTful APIs', 'Microservices', 'Event-Driven Architecture', 'WebSockets', 'System Design'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    skills: ['AWS (EC2, S3)', 'GCP', 'Docker', 'Git', 'GitHub Actions', 'CI/CD', 'Nginx'],
  },
  {
    id: 'libraries',
    title: 'Libraries & Protocols',
    skills: ['Socket.IO', 'KoolReport', 'ElasticSearch', 'Guzzle', 'OAuth2', 'JWT', 'Twilio', 'Stripe'],
  },
  {
    id: 'practices',
    title: 'Engineering Practices',
    skills: ['SOLID Principles', 'Design Patterns', 'Code Reviews', 'Performance Tuning', 'Agile Development'],
  },
];

export const projects = [
  {
    id: 'rag-platform',
    title: 'Enterprise RAG Knowledge Platform',
    category: 'ai',
    categoryLabel: 'AI / RAG',
    subtitle: 'Semantic Document Search & Streaming LLM Engine',
    summary:
      'End-to-end Retrieval-Augmented Generation system that ingests unstructured business documents, performs chunking and embedding generation, and streams grounded answers in real time.',
    highlights: [
      'Document ingestion pipeline with chunking algorithms and vector embedding generation.',
      'Pinecone vector database for high-dimensional similarity matching paired with PostgreSQL relational metadata.',
      'WebSocket token-by-token streaming responses with Redis caching for frequent query embeddings to lower inference latency.',
    ],
    tags: ['Node.js', 'Express', 'React', 'Pinecone', 'Redis', 'PostgreSQL', 'WebSockets'],
    metric: 'Low-Latency Streaming',
    image: `${import.meta.env.BASE_URL}images/project-rag.webp`,
    imageAlt: '3D visualization of document cards turning into glowing vector embeddings inside a neural matrix cube',
  },
  {
    id: 'voice-ai-engine',
    title: 'Autonomous AI Voice Calling Campaign Engine',
    category: 'ai',
    categoryLabel: 'AI / Voice',
    subtitle: 'Scheduled Outbound Voice Automation & CRM Telemetry',
    summary:
      'Scalable outbound campaign platform automating scheduled voice calls with natural conversational latency using Vapi AI and Twilio telephony.',
    highlights: [
      'Orchestrates automated outbound calling campaigns across scheduled batches with natural conversational latency.',
      'Resilient webhook pipelines capturing real-time call states, transcription payloads, and sentiment metrics directly into client CRMs.',
    ],
    tags: ['MERN Stack', 'Vapi AI', 'Twilio', 'Webhooks', 'Node.js', 'MongoDB'],
    metric: 'Real-Time CRM Sync',
    image: `${import.meta.env.BASE_URL}images/project-voice-ai.webp`,
    imageAlt: '3D glass voice sphere surrounded by luminous cyan and violet acoustic sound wave ribbons',
  },
  {
    id: 'niit-crm-ai',
    title: 'Enterprise CRM & AI Automation Suite',
    category: 'enterprise',
    categoryLabel: 'Enterprise / AI',
    subtitle: 'NIIT',
    summary:
      'Modular Salesforce-style enterprise CRM featuring lead pipelines, role-based account hierarchies, MCP-powered natural-language operations, and real-time CXP analytics.',
    highlights: [
      'AI Interaction Panel leveraging Model Context Protocol (MCP) to execute backend workflows via natural language.',
      'ANAM conversational video AI delivering dynamic audio/video explanations of technical API responses.',
      'Slim Framework Smart Bulk Data Ingestion queues cutting processing overhead by 40%, plus ElasticSearch & KoolReport analytics.',
    ],
    tags: ['Laravel', 'React.js', 'Slim', 'MCP', 'ElasticSearch', 'KoolReport', 'ANAM AI'],
    metric: '-40% Bulk Overhead',
    image: `${import.meta.env.BASE_URL}images/project-crm-ai.webp`,
    imageAlt: 'Isometric dark glass CRM dashboard cards connected by luminous AI automation pipelines',
  },
  {
    id: 'hft-trading',
    title: 'High-Frequency Trading & Market Data Platform',
    category: 'backend',
    categoryLabel: 'Distributed / Real-Time',
    subtitle: 'Ayka Tech and Systems Pvt. Ltd.',
    summary:
      'Low-latency real-time market data streaming and order execution engine built on Node.js, Socket.IO, and Zerodha KITE APIs with resilient webhook callback processing.',
    highlights: [
      'Real-time quote propagation and trade execution over Socket.IO with resilient retry queues.',
      'Optimized SQL joins, batch queries, and Redis caching layers improving backend API response times by 30%.',
    ],
    tags: ['Node.js', 'Socket.IO', 'Zerodha KITE API', 'Redis', 'GCP', 'Webhooks'],
    metric: '+30% Faster APIs',
    image: `${import.meta.env.BASE_URL}images/project-trading.webp`,
    imageAlt: 'Glowing emerald, cyan, and violet low-latency market data light ribbons over a dark horizon grid',
  },
  {
    id: 'multi-tenant-ops',
    title: 'Multi-Tenant Enterprise Operations Platform',
    category: 'enterprise',
    categoryLabel: 'Enterprise / Backend',
    subtitle: 'Maxmite Global Pvt. Ltd.',
    summary:
      'Stateless multi-tenant backend platform engineered with strict ACID transaction boundaries, indexed relational schemas, and JWT/RBAC authorization.',
    highlights: [
      'Relational MySQL schemas with foreign-key constraints, indexed views, and ACID isolation to avoid concurrency bottlenecks.',
      'Stateless RESTful APIs with JWT + RBAC and optimized data pipelines raising operational throughput by 25%.',
    ],
    tags: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'RBAC', 'REST APIs'],
    metric: '+25% Throughput',
    image: `${import.meta.env.BASE_URL}images/project-multitenant.webp`,
    imageAlt: 'Isolated clusters of dark glass server cubes linked by luminous violet and cyan fiber bridges',
  },
];

export const engineeringPillars = [
  {
    title: 'Distributed Backend Architecture',
    desc: 'Modular RESTful microservices, event-driven workflows, and asynchronous queue engines built with PHP (Laravel, Slim) and Node.js.',
  },
  {
    title: 'Production AI & LLM Systems',
    desc: 'End-to-end RAG pipelines with Pinecone, Model Context Protocol (MCP) tool execution, ANAM video AI, and Vapi/Twilio voice engines.',
  },
  {
    title: 'Database Design & Performance',
    desc: 'ACID relational modeling, query execution plan refactoring, composite indexing, and Redis caching across PostgreSQL, MySQL, and MongoDB.',
  },
  {
    title: 'Cloud, DevOps & Reliability',
    desc: 'Dockerized deployments on AWS (EC2, S3) and GCP with Nginx, GitHub Actions CI/CD, resilient webhooks, and automated retry handling.',
  },
];

export const capabilities = [
  {
    key: 'backend',
    title: 'Backend & Microservices',
    desc: 'Designing scalable RESTful APIs, event-driven pipelines, and async background queue systems in PHP (Laravel, Slim) and Node.js.',
  },
  {
    key: 'ai',
    title: 'AI, RAG & MCP Integration',
    desc: 'Shipping production LLM features including semantic RAG search with Pinecone, MCP workflow panels, Flowise orchestration, and Vapi voice agents.',
  },
  {
    key: 'crm',
    title: 'Enterprise CRM & ERP Systems',
    desc: 'Architecting Salesforce-style CRMs, multi-tenant operations platforms, role-based hierarchies, and sub-second ElasticSearch analytics.',
  },
  {
    key: 'database',
    title: 'Database & Cache Optimization',
    desc: 'Schema modeling, ACID transactions, indexing strategies, query plan refactoring, and Redis caching for PostgreSQL, MySQL, and MongoDB.',
  },
  {
    key: 'realtime',
    title: 'Real-Time Streaming & APIs',
    desc: 'Low-latency WebSocket and Socket.IO platforms, token-by-token LLM streaming, trading feeds, and secure Twilio, Stripe, and OAuth2 integrations.',
  },
  {
    key: 'cloud',
    title: 'Cloud Infrastructure & CI/CD',
    desc: 'Deploying and scaling containerized services across AWS (EC2, S3) and GCP with Docker, Nginx, Git, and GitHub Actions pipelines.',
  },
];

export const architecturePrinciples = [
  {
    metric: '40%',
    title: 'Bulk Data Overhead Reduced',
    detail: 'Re-architected dataset ingestion using Slim Framework and asynchronous background queues for enterprise CRM workloads.',
  },
  {
    metric: '20%',
    title: 'Compute Costs Saved',
    detail: 'Refactored SQL execution plans and database indexing strategies to eliminate expensive full-table scans on high-volume logs.',
  },
  {
    metric: '30%',
    title: 'API Latency Improved',
    detail: 'Combined batch query tuning, complex join optimization, and Redis caching layers on active ERP and trading endpoints.',
  },
  {
    metric: '25%',
    title: 'Operational Throughput Gain',
    detail: 'Streamlined multi-tenant backend data pipelines and deployment workflows with strict ACID transaction guarantees.',
  },
];

export const faqs = [
  {
    question: 'What roles and engagements are you currently open to?',
    answer:
      'I am open to Senior Software Engineer, Backend / Full Stack Lead, and AI Systems Engineer roles, as well as selective architecture consulting and enterprise delivery engagements.',
  },
  {
    question: 'What is your core production tech stack?',
    answer:
      'My primary stack spans PHP (Laravel, Slim Framework, CodeIgniter), Node.js (Express.js), TypeScript, JavaScript (ES6+), and React.js — backed by PostgreSQL, MySQL, MongoDB, Redis, ElasticSearch, AWS (EC2, S3), GCP, and Docker.',
  },
  {
    question: 'What hands-on AI & LLM systems have you built in production?',
    answer:
      'I have shipped an enterprise RAG knowledge platform with Pinecone vector search, PostgreSQL metadata, and WebSocket streaming; an MCP-powered AI Interaction Panel to run CRM backend workflows via natural language; ANAM conversational video AI explanations; and an autonomous Vapi + Twilio voice campaign engine.',
  },
  {
    question: 'How do you approach database scale and backend reliability?',
    answer:
      'I focus on ACID transaction boundaries, foreign-key integrity, indexed views, execution-plan profiling, Redis caching, asynchronous queue processing, and resilient webhook retry mechanisms so systems stay predictable under load.',
  },
  {
    question: 'What engineering practices do you follow on teams?',
    answer:
      'I advocate SOLID principles, clean design patterns, thorough code reviews, CI/CD automation via GitHub Actions, and pragmatic agile delivery with clear observability and measurable performance outcomes.',
  },
];
