import React, { useState, useEffect } from 'react';
import { FaUserTie, FaFileSignature } from 'react-icons/fa';
import { BsBuildingFillAdd } from "react-icons/bs";
import { MdSignalWifiStatusbarConnectedNoInternet2 } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import './styles/bestSuitedFor.css';

import suites1 from './assets/images/suites1.jpg';
import suites2 from './assets/images/suites2.png';
import suites3 from './assets/images/suites3.png';
import suites4 from './assets/images/suites4.png';
import suites5 from './assets/images/suites5.png';
import suites6 from './assets/images/suites6.png';
import suites7 from './assets/images/suites7.png';

const features = [
  {
    icon: <FaUserTie />,
    title: "Founders who lead from the front but need quiet to think",
    color: "#e15252"
  },
  {
    icon: <BsBuildingFillAdd />,
    title: "Companies expanding into new cities who need a plug-and-play headquarters",
    color: "#ac875c"
  },
  {
    icon: <MdSignalWifiStatusbarConnectedNoInternet2 />,
    title: "Businesses done with sharing meeting rooms and scrambling for Wi-Fi",
    color: "#ac875c"
  },
  {
    icon: <FaFileSignature />,
    title: "Startups looking for a serious workspace without a 3-year lease",
    color: "#e15252"
  }
];

const collageImages = [
  suites1, suites2, suites3, suites4, suites5, suites6, suites7
];

const BestSuitedFor = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openModal = (index) => {
    setActiveIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? collageImages.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === collageImages.length - 1 ? 0 : prev + 1));
  };

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  return (
    <section className="bsofs-wrapper" aria-labelledby="bsofs-heading">
      <div className="bsofs-container">
        
        {/* LEFT: Title + Features */}
        <div className="bsofs-left-content">
          <div className="bsofs-title-section">
            {/* Title intentionally broken into two lines for readability on small screens */}
            <h1 className="bsofs-title" id="bsofs-heading">
              Built for <span className="bsofs-gradient-text">growing teams</span><span className="bsofs-title-break"> </span>
              <br className="bsofs-title-br" />
              that need <span className="bsofs-gradient-text">structure</span> not chaos
            </h1>
          </div>

          {/* Mobile-only subtext displayed above feature cards (hidden on desktop via CSS) */}
          <div className="bsofs-subtext">Perfect for:</div>

          <div className="bsofs-features-grid" role="list">
            {/* Desktop central hub (will be hidden on small screens via CSS) */}
            <div className="bsofs-central-hub" aria-hidden="true">
              <span className="bsofs-hub-text">PERFECT FOR</span>
            </div>

            {features.map((feature, index) => (
              <div
                key={index}
                className="bsofs-feature-card"
                role="listitem"
                style={{
                  backgroundColor: `${feature.color}10`,
                  borderColor: feature.color,
                }}
              >
                <div className="bsofs-feature-icon" style={{ color: feature.color }}>
                  {feature.icon}
                </div>
                <h3 className="bsofs-feature-title">{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Collage */}
        <div className="bsofs-right-collage" aria-hidden={false}>
          <div className="bsofs-collage-container">
            
            {/* Desktop/Tablet layout (hidden on small screens via CSS) */}
            <div className="bsofs-top-image" onClick={() => openModal(0)} role="button" tabIndex={0} aria-label="Open image 1">
              <img src={collageImages[0]} alt="Workspace top" className="bsofs-image" />
            </div>

            <div className="bsofs-middle-row">
              <div className="bsofs-portrait-image" onClick={() => openModal(1)} role="button" tabIndex={0} aria-label="Open image 2">
                <img src={collageImages[1]} alt="Workspace portrait" className="bsofs-image" />
              </div>
              <div className="bsofs-landscape-small" onClick={() => openModal(2)} role="button" tabIndex={0} aria-label="Open image 3">
                <img src={collageImages[2]} alt="Workspace landscape" className="bsofs-image" />
              </div>
            </div>

            <div className="bsofs-bottom-row">
              {collageImages.slice(3).map((img, idx) => (
                <div
                  key={idx}
                  className="bsofs-square-image"
                  onClick={() => openModal(idx + 3)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open image ${idx + 4}`}
                >
                  <img src={img} alt={`Workspace ${idx + 4}`} className="bsofs-image" />
                </div>
              ))}
            </div>

            {/* Mobile-only 2x2 grid (shows first 4 images). Display controlled in CSS */}
            <div className="bsofs-grid-4" aria-hidden="false">
              {collageImages.slice(0, 4).map((img, idx) => (
                <div
                  key={idx}
                  className="bsofs-grid-item"
                  onClick={() => openModal(idx)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open image ${idx + 1}`}
                >
                  <img src={img} alt={`Workspace ${idx + 1}`} className="bsofs-image" />
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="bsofs-fullscreen-modal"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${activeIndex + 1} preview`}
        >
          <div
            className="bsofs-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="bsofs-modal-close"
              onClick={closeModal}
              aria-label="Close preview"
            >
              <IoMdClose size={22} />
            </button>

            <button
              className="bsofs-modal-nav prev"
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              aria-label="Previous image"
            >
              <IoChevronBack size={24} />
            </button>

            <div className="bsofs-modal-image-container">
              <img
                src={collageImages[activeIndex]}
                alt={`Preview ${activeIndex + 1}`}
                className="bsofs-modal-image"
              />
            </div>

            <button
              className="bsofs-modal-nav next"
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              aria-label="Next image"
            >
              <IoChevronForward size={24} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default BestSuitedFor;
