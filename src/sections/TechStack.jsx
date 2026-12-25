import React from 'react';
import {
  Code2,
  Layers,
  Cpu,
  Database,
  Network,
  Cloud,
  Plug,
  ShieldCheck,
  Sparkles,
  Bot,
  AudioLines,
  Video,
  Workflow,
  Zap,
  Gauge,
  KeyRound,
  PhoneCall,
  BarChart3,
  Boxes,
  GitBranch,
  RefreshCw,
  Send,
  ListChecks,
  SearchCode,
  Radio,
  Server,
  Table2,
  Feather,
  Compass,
  Waypoints,
  Orbit,
} from 'lucide-react';
import {
  SiPhp,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiLaravel,
  SiExpress,
  SiCodeigniter,
  SiReact,
  SiClaude,
  SiClaudecode,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiGooglecloud,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiNginx,
  SiSocketdotio,
  SiElasticsearch,
  SiJsonwebtokens,
  SiStripe,
} from 'react-icons/si';
import { FaAws, FaSalesforce } from 'react-icons/fa6';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { skillCategories } from '../data/profileData';
import './TechStack.css';

const categoryIcons = {
  languages: Code2,
  frameworks: Layers,
  ai: Cpu,
  databases: Database,
  architecture: Network,
  cloud: Cloud,
  libraries: Plug,
  practices: ShieldCheck,
};

// Verified brand icons (react-icons) + semantic Lucide icons for every skill
const skillIconMap = {
  // Languages
  PHP: { Icon: SiPhp, color: '#8993be' },
  Python: { Icon: SiPython, color: '#3776ab' },
  'JavaScript (ES6+)': { Icon: SiJavascript, color: '#f7df1e' },
  TypeScript: { Icon: SiTypescript, color: '#3178c6' },
  SQL: { Icon: Table2, color: '#38bdf8' },
  'Node.js': { Icon: SiNodedotjs, color: '#5fa04e' },

  // Frameworks & Platforms
  Laravel: { Icon: SiLaravel, color: '#ff2d20' },
  'Slim Framework': { Icon: Feather, color: '#719e40' },
  'Express.js': { Icon: SiExpress, color: 'var(--text-primary)' },
  CodeIgniter: { Icon: SiCodeigniter, color: '#ef4223' },
  'React.js': { Icon: SiReact, color: '#61dafb' },
  Salesforce: { Icon: FaSalesforce, color: '#00a1e0' },

  // AI & LLM
  'Model Context Protocol (MCP)': { Icon: Waypoints, color: 'var(--accent-secondary-light)' },
  'Retrieval-Augmented Generation (RAG)': { Icon: SearchCode, color: 'var(--accent-primary-light)' },
  Pinecone: { Icon: Sparkles, color: '#38bdf8' },
  'OpenAI API': { Icon: Bot, color: '#10a37f' },
  'Claude API': { Icon: SiClaude, color: '#d97757' },
  'Claude Code': { Icon: SiClaudecode, color: '#d97757' },
  Antigravity: { Icon: Orbit, color: 'var(--accent-secondary-light)' },
  Flowise: { Icon: Workflow, color: '#a78bfa' },
  'Vapi Voice AI': { Icon: AudioLines, color: '#22d3ee' },
  'ANAM Video AI': { Icon: Video, color: '#f472b6' },

  // Databases & Caching
  PostgreSQL: { Icon: SiPostgresql, color: '#4169e1' },
  MySQL: { Icon: SiMysql, color: '#00758f' },
  MongoDB: { Icon: SiMongodb, color: '#47a248' },
  Redis: { Icon: SiRedis, color: '#dc382d' },
  'Query Optimization': { Icon: Gauge, color: '#34d399' },
  Indexing: { Icon: SearchCode, color: '#60a5fa' },
  Transactions: { Icon: RefreshCw, color: '#a78bfa' },

  // Architecture
  'RESTful APIs': { Icon: Server, color: '#38bdf8' },
  Microservices: { Icon: Boxes, color: '#a78bfa' },
  'Event-Driven Architecture': { Icon: Zap, color: '#f59e0b' },
  WebSockets: { Icon: Radio, color: '#22d3ee' },
  'System Design': { Icon: Compass, color: '#34d399' },

  // Cloud & DevOps
  'AWS (EC2, S3)': { Icon: FaAws, color: '#ff9900' },
  GCP: { Icon: SiGooglecloud, color: '#4285f4' },
  Docker: { Icon: SiDocker, color: '#2496ed' },
  Git: { Icon: SiGit, color: '#f05032' },
  'GitHub Actions': { Icon: SiGithubactions, color: '#2088ff' },
  'CI/CD': { Icon: GitBranch, color: '#34d399' },
  Nginx: { Icon: SiNginx, color: '#009639' },

  // Libraries & Protocols
  'Socket.IO': { Icon: SiSocketdotio, color: 'var(--text-primary)' },
  KoolReport: { Icon: BarChart3, color: '#38bdf8' },
  ElasticSearch: { Icon: SiElasticsearch, color: '#00bfb3' },
  Guzzle: { Icon: Send, color: '#60a5fa' },
  OAuth2: { Icon: KeyRound, color: '#f59e0b' },
  JWT: { Icon: SiJsonwebtokens, color: '#d63aff' },
  Twilio: { Icon: PhoneCall, color: '#f22f46' },
  Stripe: { Icon: SiStripe, color: '#635bff' },

  // Practices
  'SOLID Principles': { Icon: ShieldCheck, color: '#34d399' },
  'Design Patterns': { Icon: Layers, color: '#a78bfa' },
  'Code Reviews': { Icon: ListChecks, color: '#38bdf8' },
  'Performance Tuning': { Icon: Gauge, color: '#f59e0b' },
  'Agile Development': { Icon: RefreshCw, color: '#22d3ee' },
};

const TechStack = () => {
  return (
    <AnimatedSection id="skills" className="tech-section">
      <div className="section-header-center">
        <span className="section-eyebrow">Technical Matrix</span>
        <h2 className="section-title">
          Technical <span className="text-gradient-orange">Skills</span>
        </h2>
        <p className="section-subtitle">
          Core languages, frameworks, AI/LLM tooling, databases, architecture patterns, and cloud infrastructure used in production.
        </p>
      </div>

      <div className="skills-matrix-grid">
        {skillCategories.map((cat) => {
          const CatIcon = categoryIcons[cat.id] || Code2;
          return (
            <GlassCard key={cat.id} className={`skill-group-card ${cat.id === 'ai' ? 'highlight-ai' : ''}`}>
              <div className="skill-group-header">
                <span className="skill-group-icon">
                  <CatIcon size={18} aria-hidden="true" />
                </span>
                <h3 className="skill-group-title">{cat.title}</h3>
              </div>
              <div className="skill-pills">
                {cat.skills.map((skill) => {
                  const meta = skillIconMap[skill] || { Icon: Code2, color: 'var(--accent-blue-light)' };
                  const SkillIcon = meta.Icon;
                  return (
                    <span key={skill} className="skill-pill mono">
                      <SkillIcon
                        size={14}
                        className="skill-pill-icon"
                        style={{ color: meta.color }}
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </span>
                  );
                })}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AnimatedSection>
  );
};

export default TechStack;
