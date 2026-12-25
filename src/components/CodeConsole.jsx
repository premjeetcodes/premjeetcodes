import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Copy, Check, RotateCcw, Sparkles, Code2, Cpu } from 'lucide-react';
import './CodeConsole.css';

const SNIPPETS = [
  {
    id: 'arch',
    label: 'pipeline.svg',
    kind: 'diagram',
  },
  {
    id: 'rag',
    label: 'ragPipeline.ts',
    kind: 'code',
    lang: 'TypeScript',
    code: `// Enterprise RAG + WebSocket Token Stream
export async function queryKnowledge(prompt: string, ws: Socket) {
  const embedding = await embed(prompt);
  const cached = await redis.get(\`emb:\${hash(prompt)}\`);
  if (cached) return streamTokens(ws, cached);

  const matches = await pinecone.index('docs').query({
    vector: embedding,
    topK: 4,
    includeMetadata: true,
  });

  const answer = await llm.stream({ context: matches, prompt });
  for await (const token of answer) ws.emit('token', token);
}`,
  },
  {
    id: 'mcp',
    label: 'McpPanel.php',
    kind: 'code',
    lang: 'PHP / Laravel',
    code: `<?php
// MCP Natural-Language CRM Action Dispatcher
final class McpActionExecutor {
    public function execute(string $tool, array $args): array
    {
        return match ($tool) {
            'lead.pipeline.move' => $this->crm->moveLead($args),
            'cxp.analytics.run'  => $this->elastic->queryLogs($args),
            'bulk.ingest.queue'  => $this->queue->dispatch($args),
            default => throw new InvalidToolException($tool),
        };
    }
}`,
  },
  {
    id: 'stream',
    label: 'marketFeed.ts',
    kind: 'code',
    lang: 'Node.js / Socket.IO',
    code: `// Low-Latency Trading Quote Propagation
kiteTicker.on('ticks', async (ticks) => {
  const pipeline = redis.multi();
  for (const tick of ticks) {
    pipeline.hset(\`quote:\${tick.token}\`, 'ltp', tick.lastPrice);
    io.to(\`sym:\${tick.token}\`).emit('quote', tick);
  }
  await pipeline.exec(); // -30% API latency via Redis layer
});`,
  },
];

