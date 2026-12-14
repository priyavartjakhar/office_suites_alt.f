import React, { useRef, useEffect, useState } from 'react';
import './styles/heroSection.css';

const HeroSection = () => {
  const videoRef = useRef(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
      videoRef.current.addEventListener('loadeddata', () => {
        setIsVideoLoaded(true);
      });
    }
    setTimeout(() => setIsVisible(true), 500);
  }, []);

  return (
    <section className="hero-section">
      {/* Background Video */}
      <div className="video-container">
        <video
          ref={videoRef}
          className={`bg-video ${isVideoLoaded ? 'loaded' : ''}`}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={require('./assets/images/office_suite.mp4')} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay" />
      </div>

      {/* Breadcrumb */}
      <nav className={`breadcrumb ${isVisible ? 'visible' : ''}`}>
        <a href="https://www.altfcoworking.com/">Home</a> <span>&gt;</span>
        <a href="https://www.altfcoworking.com/workspace-solutions/">Workspace Solutions</a> <span>&gt;</span>
        <a href="https://www.altfcoworking.com/workspace-solutions/private-office/">Private Office</a> <span>&gt;</span>
        <span className="highlight">Office Suite</span>
      </nav>

      {/* Hero Content */}
      <div className="content-overlay">
        <div className="hero-text">
          <h1 className="headline">
            <div className={`line ${isVisible ? 'visible' : ''}`}>
              Private space for your core team
            </div>
          </h1>
          <p className={`subhead ${isVisible ? 'visible' : ''}`}>
            A dedicated cabin for leadership, a team room for operations,<br />
            and the privacy to run your business your way.
          </p>
          <button className="cta-button">Book a Tour</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
