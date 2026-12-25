import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Send, Database, Cpu, Zap, Terminal } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import GlassCard from '../components/GlassCard';
import { QUICK_PROMPTS, generateMockEmbedding, retrieveChunks } from '../data/aiKnowledge';
import './AILab.css';

const STEPS = [
  { id: 'embed', label: '1. Embed', icon: Terminal },
  { id: 'pinecone', label: '2. Pinecone Top-K', icon: Database },
  { id: 'redis', label: '3. Redis Check', icon: Zap },
  { id: 'stream', label: '4. LLM Stream', icon: Cpu },
];

const AILab = () => {
  const shouldReduceMotion = useReducedMotion();
  const [query, setQuery] = useState(QUICK_PROMPTS[0]);
  const [stage, setStage] = useState(3);
  const [embedding, setEmbedding] = useState(() => generateMockEmbedding(QUICK_PROMPTS[0]));
  const [result, setResult] = useState(() => retrieveChunks(QUICK_PROMPTS[0]));
  const [streamedText, setStreamedText] = useState(() => retrieveChunks(QUICK_PROMPTS[0]).answer);
  const [isRunning, setIsRunning] = useState(false);
  const timeoutsRef = useRef([]);
  const intervalRef = useRef(null);

  const clearTimers = () => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => () => clearTimers(), []);

  const runPipeline = (nextQuery) => {
    const clean = nextQuery.trim();
    if (!clean) return;

    clearTimers();
    setQuery(clean);
    const nextEmb = generateMockEmbedding(clean);
    const nextRes = retrieveChunks(clean);

    if (shouldReduceMotion) {
      setEmbedding(nextEmb);
      setResult(nextRes);
      setStreamedText(nextRes.answer);
      setStage(3);
      setIsRunning(false);
      return;
    }

    setIsRunning(true);
    setStage(0);
    setStreamedText('');
    setEmbedding(nextEmb);
    setResult(nextRes);

    timeoutsRef.current.push(setTimeout(() => setStage(1), 280));
    timeoutsRef.current.push(setTimeout(() => setStage(2), 580));
    timeoutsRef.current.push(
      setTimeout(() => {
        setStage(3);
        const words = nextRes.answer.split(' ');
        let idx = 0;
        intervalRef.current = setInterval(() => {
          idx += 2;
          if (idx >= words.length) {
            setStreamedText(nextRes.answer);
            setIsRunning(false);
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          } else {
            setStreamedText(words.slice(0, idx).join(' '));
          }
        }, 32);
      }, 860)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runPipeline(query);
  };

  return (
    <AnimatedSection id="ai-lab" className="ai-lab-section">
      <div className="section-header-center">
        <span className="section-eyebrow">
          <Sparkles size={13} aria-hidden="true" /> Interactive Mini-Demo
        </span>
        <h2 className="section-title">
          Live <span className="text-gradient-multi">RAG Vector Lab</span>
        </h2>
        <p className="section-subtitle">
          Try a simulated client-side Retrieval-Augmented Generation pipeline built from Premjeet&apos;s resume. Pick a prompt or ask anything below.
        </p>
      </div>

      <GlassCard className="ai-lab-shell" hoverEffect={false}>
        {/* Prompt Input & Quick Pills */}
        <form onSubmit={handleSubmit} className="rag-form">
          <label htmlFor="rag-query-input" className="sr-only">
            Ask a question about Premjeet Singh
          </label>
          <input
            id="rag-query-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about RAG, MCP, NIIT CRM, trading systems, or skills..."
            className="rag-input mono"
          />
          <button type="submit" className="rag-run-btn" disabled={isRunning}>
            <Send size={15} aria-hidden="true" />
            <span>{isRunning ? 'Retrieving…' : 'Run Query'}</span>
          </button>
        </form>

        <div className="rag-quick-prompts" role="group" aria-label="Sample RAG queries">
          {QUICK_PROMPTS.map((sample) => (
            <button
              key={sample}
              type="button"
              className={`rag-pill ${query === sample ? 'active' : ''}`}
              onClick={() => runPipeline(sample)}
            >
              {sample}
            </button>
          ))}
        </div>

        {/* Animated Stage Stepper */}
        <div className="rag-pipeline-steps" aria-label="RAG execution stages">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const active = stage >= idx;
            return (
              <div key={step.id} className={`rag-step ${active ? 'active' : ''} ${stage === idx && isRunning ? 'current' : ''}`}>
                <Icon size={14} aria-hidden="true" />
                <span className="mono">{step.label}</span>
              </div>
            );
          })}
        </div>

        {/* Results Grid */}
        <div className="rag-output-grid">
          <div className="rag-telemetry">
            <div className="telemetry-box">
              <span className="telemetry-title mono">query_embedding [dim=6 preview]</span>
              <div className="embedding-vector mono">
                [{embedding.map((v, i) => (
                  <span key={i} className={v >= 0 ? 'vec-pos' : 'vec-neg'}>
                    {v}{i < embedding.length - 1 ? ', ' : ''}
                  </span>
                ))}]
              </div>
            </div>

            <div className="telemetry-box">
              <span className="telemetry-title mono">pinecone_top_k (cosine similarity)</span>
              <div className="match-list">
                {result.matches.map((match, idx) => (
                  <div key={match.id} className="match-row">
                    <div className="match-label-row">
                      <span className="match-id mono">#{idx + 1} {match.label}</span>
                      <span className="match-score mono">{match.score.toFixed(2)}</span>
                    </div>
                    <div className="match-bar-track">
                      <motion.div
                        className="match-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.round(match.score * 100)}%` }}
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rag-answer-box">
            <div className="rag-answer-header">
              <span className="answer-badge mono">
                <Sparkles size={12} aria-hidden="true" /> streamed_response
              </span>
              <span className="answer-source mono">src: {result.matches[0]?.id}</span>
            </div>
            <p className="rag-answer-text">
              {streamedText}
              {isRunning && <span className="typing-caret" aria-hidden="true" />}
            </p>
            <p className="rag-disclaimer mono">
              * Simulated client-side RAG over Premjeet&apos;s verified resume data (zero external API keys).
            </p>
          </div>
        </div>
      </GlassCard>
    </AnimatedSection>
  );
};

export default AILab;
