import React from 'react';
import './AnimatedBlocks.css';

const AnimatedBlocks = ({ variant = 1 }) => {
  return (
    <div className={`animated-blocks-container variant-${variant}`}>
      <div className="block block-1 shape-square"></div>
      <div className="block block-2 shape-circle"></div>
      <div className="block block-3 shape-square"></div>
      <div className="block block-4 shape-circle"></div>
      {/* <div className="block block-5 shape-star"></div> */}
      {/* <div className="block block-6 shape-square"></div> */}
    </div>
  );
};

export default AnimatedBlocks;
