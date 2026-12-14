// src/components/ExploreOtherSolutions.jsx
import React from 'react';
import './styles/exploreOtherSolutions.css';
import { FaUsers, FaBuilding } from 'react-icons/fa';

const options = [
  {
    title: 'Director Cabin',
    description: 'For independent professionals and founders',
    icon: <FaUsers className="eos-icon" />,
    link: 'https://www.altfcoworking.com/workspace-solutions/private-office/director-cabins/', // ✅ Add actual route or URL
  },
  {
    title: 'Private Team Room',
    description: 'For focused teams of two to twenty',
    icon: <FaBuilding className="eos-icon" />,
    link: 'https://www.altfcoworking.com/workspace-solutions/private-office/team-rooms/', // ✅ Add actual route or URL
  },
];

const ExploreOtherSolutions = () => {
  return (
    <section className="eos-section">
      <div className="eos-container">
        <h2 className="eos-title">Not what you’re looking for?</h2>
        <p className="eos-subtext">See our other formats:</p>
        <div className="eos-grid">
          {options.map((option, index) => (
            <div className="eos-card" key={index}>
              <div className="eos-icon-wrapper">{option.icon}</div>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
              <a href={option.link} className="eos-link">
                Learn More <span className="arrow">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreOtherSolutions;
