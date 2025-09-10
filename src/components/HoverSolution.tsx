'use client';

import React, { useState } from 'react';
import { sanitizeHTML } from '@/lib/sanitize';

interface Benefit {
  id: number;
  title: string;
  description: string;
}

interface HoverSolutionProps {
  benefits: Benefit[];
}

export default function HoverSolution({ benefits }: HoverSolutionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleMouseEnter = (index: number) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    // Keep the last hovered item active when mouse leaves
    // This maintains the last hovered state
  };

  return (
    <ul className="list-unstyled hover-solution">
      {benefits.map((benefit, index) => (
        <li 
          key={benefit.id} 
          className={index === activeIndex ? 'active' : ''}
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="content-box">
            <h3>{benefit.title}</h3>
            <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(benefit.description) }} />
          </div>
          <div className="overlay">
            <div className="content-img">
              <img src={`/assets/img/solution/how${index + 4}.png`} className="img-fluid" alt="overlay" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
} 