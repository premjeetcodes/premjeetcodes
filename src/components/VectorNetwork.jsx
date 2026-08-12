import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const VectorNetwork = () => {
  // Generate random nodes to form a neural network
  const nodes = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      color: Math.random() > 0.5 ? 'var(--accent-blue)' : 'var(--accent-orange)',
      duration: Math.random() * 3 + 2
    }));
  }, []);

  // Connect nodes if they are within a certain distance
  const edges = useMemo(() => {
    const lines = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // If distance is less than 20 units (percentage based), draw a line
        if (dist < 20) {
          lines.push({
            id: `${i}-${j}`,
            x1: nodes[i].x,
            y1: nodes[i].y,
            x2: nodes[j].x,
            y2: nodes[j].y,
            opacity: (1 - dist / 20) * 0.4
          });
        }
      }
    }
    return lines;
  }, [nodes]);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', zIndex: 0, opacity: 0.6 }}>
      {/* Background gradients to give depth */}
      <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: '50%', height: '50%', background: 'var(--accent-blue)', filter: 'blur(100px)', opacity: 'var(--bg-gradient-opacity)', borderRadius: '50%' }}></div>
      <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '50%', height: '50%', background: 'var(--accent-orange)', filter: 'blur(100px)', opacity: 'var(--bg-gradient-opacity)', borderRadius: '50%' }}></div>
      
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {edges.map(edge => (
          <line 
            key={edge.id}
            x1={`${edge.x1}%`} 
            y1={`${edge.y1}%`} 
            x2={`${edge.x2}%`} 
            y2={`${edge.y2}%`} 
            stroke="var(--accent-blue-light)" 
            strokeWidth="0.1"
            strokeOpacity={edge.opacity}
          />
        ))}
        {nodes.map(node => (
          <motion.circle 
            key={node.id}
            cx={`${node.x}%`} 
            cy={`${node.y}%`} 
            r={node.size / 2}
            fill={node.color}
            initial={{ opacity: 0.3 }}
            animate={{ 
              opacity: [0.2, 0.8, 0.2],
              r: [node.size/2, node.size, node.size/2]
            }}
            transition={{ 
              duration: node.duration, 
              repeat: Infinity, 
              ease: 'easeInOut' 
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default VectorNetwork;