function renderHighlightedLine(line) {
  if (line.trim().startsWith('//') || line.trim() === '<?php') {
    return <span className="tok-comment">{line}</span>;
  }

  const parts = line.split(
    /(\b(?:export|async|function|const|await|return|if|for|of|final|class|public|match|default|throw|new|string|array)\b|'[^']*'|`[^`]*`|\d+%?)/g
  );
  return parts.map((part, idx) => {
    if (
      /^(?:export|async|function|const|await|return|if|for|of|final|class|public|match|default|throw|new|string|array)$/.test(
        part
      )
    ) {
      return (
        <span key={idx} className="tok-kw">
          {part}
        </span>
      );
    }
    if (/^('[^']*'|`[^`]*`)$/.test(part)) {
      return (
        <span key={idx} className="tok-str">
          {part}
        </span>
      );
    }
    if (/^\d+%?$/.test(part)) {
      return (
        <span key={idx} className="tok-num">
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Geometrically exact centered nodes: box width = 128, height = 48
const BOX_W = 128;
const BOX_H = 48;

const AnimatedArchDiagram = () => {
  const shouldReduceMotion = useReducedMotion();

  const nodes = [
    { cx: 88, cy: 52, label: 'Client Prompt', sub: 'REST · Socket.IO', color: 'var(--accent-secondary-light)' },
    { cx: 312, cy: 52, label: 'MCP & RAG Router', sub: 'Node · Laravel', color: 'var(--accent-primary-light)' },
    { cx: 88, cy: 146, label: 'Pinecone + Redis', sub: 'Vectors · Cache', color: 'var(--accent-secondary-light)' },
    { cx: 312, cy: 146, label: 'LLM Token Stream', sub: 'OpenAI · Claude · Vapi', color: 'var(--accent-emerald)' },
  ];

  // Paths connect cleanly to exact box edges (cx ± BOX_W/2, cy ± BOX_H/2)
  const paths = [
    { d: `M ${88 + BOX_W / 2} 52 L ${312 - BOX_W / 2} 52`, delay: 0, color: 'var(--accent-secondary-light)' },
    { d: `M ${312 - BOX_W / 2} 62 L ${88 + BOX_W / 2} 136`, delay: 0.65, color: 'var(--accent-primary-light)' },
    { d: `M ${88 + BOX_W / 2} 146 L ${312 - BOX_W / 2} 146`, delay: 1.3, color: 'var(--accent-secondary-light)' },
    { d: `M 312 ${52 + BOX_H / 2} L 312 ${146 - BOX_H / 2}`, delay: 1.95, color: 'var(--accent-emerald)' },
  ];

  return (
    <div className="arch-svg-wrap">
      <svg
        viewBox="0 0 400 212"
        className="arch-svg"
        role="img"
        aria-label="Animated AI backend architecture flow diagram"
      >
        <defs>
          <filter id="glow-dot" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern id="mini-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.8" fill="rgba(148,163,184,0.22)" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="400" height="212" fill="url(#mini-grid)" rx="10" />

        {/* Connection Paths */}
        {paths.map((p, idx) => (
          <g key={idx}>
            <path
              d={p.d}
              stroke="rgba(148,163,184,0.36)"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              fill="none"
            />
            {!shouldReduceMotion && (
              <circle r="3.6" fill={p.color} filter="url(#glow-dot)">
                <animateMotion dur="2.6s" begin={`${p.delay}s`} repeatCount="indefinite" path={p.d} />
              </circle>
            )}
          </g>
        ))}

        {/* Centered Nodes */}
        {nodes.map((node, idx) => {
          const x = node.cx - BOX_W / 2;
          const y = node.cy - BOX_H / 2;
          return (
            <motion.g
              key={node.label}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
            >
              <rect
                x={x}
                y={y}
                width={BOX_W}
                height={BOX_H}
                rx="10"
                fill="var(--bg-secondary)"
                stroke={node.color}
                strokeOpacity="0.7"
                strokeWidth="1.3"
              />
              <circle cx={x + 14} cy={y + 18} r="3.4" fill={node.color} />
              <text
                x={x + 24}
                y={y + 21.5}
                fill="var(--text-primary)"
                fontSize="9.8"
                fontWeight="600"
                fontFamily="var(--font-body)"
              >
                {node.label}
              </text>
              <text
                x={x + 14}
                y={y + 36}
                fill="var(--text-muted)"
                fontSize="7.5"
                fontFamily="var(--font-mono)"
              >
                {node.sub}
              </text>
            </motion.g>
          );
        })}

        {/* Status badge bottom-left */}
        <g>
          <rect
            x="24"
            y="182"
            width="186"
            height="20"
            rx="10"
            fill="var(--bg-tertiary)"
            stroke="var(--border-color)"
          />
          <circle cx="36" cy="192" r="3" fill="var(--accent-emerald)" />
          <text
            x="45"
            y="195.5"
            fill="var(--text-secondary)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            p95 latency: &lt; 180ms · cached
          </text>
        </g>
      </svg>
    </div>
  );
};

const CodeConsole = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState('arch');
  const [typedLen, setTypedLen] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const active = SNIPPETS.find((s) => s.id === activeId) || SNIPPETS[0];

  useEffect(() => {
    if (active.kind !== 'code') return;
    if (shouldReduceMotion) {
      setTypedLen(active.code.length);
      return;
    }

    setTypedLen(0);
    const total = active.code.length;
    let i = 0;
    const step = 6;
    const timer = setInterval(() => {
      i += step;
      if (i >= total) {
        setTypedLen(total);
        clearInterval(timer);
      } else {
        setTypedLen(i);
      }
    }, 18);

    return () => clearInterval(timer);
  }, [active, replayKey, shouldReduceMotion]);

  const handleCopy = async () => {
    if (!active.code) return;
    try {
      await navigator.clipboard.writeText(active.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const visibleCode = active.code ? active.code.slice(0, typedLen) : '';
  const isTyping = active.kind === 'code' && typedLen < active.code.length;

  return (
    <div className="code-console glass-panel" aria-label="Interactive AI architecture and code console">
      <div className="console-topbar">
        <div className="console-dots" aria-hidden="true">
          <span className="cdot red" />
          <span className="cdot yellow" />
          <span className="cdot green" />
        </div>

        <div className="console-tabs" role="tablist" aria-label="Code and architecture previews">
          {SNIPPETS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeId === tab.id}
              className={`console-tab mono ${activeId === tab.id ? 'active' : ''}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.kind === 'diagram' ? <Cpu size={12} aria-hidden="true" /> : <Code2 size={12} aria-hidden="true" />}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="console-body">
        {active.kind === 'diagram' ? (
          <AnimatedArchDiagram />
        ) : (
          <div className="code-pane">
            <div className="code-toolbar">
              <span className="code-lang mono">
                <Sparkles size={12} aria-hidden="true" /> {active.lang}
              </span>
              <div className="code-toolbar-actions">
                <button
                  type="button"
                  className="code-action-btn mono"
                  onClick={() => setReplayKey((k) => k + 1)}
                  aria-label="Replay typing animation"
                >
                  <RotateCcw size={12} aria-hidden="true" /> Replay
                </button>
                <button
                  type="button"
                  className="code-action-btn mono"
                  onClick={handleCopy}
                  aria-label="Copy code snippet"
                >
                  {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
            <pre className="code-pre mono">
              <code>
                {visibleCode.split('\n').map((line, idx) => (
                  <div key={idx} className="code-line">
                    <span className="line-num" aria-hidden="true">{idx + 1}</span>
                    <span className="line-content">{renderHighlightedLine(line)}</span>
                  </div>
                ))}
                {isTyping && <span className="typing-caret" aria-hidden="true" />}
              </code>
            </pre>
          </div>
        )}
      </div>

      <div className="console-footer mono">
        <span className="status-chip">
          <span className="live-dot" aria-hidden="true" />
          production_ready
        </span>
        <span className="footer-hint">click tabs to inspect live patterns</span>
      </div>
    </div>
  );
};

export default CodeConsole;
