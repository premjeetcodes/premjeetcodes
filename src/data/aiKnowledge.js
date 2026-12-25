// Client-side RAG Knowledge Base grounded strictly in Premjeet Singh's resume

export const RAG_CHUNKS = [
  {
    id: 'resume.experience.techbliss',
    label: 'TechBliss (NIIT) · Sr. SWE',
    keywords: ['niit', 'techbliss', 'crm', 'salesforce', 'anam', 'avatar', 'video', 'mcp', 'cxp', 'koolreport', 'elasticsearch', 'slim', 'bulk', 'ingestion', 'overhead', '40', 'compute', 'cost', '20', 'current', 'present', 'gurgaon'],
    answer:
      'At TechBliss Digital Solutions (NIIT Client, May 2023 – Present), Premjeet architected a modular Salesforce-style enterprise CRM with Laravel & React.js, built an MCP-powered AI Interaction Panel for natural-language backend workflows, integrated ANAM conversational video AI, created a Slim Framework Smart Bulk Data Ingestion engine (-40% processing overhead), built sub-second CXP analytics with KoolReport & ElasticSearch, and refactored DB query plans to cut compute costs by 20%.',
  },
  {
    id: 'resume.projects.rag',
    label: 'Project · Enterprise RAG',
    keywords: ['rag', 'retrieval', 'pinecone', 'vector', 'embedding', 'chunk', 'semantic', 'websocket', 'stream', 'streaming', 'redis', 'cache', 'latency', 'llm', 'ai', 'postgresql', 'knowledge'],
    answer:
      'Premjeet engineered an end-to-end Enterprise RAG Knowledge Platform using Node.js, Express, React, Pinecone, Redis, and PostgreSQL. It ingests unstructured documents, chunks and embeds text for Pinecone semantic similarity search, stores relational metadata in PostgreSQL, streams LLM answers token-by-token over WebSockets, and caches frequent query embeddings in Redis to reduce inference latency.',
  },
  {
    id: 'resume.projects.voice',
    label: 'Project · Voice AI Engine',
    keywords: ['voice', 'vapi', 'twilio', 'call', 'calling', 'campaign', 'telephony', 'outbound', 'webhook', 'transcription', 'sentiment', 'mern', 'mongodb', 'autonomous'],
    answer:
      'He built an Autonomous AI Voice Calling Campaign Engine (MERN Stack, Vapi AI, Twilio, Webhooks) that schedules outbound voice calls with natural conversational latency and uses resilient webhook pipelines to capture real-time call states, transcriptions, and sentiment metrics directly back into client CRMs.',
  },
  {
    id: 'resume.experience.maxmite',
    label: 'Maxmite · Multi-Tenant',
    keywords: ['maxmite', 'multi-tenant', 'tenant', 'rbac', 'jwt', 'acid', 'transaction', 'mysql', 'throughput', '25', 'stateless', 'express', 'concurrency', 'indexed'],
    answer:
      'At Maxmite Global Pvt. Ltd. (May 2022 – May 2023), Premjeet led end-to-end backend engineering on a Multi-Tenant Enterprise Operations Platform using Node.js, Express, and MySQL. He designed relational schemas with foreign keys, indexed views, and ACID transactions, shipped stateless JWT + RBAC REST APIs, and boosted operational throughput by 25%.',
  },
  {
    id: 'resume.experience.ayka',
    label: 'Ayka Tech · Trading & ERP',
    keywords: ['ayka', 'trading', 'zerodha', 'kite', 'socket', 'socketio', 'market', 'quote', 'order', 'erp', 'gcp', 'google', 'workspace', '30', 'api', 'response', 'webhook', 'retry', 'php', 'high-frequency'],
    answer:
      'At Ayka Tech & Systems (Apr 2019 – Feb 2022), he built a real-time market data streaming platform with Node.js, Socket.IO, and Zerodha KITE APIs for low-latency quotes and order execution, developed ERP modules on GCP with Google Workspace APIs, optimized SQL joins & Redis caching (+30% faster APIs), and engineered resilient payment/trade webhook retries.',
  },
  {
    id: 'resume.skills.matrix',
    label: 'Technical Skills Matrix',
    keywords: ['skill', 'stack', 'tech', 'language', 'framework', 'php', 'laravel', 'node', 'nodejs', 'typescript', 'javascript', 'react', 'sql', 'postgres', 'postgresql', 'mysql', 'mongo', 'mongodb', 'redis', 'aws', 'ec2', 's3', 'gcp', 'docker', 'nginx', 'ci', 'cd', 'github', 'flowise', 'openai', 'claude', 'solid', 'pattern'],
    answer:
      'Core stack: PHP (Laravel, Slim, CodeIgniter), Node.js, Express.js, TypeScript, JavaScript (ES6+), React.js, SQL. AI/LLM: MCP, RAG, Pinecone, OpenAI, Claude, Flowise, Vapi Voice AI, ANAM. Data: PostgreSQL, MySQL, MongoDB, Redis, ElasticSearch. Cloud/DevOps: AWS (EC2, S3), GCP, Docker, GitHub Actions CI/CD, Nginx. Practices: SOLID, design patterns, code reviews, performance tuning, Agile.',
  },
  {
    id: 'resume.contact.info',
    label: 'Contact & Availability',
    keywords: ['hire', 'contact', 'email', 'phone', 'call', 'number', 'linkedin', 'github', 'location', 'delhi', 'india', 'available', 'open', 'role', 'job', 'reach', 'connect', 'whatsapp', 'resume'],
    answer:
      'Premjeet Singh is based in New Delhi, India and is open to Senior Software Engineer, Backend / Full Stack, and AI Systems roles. Reach him directly at premjeet121997@gmail.com, +91 8851961652, linkedin.com/in/premjeet-dev, or github.com/premjeetcodes.',
  },
];

