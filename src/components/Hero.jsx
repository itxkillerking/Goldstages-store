import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      tagline: "Masterful Culinary Craftsmanship",
      title1: "Forged for Utility.",
      title2: "Refined for Life.",
      description: "Explore our curated collection of professional cutlery and rugged outdoor woodcraft blades. Each piece is meticulously hand-forged using high-performance Damascus and cryo-hardened carbon steel, focusing on longevity and daily utility.",
      image: "/images/chef-damascus.png",
      alt: "Goldstags Hand-Forged Damascus Chef Knife",
      isJacket: false
    },
    {
      tagline: "Technical Active Protection",
      title1: "Tailored for Warmth.",
      title2: "Engineered for Adventure.",
      description: "Explore our collection of premium alpine field windbreakers and thermal expedition coats. Engineered with hydro-repellent membranes and flexible thermal lining to shield you in active wilderness preparation.",
      image: "/jackets/WhatsApp Image 2026-05-25 at 7.48.03 PM.jpeg",
      alt: "Goldstags Premium Technical Outdoor Expedition Parka",
      isJacket: true
    },
    {
      tagline: "Vanguard Leather Curation",
      title1: "Crafted for Elegance.",
      title2: "Built for Longevity.",
      description: "Explore our new line of Men's Small Leather Goods. Handcrafted from top-grade vegetable-tanned leather, each wallet and passport case features timeless styling, RFID protection, and robust saddle-stitching.",
      image: "/mens-wallet/IMG-20260613-WA0006.jpg",
      alt: "Goldstags Premium Leather Goods Collection",
      isJacket: false
    }
  ];

  // Auto play slideshow every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleShopNow = () => {
    const gridElement = document.getElementById('product-collection');
    if (gridElement) {
      const headerOffset = 90;
      const elementPosition = gridElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const active = slides[currentSlide];

  return (
    <section className="hero-section" id="home">
      <div className="hero-overlay"></div>
      
      <div className="container hero-container">
        {/* Left Info Column */}
        <div className="hero-content">
          <span className="hero-tagline animate-fade-in" key={`tagline-${currentSlide}`}>
            <Sparkles size={14} style={{ marginRight: '6px', verticalAlign: 'middle', color: 'hsl(var(--amber-gold))' }} />
            {active.tagline}
          </span>
          <h1 className="hero-title animate-fade-in" key={`title-${currentSlide}`}>
            {active.title1}<br />
            {active.title2}
          </h1>
          <p className="hero-description animate-fade-in" key={`desc-${currentSlide}`}>
            {active.description}
          </p>
          <div className="cta-group">
            <button className="btn-primary" onClick={handleShopNow}>
              Explore Collection
            </button>
            <button className="btn-secondary" onClick={() => window.location.hash = '#/categories'}>
              <Compass size={18} style={{ marginRight: '8px' }} />
              View Categories
            </button>
          </div>
        </div>

        {/* Right Visual Column with Slideshow Frame */}
        <div className="hero-visual">
          <div className="hero-circle-glow"></div>
          
          <div className="hero-slider-frame">
            <div className="hero-image-frame animate-fade-in" key={`image-${currentSlide}`}>
              <img 
                src={active.image} 
                alt={active.alt} 
                className="hero-image"
                style={{
                  borderRadius: active.isJacket ? '16px' : '0',
                  objectFit: 'cover'
                }}
              />
            </div>

            {/* Slide Navigation Arrows */}
            <button className="slider-arrow arrow-left" onClick={handlePrevSlide} aria-label="Previous slide">
              <ChevronLeft size={20} />
            </button>
            <button className="slider-arrow arrow-right" onClick={handleNextSlide} aria-label="Next slide">
              <ChevronRight size={20} />
            </button>

            {/* Slide Indicator Dots */}
            <div className="slider-indicators">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  className={`indicator-dot ${currentSlide === idx ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
