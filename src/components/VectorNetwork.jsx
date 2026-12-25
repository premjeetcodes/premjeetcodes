import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Deterministic pseudo-random generator so nodes never jump between renders
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VectorNetwork = ({ nodeCount = 30 }) => {
  const shouldReduceMotion = useReducedMotion();

  const { nodes, edges, pulses } = useMemo(() => {
    const rand = mulberry32(20261226);
    const pts = Array.from({ length: nodeCount }).map((_, i) => ({
      id: i,
      x: 4 + rand() * 92,
      y: 4 + rand() * 92,
      r: 0.45 + rand() * 0.55,
      color: i % 2 === 0 ? 'var(--accent-primary-light)' : 'var(--accent-secondary-light)',
      dur: 2.8 + rand() * 3.2,
      delay: rand() * 2,
    }));

    const lines = [];
    for (let i = 0; i < pts.length; i += 1) {
      for (let j = i + 1; j < pts.length; j += 1) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 24) {
          lines.push({
            id: `${i}-${j}`,
            x1: pts[i].x,
            y1: pts[i].y,
            x2: pts[j].x,
            y2: pts[j].y,
            opacity: (1 - dist / 24) * 0.32,
          });
        }
      }
    }

    // Select a curated subset of edges for glowing data packets
    const selectedPulses = lines
      .filter((_, idx) => idx % 5 === 0)
      .slice(0, 10)
      .map((edge, idx) => ({
        ...edge,
        id: `pulse-${idx}`,
        dur: 3.4 + (idx % 4) * 0.9,
        delay: idx * 0.45,
        color: idx % 2 === 0 ? 'var(--accent-secondary-light)' : 'var(--accent-primary-light)',
      }));

    return { nodes: pts, edges: lines, pulses: selectedPulses };
  }, [nodeCount]);

  return (
    <div
      className="vector-network-layer"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        maskImage: 'radial-gradient(ellipse 85% 75% at 50% 42%, black 30%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 42%, black 30%, transparent 100%)',
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: 0.72 }}
      >
        {edges.map((edge) => (
          <line
            key={edge.id}
            x1={edge.x1}
            y1={edge.y1}
            x2={edge.x2}
            y2={edge.y2}
            stroke="var(--accent-primary-light)"
            strokeWidth="0.11"
            strokeOpacity={edge.opacity}
          />
        ))}

        {!shouldReduceMotion &&
          pulses.map((pulse) => (
            <motion.circle
              key={pulse.id}
              r="0.52"
              fill={pulse.color}
              initial={{ cx: pulse.x1, cy: pulse.y1, opacity: 0 }}
              animate={{
                cx: [pulse.x1, pulse.x2],
                cy: [pulse.y1, pulse.y2],
                opacity: [0, 0.95, 0.95, 0],
              }}
              transition={{
                duration: pulse.dur,
                delay: pulse.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

        {nodes.map((node) =>
          shouldReduceMotion ? (
            <circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.color}
              opacity={0.45}
            />
          ) : (
            <motion.circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.color}
              animate={{
                opacity: [0.28, 0.9, 0.28],
                scale: [0.92, 1.35, 0.92],
              }}
              transition={{
                duration: node.dur,
                delay: node.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            />
          )
        )}
      </svg>
    </div>
  );
};

export default VectorNetwork;