export const QUICK_PROMPTS = [
  'How did he cut compute & ingestion costs?',
  'What AI, RAG & MCP systems has he built?',
  'What is his core backend & cloud stack?',
  'Tell me about his trading & real-time work',
  'How can I hire or contact Premjeet?',
];

// Deterministic vector representation preview from query text
export function generateMockEmbedding(query) {
  let seed = 0;
  for (let i = 0; i < query.length; i += 1) {
    seed = (seed * 31 + query.charCodeAt(i)) | 0;
  }
  return Array.from({ length: 6 }).map((_, idx) => {
    const val = Math.sin(seed + idx * 1.71) * 0.89;
    return Number(val.toFixed(3));
  });
}

// Retrieve top-K matching chunks with realistic normalized cosine similarity scores
export function retrieveChunks(query) {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1);

  const scored = RAG_CHUNKS.map((chunk) => {
    let hits = 0;
    for (const tok of tokens) {
      if (chunk.keywords.some((kw) => kw.includes(tok) || tok.includes(kw))) {
        hits += 1;
      }
    }
    const baseScore = hits > 0 ? Math.min(0.96, 0.64 + hits * 0.085) : 0.31;
    return {
      ...chunk,
      hits,
      score: Number(baseScore.toFixed(2)),
    };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, 3);

  // If no strong keyword match, give a helpful overview
  if (top[0].hits === 0) {
    return {
      matches: [
        { ...RAG_CHUNKS[0], score: 0.78 },
        { ...RAG_CHUNKS[1], score: 0.74 },
        { ...RAG_CHUNKS[5], score: 0.71 },
      ],
      answer:
        'Premjeet Singh is a Senior Full Stack Engineer with 7+ years of experience in Backend & AI Systems (PHP Laravel/Slim, Node.js, React, PostgreSQL/MySQL/MongoDB, Redis, AWS & GCP). Highlights include an Enterprise RAG platform with Pinecone, an MCP-powered CRM AI panel for NIIT (-40% ingestion overhead, -20% compute cost), a Vapi + Twilio Voice AI engine, and a real-time trading platform (+30% faster APIs).',
    };
  }

  return {
    matches: top,
    answer: top[0].answer,
  };
}
