import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Info,
  ShoppingBag,
  Phone,
  User,
  Search,
} from "lucide-react";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      title: "This Week Only",
      subtitle: "WHEELS & TIRES",
      buttonText: "SHOP NOW",
      image: "./images/sample-3.jpg",
      overlay: "rgba(0, 0, 0, 0.4)",
    },
    {
      id: 2,
      title: "Premium Collection",
      subtitle: "LUXURY RIMS",
      buttonText: "EXPLORE",
      image: "./images/sample-1.jpg",
      overlay: "rgba(0, 0, 0, 0.5)",
    },
    {
      id: 3,
      title: "Performance Series",
      subtitle: "RACING WHEELS",
      buttonText: "DISCOVER",
      image: "./images/sample-2.jpg",
      overlay: "rgba(0, 0, 0, 0.4)",
    },
  ];

  const menuItems = [
    { icon: Home, label: "Home", href: "#home" },
    { icon: ShoppingBag, label: "Shop", href: "#shop" },
    { icon: Info, label: "About", href: "#about" },
    { icon: Phone, label: "Contact", href: "#contact" },
    { icon: User, label: "Account", href: "#account" },
  ];

  // Auto-play functionality - runs every 3 seconds regardless of hover
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div>
      {/* Full CSS Styles */}
      <style>{`
        /* Reset and Base Styles */
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        /* Premium Slider Container */
        .premium-slider-container {
          width: 100%;
          max-width: 1900px;
          margin: 0 auto;
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.3);
          background: #000;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
        }

        /* Header Styles */
        .slider-header {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.8) 0%, transparent 100%);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          max-width: 1900px;
          margin: 0 auto;
        }

        .logo {
          display: flex;
          flex-direction: column;
          color: white;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .logo-subtext {
          font-size: 0.7rem;
          font-weight: 300;
          letter-spacing: 3px;
          opacity: 0.8;
        }

        /* Desktop Navigation */
        .desktop-nav {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: white;
          text-decoration: none;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .nav-link:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }

        /* Search Container */
        .search-container {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          color: rgba(255, 255, 255, 0.6);
          z-index: 1;
        }

        .search-input {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          padding: 0.75rem 1rem 0.75rem 2.5rem;
          border-radius: 25px;
          outline: none;
          width: 250px;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .search-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .search-input:focus {
          border-color: rgba(255, 255, 255, 0.5);
          background: rgba(255, 255, 255, 0.15);
          width: 300px;
        }

        /* Slider Wrapper */
        .slider-wrapper {
          position: relative;
          width: 100%;
          height: 700px;
          cursor: grab;
          user-select: none;
        }

        .slider-wrapper:active {
          cursor: grabbing;
        }

        /* Slides Container */
        .slides-container {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: block;
          width: 100%;
          background-size:100% ;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0;
          transform: scale(1.1);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .slide.active {
          opacity: 1;
          transform: scale(1);
        }

        .slide::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.3) 100%);
          transition: background 0.3s ease;
        }

        /* Slide Content */
        .slide-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
          padding: 2rem;
          transform: translateY(30px);
          opacity: 0;
          animation: slideContentIn 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          animation-delay: 0.3s;
        }

        .slide.active .slide-content {
          animation: slideContentIn 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes slideContentIn {
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .slide-title {
          font-size: 2.5rem;
          font-weight: 300;
          margin-bottom: 1rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 0.5s;
          opacity: 0;
        }

        .slide.active .slide-title {
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 0.5s;
        }

        .slide-subtitle {
          font-size: 4rem;
          font-weight: 900;
          margin-bottom: 2rem;
          letter-spacing: 4px;
          text-transform: uppercase;
          background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 0.7s;
          opacity: 0;
        }

        .slide.active .slide-subtitle {
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 0.7s;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
          from {
            opacity: 0;
            transform: translateY(30px);
          }
        }

        /* CTA Button */
        .slide-cta-button {
          position: relative;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: white;
          border: none;
          padding: 18px 48px;
          font-size: 1.1rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          border-radius: 8px;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 25px rgba(220, 38, 38, 0.3);
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 0.9s;
          opacity: 0;
          transform: translateY(30px);
        }

        .slide.active .slide-cta-button {
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 0.9s;
        }

        .slide-cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(220, 38, 38, 0.4);
          background: linear-gradient(135deg, #ef4444, #dc2626);
        }

        .slide-cta-button:active {
          transform: translateY(-1px);
        }

        .button-shine {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          transition: left 0.5s;
        }

        .slide-cta-button:hover .button-shine {
          left: 100%;
        }

        /* Navigation Arrows */
        .nav-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
          visibility: hidden;
          z-index: 10;
        }

        .nav-arrow.visible {
          opacity: 1;
          visibility: visible;
        }

        .nav-arrow-left {
          left: 30px;
          transform: translateY(-50%) translateX(-20px);
        }

        .nav-arrow-left.visible {
          transform: translateY(-50%) translateX(0);
        }

        .nav-arrow-right {
          right: 30px;
          transform: translateY(-50%) translateX(20px);
        }

        .nav-arrow-right.visible {
          transform: translateY(-50%) translateX(0);
        }

        .nav-arrow:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        .nav-arrow:active {
          transform: translateY(-50%) scale(0.95);
        }

        /* Dots Indicator */
        .dots-container {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 12px;
          z-index: 10;
        }

        .dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.5);
          background: transparent;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .dot.active {
          background: white;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.6);
          transform: scale(1.2);
        }

        .dot:hover {
          border-color: white;
          transform: scale(1.1);
        }

        /* Progress Bar */
        .progress-container {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: rgba(255, 255, 255, 0.2);
          overflow: hidden;
        }

        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #dc2626, #ef4444);
          transition: width 0.3s ease;
          position: relative;
        }

        .progress-bar::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          animation: progressShine 2s infinite;
        }

        @keyframes progressShine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        /* Autoplay Toggle */
        .autoplay-toggle {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }

        .autoplay-toggle:hover {
          background: rgba(0, 0, 0, 0.7);
          transform: scale(1.1);
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .slider-wrapper {
            height: 600px;
          }
          
          .header-content {
            padding: 0 1.5rem;
          }
          
          .search-input {
            width: 200px;
          }
          
          .search-input:focus {
            width: 240px;
          }
          
          .slide-title {
            font-size: 2rem;
          }
          
          .slide-subtitle {
            font-size: 3rem;
          }
        }

        @media (max-width: 1024px) {
          .desktop-nav {
            gap: 1.5rem;
          }
          
          .slider-wrapper {
            height: 500px;
          }
          
          .slide-title {
            font-size: 1.8rem;
          }
          
          .slide-subtitle {
            font-size: 2.8rem;
          }
        }

        @media (max-width: 768px) {
          .slider-wrapper {
            height: 450px;
          }
          
          .header-content {
            padding: 0 1rem;
          }
          
          .desktop-nav {
            display: none;
          }
          
          .search-container {
            display: none;
          }
          
          .slide-title {
            font-size: 1.5rem;
            letter-spacing: 1px;
          }
          
          .slide-subtitle {
            font-size: 2.5rem;
            letter-spacing: 2px;
          }
          
          .slide-cta-button {
            padding: 14px 32px;
            font-size: 1rem;
          }
          
          .nav-arrow {
            width: 50px;
            height: 50px;
          }
          
          .nav-arrow-left {
            left: 15px;
          }
          
          .nav-arrow-right {
            right: 15px;
          }
        }

        @media (max-width: 640px) {
          .slider-wrapper {
            height: 400px;
          }
          
          .premium-slider-container {
            border-radius: 12px;
          }
          
          .slide-content {
            padding: 1rem;
          }
          
          .slide-title {
            font-size: 1.3rem;
            margin-bottom: 0.5rem;
          }
          
          .slide-subtitle {
            font-size: 2.2rem;
            margin-bottom: 1.5rem;
          }
          
          .nav-arrow {
            width: 45px;
            height: 45px;
          }
          
          .nav-arrow-left {
            left: 10px;
          }
          
          .nav-arrow-right {
            right: 10px;
          }
        }

        @media (max-width: 480px) {
          .slider-wrapper {
            height: 350px;
          }
          
          .header-content {
            padding: 0 0.75rem;
          }
          
          .logo-text {
            font-size: 1.2rem;
          }
          
          .logo-subtext {
            font-size: 0.6rem;
          }
          
          .slide-content {
            padding: 0.75rem;
          }
          
          .slide-title {
            font-size: 1rem;
            margin-bottom: 0.25rem;
          }
          
          .slide-subtitle {
            font-size: 1.8rem;
            margin-bottom: 1rem;
            letter-spacing: 1px;
          }
          
          .slide-cta-button {
            padding: 12px 24px;
            font-size: 0.9rem;
            letter-spacing: 1px;
          }
          
          .nav-arrow {
            width: 40px;
            height: 40px;
          }
          
          .dots-container {
            bottom: 15px;
          }
          
          .dot {
            width: 10px;
            height: 10px;
          }
        }

        @media (max-width: 360px) {
          .slider-wrapper {
            height: 320px;
          }
          
          .slide-title {
            font-size: 0.9rem;
          }
          
          .slide-subtitle {
            font-size: 1.5rem;
          }
          
          .slide-cta-button {
            padding: 10px 20px;
            font-size: 0.8rem;
          }
          
          .nav-arrow {
            width: 35px;
            height: 35px;
          }
          
          .autoplay-toggle {
            width: 35px;
            height: 35px;
            top: 15px;
            right: 15px;
          }
        }

        /* Large Desktop Screens */
        @media (min-width: 1900px) {
          .slider-wrapper {
            height: 700px;
          }
          
          .slide-title {
            font-size: 2.8rem;
          }
          
          .slide-subtitle {
            font-size: 4.5rem;
          }
          
          .slide-cta-button {
            padding: 20px 56px;
            font-size: 1.2rem;
          }
        }

        /* Hover Effects Enhancement */
        .slider-wrapper:hover .slide::before {
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.2) 100%);
        }

        /* Focus Styles for Accessibility */
        .nav-arrow:focus,
        .dot:focus,
        .slide-cta-button:focus,
        .autoplay-toggle:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }

        .nav-link:focus,
        .search-input:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }
      `}</style>

      <div className="premium-slider-container">
        {/* Header Navigation */}
        <header className="slider-header">
          <div className="header-content">
            <div className="logo">
              <span className="logo-text">PREMIUM</span>
              <span className="logo-subtext">COLLACTION</span>
            </div>
          </div>
        </header>

        {/* Slider Section */}
        <div
          className="slider-wrapper"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation Arrows */}
          <button
            className={`nav-arrow nav-arrow-left ${isHovered ? "visible" : ""}`}
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            className={`nav-arrow nav-arrow-right ${
              isHovered ? "visible" : ""
            }`}
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>

          {/* Slides Container */}
          <div className="slides-container">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`slide ${index === currentSlide ? "active" : ""}`}
                style={{
                  backgroundImage: `linear-gradient(${slide.overlay}, ${slide.overlay}), url(${slide.image})`,
                }}
              >
                <div className="slide-content">
                  <h3 className="slide-title">{slide.title}</h3>
                  <h2 className="slide-subtitle">{slide.subtitle}</h2>
                  <button className="slide-cta-button">
                    {slide.buttonText}
                    <span className="button-shine"></span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Auto-play Control */}
          <button
            className="autoplay-toggle"
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
          >
            {isAutoPlaying ? "⏸" : "▶"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
