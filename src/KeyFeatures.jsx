import React, { useState, useEffect } from 'react';
import {
  FaLock,
  FaWifi,
  FaUsers,
  FaShieldAlt,
  FaPalette,
  FaCoffee,
  FaHandsHelping,
  FaUserTie
} from 'react-icons/fa';
import './styles/keyFeatures.css';

const features = [
  {
    icon: <FaUserTie />,
    text: "Private Director Cabin for focused leadership"
  },
  {
    icon: <FaUsers />,
    text: "Team Room for collaborative work"
  },
  {
    icon: <FaLock />,
    text: "Internal lockable layout",
  },
  {
    icon: <FaShieldAlt />,
    text: "Access-controlled entry for added security"
  },
  {
    icon: <FaPalette />,
    text: "Private branding options inside the suite"
  },
  {
    icon: <FaWifi />,
    text: "Fast Wi-Fi and IT setup across all rooms"
  },
  {
    icon: <FaCoffee />,
    text: "Shared access to lounge, café, and meeting areas"
  },
  {
    icon: <FaHandsHelping />,
    text: "Daily cleaning, utilities, and admin support included"
  },
];

const KeyFeatures = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="key-features-section">
      <div className="key-features-wrapper">
        <div className={`key-features-header ${isVisible ? 'show' : ''}`}>
          <h2><span>Your team</span> deserves better than borrowed space</h2>
        </div>

        <div className="key-features-grid">
          {features.map((feature, i) => (
            <div
              className={`feature-card ${isVisible ? 'reveal' : ''}`}
              style={{ transitionDelay: `${i * 100}ms` }}
              key={i}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h4>{feature.title}</h4>
              {feature.text && <p>{feature.text}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;