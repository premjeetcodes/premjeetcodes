import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X, Send, Copy, Check, Bot } from 'lucide-react';
import { retrieveChunks } from '../data/aiKnowledge';
import { profile } from '../data/profileData';
import './AIAssistant.css';

const STARTER_CHIPS = [
  'Tech stack?',
  'AI & RAG work?',
  'NIIT CRM impact?',
  'Contact info?',
];

const AIAssistant = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! I'm Premjeet's AI portfolio twin. Ask me about his 7+ years of backend engineering, RAG/MCP projects, metrics, or how to get in touch.",
      source: 'resume.summary',
    },
  ]);
  const endRef = useRef(null);
  const streamIntervalRef = useRef(null);

  useEffect(() => {
    const onOpen = () => setIsOpen(true);
    window.addEventListener('open-ai-assistant', onOpen);
    return () => {
      window.removeEventListener('open-ai-assistant', onOpen);
      if (streamIntervalRef.current) {
        clearInterval(streamIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const ask = (question) => {
    const clean = question.trim();
    if (!clean || isStreaming) return;

    setInput('');
    const { matches, answer } = retrieveChunks(clean);
    const source = matches[0]?.id || 'resume.summary';

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'assistant', text: '', source },
    ]);

    if (shouldReduceMotion) {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = { role: 'assistant', text: answer, source };
        return copy;
      });
      return;
    }

    if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
    setIsStreaming(true);
    const words = answer.split(' ');
    let idx = 0;
    streamIntervalRef.current = setInterval(() => {
      idx += 2;
      const partial = idx >= words.length ? answer : words.slice(0, idx).join(' ');
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = { role: 'assistant', text: partial, source };
        return copy;
      });
      if (idx >= words.length) {
        clearInterval(streamIntervalRef.current);
        streamIntervalRef.current = null;
        setIsStreaming(false);
      }
    }, 30);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <>
      <button
        type="button"
        className={`ai-fab ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Close AI assistant' : 'Open Ask Premjeet AI assistant'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={20} aria-hidden="true" /> : <Sparkles size={20} aria-hidden="true" />}
        {!isOpen && <span className="ai-fab-label">Ask AI</span>}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.section
            className="ai-drawer glass-panel"
            aria-label="Premjeet AI portfolio assistant"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <header className="ai-drawer-header">
              <div className="ai-header-id">
                <span className="ai-avatar">
                  <Bot size={16} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="ai-title">Premjeet AI Twin</h2>
                  <span className="ai-status mono">RAG · Local Resume Index</span>
                </div>
              </div>
              <button
                type="button"
                className="ai-copy-btn mono"
                onClick={handleCopyEmail}
                aria-label="Copy Premjeet email address"
              >
                {copiedEmail ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                {copiedEmail ? 'Copied' : 'Email'}
              </button>
            </header>

            <div className="ai-messages" role="log" aria-live="polite">
              {messages.map((msg, idx) => (
                <div key={idx} className={`ai-msg ${msg.role}`}>
                  <p>{msg.text}</p>
                  {msg.source && (
                    <span className="ai-source-tag mono">{msg.source}</span>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="ai-chips">
              {STARTER_CHIPS.map((chip) => (
                <button key={chip} type="button" className="ai-chip" onClick={() => ask(chip)}>
                  {chip}
                </button>
              ))}
            </div>

            <form
              className="ai-input-row"
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
            >
              <label htmlFor="ai-assistant-input" className="sr-only">Ask Premjeet AI</label>
              <input
                id="ai-assistant-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, role..."
                className="ai-input"
              />
              <button type="submit" className="ai-send-btn" aria-label="Send question" disabled={isStreaming}>
                <Send size={15} aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
