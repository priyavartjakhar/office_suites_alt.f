import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaPlay, FaPause } from 'react-icons/fa';
import './styles/imageGallery.css';

// ✅ Import images locally
import img1 from './assets/images/img1.png';
import img2 from './assets/images/826A6423.jpg';
import img3 from './assets/images/826A6764.jpg';
import img4 from './assets/images/ALT-F_-214.png';
import img5 from './assets/images/suites2.png';

const ImageGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // ✅ Store imported images here
  const images = [
    { url: img1 },
    { url: img2 },
    { url: img3 },
    { url: img4 },
    { url: img5 }
  ];

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length]);

  const goToSlide = (index) => setCurrentIndex(index);
  const goToPrevious = () =>
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  const goToNext = () =>
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  const toggleAutoPlay = () => setIsAutoPlaying(!isAutoPlaying);

  return (
    <section className="carousel-section">
      <div className="carousel-container">
        <div className="carousel-header">
          <h2 className="carousel-title">
            Explore Our <span className="title-highlight">Space</span>
          </h2>
        </div>

        <div className="carousel-wrapper">
          <div className="image-container">
            <img 
              src={images[currentIndex].url} 
              alt={images[currentIndex].title}
              className="main-image"
            />
            <div className="image-overlay">
              <h3 className="image-title">{images[currentIndex].title}</h3>
              <p className="image-description">{images[currentIndex].description}</p>
            </div>

            <button className="nav-button prev-button" onClick={goToPrevious}>
              <FaChevronLeft />
            </button>
            <button className="nav-button next-button" onClick={goToNext}>
              <FaChevronRight />
            </button>
            <button className="play-button" onClick={toggleAutoPlay}>
              {isAutoPlaying ? <FaPause /> : <FaPlay />}
            </button>
          </div>

          <div className="thumbnail-container">
            {images.map((image, index) => (
              <div
                key={index}
                className={`thumbnail ${index === currentIndex ? 'active-thumbnail' : ''}`}
                onClick={() => goToSlide(index)}
              >
                <img 
                  src={image.url} 
                  alt={image.title}
                  className="thumbnail-image"
                />
                {index === currentIndex && <div className="active-indicator" />}
              </div>
            ))}
          </div>

          <div className="dot-container">
            {images.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentIndex ? 'active-dot' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;
