import React, { useState, useEffect } from 'react';
import './Slideshow.css';

const Slideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { 
      src: '/deltacube.png', 
      title: 'Innovate Transform Accelerate',
      subtitle: 'Your trusted global partner for Digital Innovation & Talent Acceleration.',
      subtitle2: 'AI-powered solutions for the future of business.'
    },
    { 
      src: '/dettacube.png', 
      title: 'Ideate Adapt Thrive',
      subtitle: 'Your partner for Digital Innovation & Human Capital Enhancement'
    },
    { 
      src: '/dletacube.png', 
      title: 'Envision Evolve Excel',
      subtitle: 'Your trusted guide for Digital Reinvention & Workforce Acceleration'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="slideshow-container">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.src})` }}
        >
          <div className="slide-overlay">
            <h1>{slide.title}</h1>
            <p>{slide.subtitle}</p>
            {slide.subtitle2 && <p>{slide.subtitle2}</p>}
            <button className="cta-button">Let's Collaborate</button>
          </div>
        </div>
      ))}
      
      <button className="prev" onClick={prevSlide}>‹</button>
      <button className="next" onClick={nextSlide}>›</button>
      
      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Slideshow;
