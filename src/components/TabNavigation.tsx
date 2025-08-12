'use client';

import React, { useState } from 'react';

interface TabNavigationProps {
  tabs: {
    id: string;
    label: string;
    content: React.ReactNode;
  }[];
}

export default function TabNavigation({ tabs }: TabNavigationProps) {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
  };

  return (
    <div className="solutions-features-section">
      <div className="container-fluid px-7" data-aos="fade-up">
        <div className="nav-tabs">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              className={`btn-default-red nav-tab${index + 1} ${index === activeTab ? 'active' : ''}`}
              onClick={() => handleTabClick(index)}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        <div className="nav-tabs-content">
          {tabs.map((tab, index) => (
            <div
              key={tab.id}
              className={`tab tab${index + 1} ${index === activeTab ? 'active' : ''}`}
            >
              {tab.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 