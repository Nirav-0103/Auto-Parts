import React, { useState, useEffect, useRef } from "react";

const CategorySlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);

  const categories = [
    {
      id: 1,
      title: "Sale",
      image: "./images/s1.png",
      color: "#e74c3c",
    },
    {
      id: 2,
      title: "Autoparts",
      image: "./images/s2.png",
      color: "#2c3e50",
    },
    {
      id: 3,
      title: "Engine Parts",
      image: "./images/s4.png",
      color: "#c0392b",
    },
    {
      id: 4,
      title: "Exhaust Parts",
      image: "./images/s1.png",
      color: "#e74c3c",
    },
    {
      id: 5,
      title: "Brake Parts",
      image: "./images/s3.png",
      color: "#c0392b",
    },
    {
      id: 6,
      title: "Suspension",
      image: "./images/s3.png",
      color: "#8e44ad",
    },
  ];

  const slidesToShow = 5; // Show 5 cards at once
  const maxSlide = Math.max(0, categories.length - slidesToShow);

  // Auto-slide every 2.5 seconds regardless of hover state
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(intervalRef.current);
  }, [maxSlide]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? maxSlide : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
  };

  return (
    <>
      <style>{`
        .category-slider-container {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 40px 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: white;
        }

        .category-slider-wrapper {
          position: relative;
          overflow: hidden;
          border-radius: 20px;
          background: white;
          padding: 40px 60px;
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0);
          min-height: 360px; /* increased to fit 320px card height plus padding */
        }

        .slider-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.95);
          border: 2px solid #e74c3c;
          border-radius: 8px;
          color: #e74c3c;
          cursor: pointer;
          z-index: 10;
          opacity: 1;
          visibility: visible;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .category-slider-wrapper:hover .slider-nav-btn {
          opacity: 1;
          visibility: visible;
        }

        .slider-nav-btn:hover {
          background: #e74c3c;
          color: white;
          transform: translateY(-50%) scale(1.05);
          box-shadow: 0 6px 20px rgba(231, 76, 60, 0.4);
        }

        .slider-nav-btn svg {
          width: 24px;
          height: 24px;
          width
        }

        .prev-nav {
          left: 10px;
        }

        .next-nav {
          right: 10px;
        }

        .categories-container {
          display: flex;
          transition: transform 0.8s cubic-bezier(0.25, 0.1, 0.25, 1);
          gap: 20px;
          width: 100%;
        }
          // title 
.title-main{
display:block;
position : relative;
}
.title{
  text-align: center;
  margin-bottom: 40px;
  margin-top: 64px;
}  
.title h1 {
  font-size: 52px;
  color: #353535;
  font-weight: 500;
  display: inline-block;
  position: relative;
  margin: 0;

    text-transform: capitalize;
  padding: 0 0 10px;
}
.title h1:before{
  background-color: #c34c53;
  background-image: linear-gradient(to left, #babdc2, #c72028);
  position: absolute;
  content: "";
  top: 50%;
  height: 1px;
  width: 200px;
  display: block;
  left: 104%;
  transform: translate(0, -50%);
}
.title h1:after {
background-color: #c34c53;
  position: absolute;
  background-image: linear-gradient(to right, #babdc2, #c72028);
  content: "";
  top: 50%;
  height: 1px;
  width: 200px;
  display: block;
  right: 104%;
  transform: translate(0, -50%);
}


 /* Set each card width and height to image size + gap consideration */
        .category-card {
          flex: 0 0 210px;
          position: relative;
          border-radius: 15px;
          overflow: hidden;
          width: 100%;
          cursor: pointer;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          background: #000;
          height: 320px;
          max-width: 210px;
        }

        .category-card:hover {
          transform: translateY(-12px) scale(1.03);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
        }

        .category-image-container {
          position: relative;
          width: 100%;
          height: 100%;
          display: block;
          overflow: hidden;
        }

        .category-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: all 0.6s ease;
          filter: brightness(1) contrast(1.2) saturate(1.1);
        }

        .category-card:hover .category-image {
          transform: scale(1.15);
          filter: brightness(0.4) contrast(1.3) saturate(1.3);
        }

        .category-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(0, 0, 0, 0.4) 0%,
            rgba(0, 0, 0, 0.8) 100%
          );
          transition: all 0.4s ease;
        }

        .category-card:hover .category-overlay {
          background: linear-gradient(
            135deg,
            rgba(0, 0, 0, 0.6) 0%,
            rgba(0, 0, 0, 0.9) 100%
          );
        }

        .view-more-btn {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          padding: 12px 28px;
          background: #e74c3c;
          color: white;
          border: none;
          border-radius: 25px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          box-shadow: 0 4px 15px rgba(231, 76, 60, 0.4);
          z-index: 10;
        }

        .category-card:hover .view-more-btn {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, -50%) scale(1);
        }

        .view-more-btn:hover {
          transform: translate(-50%, -50%) scale(1.05);
          background: #c0392b;
          box-shadow: 0 6px 20px rgba(192, 57, 43, 0.5);
        }

        .category-title {
          position: absolute;
          bottom: 20px;
          left: 20px;
          right: 20px;
          font-size: 1.4rem;
          font-weight: 700;
          color: white;
          margin: 0;
          text-align: left;
          text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.8);
          transition: all 0.4s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
          z-index: 5;
        }

        .category-card:hover .category-title {
          transform: translateY(-5px);
          color: #fff;
          text-shadow: 2px 2px 12px rgba(0, 0, 0, 1);
        }

        .premium-accent {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 8px;
          height: 8px;
          background: #e74c3c;
          border-radius: 50%;
          box-shadow: 0 0 15px rgba(231, 76, 60, 0.6);
          animation: pulse 2s infinite;
          z-index: 6;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
          100% { transform: scale(1); opacity: 1; }
        }

        .category-card:hover .premium-accent {
          background: #fff;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
        }

        .slider-indicators {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 40px;
        }

        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          transition: all 0.4s ease;
          border: 2px solid transparent;
        }

        .indicator.active {
          background: #e74c3c;
          transform: scale(1.3);
          border-color: rgba(231, 76, 60, 0.3);
          box-shadow: 0 0 15px rgba(231, 76, 60, 0.5);
        }

        .indicator:hover {
          background: rgba(255, 255, 255, 0.6);
          transform: scale(1.2);
        }

      

        .category-slider-wrapper:hover .progress-bar {
          animation-play-state: running; /* keep running always */
        }

        @keyframes slideProgress {
          0% { width: 0%; }
          100% { width: 100%; }
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .category-card {
            flex: 0 0 170px;
            height: 260px;
          }
        }

        @media (max-width: 768px) {
          .category-slider-container {
            padding: 20px 15px;
          }
          
          .category-card {
            flex: 0 0 120px;
            height: 190px;
          }
          
          .categories-container {
            gap: 10px;
          }
          
          .category-slider-wrapper {
            padding: 20px;
          }
          
          .category-title {
            font-size: 1.1rem;
            bottom: 12px;
            left: 12px;
            right: 12px;
          }

          .slider-nav-btn {
            width: 50px;
            height: 50px;
          }
        }

        @media (max-width: 480px) {
          .category-card {
            flex: 0 0 calc(50% - 8px);
            height: 140px;
          }
          
          .categories-container {
            gap: 8px;
          }
          
          .slider-nav-btn {
            width: 45px;
            height: 45px;
          }
          
          .slider-nav-btn svg {
            width: 20px;
            height: 20px;
          }
          
          .prev-nav {
            left: -25px;
          }
          
          .next-nav {
            right: -25px;
          }

          .category-title {
            font-size: 1rem;
            bottom: 10px;
            left: 10px;
            right: 10px;
          }
        }

        /* Premium Glow Effect */
        .category-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          opacity: 0;
          transition: opacity 0.5s ease;
          z-index: 2;
        }

        .category-card:hover::before {
          opacity: 1;
        }
      `}</style>
      <div className="title-main">
        <div className="container">
          <div className="title">
            <h1>shop by category</h1>
          </div>
        </div>
      </div>
      <div className="category-slider-container">
        <div className="category-slider-wrapper" ref={sliderRef}>
          {/* Navigation Buttons */}
          <button
            className="slider-nav-btn prev-nav"
            onClick={handlePrevSlide}
            aria-label="Previous categories"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
          </button>

          <button
            className="slider-nav-btn next-nav"
            onClick={handleNextSlide}
            aria-label="Next categories"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </svg>
          </button>

          {/* Categories Container */}
          <div
            className="categories-container"
            style={{
              // translateX by currentSlide * card width + gap (gap ~20px handled since flex gap)
              transform: `translateX(-${currentSlide * (210 + 20)}px)`,
            }}
          >
            {categories.map((category, index) => (
              <div key={category.id} className="category-card">
                <div className="category-image-container">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="category-image"
                  />
                  <div className="category-overlay"></div>

                  {/* Premium accent dot */}
                  <div className="premium-accent"></div>

                  {/* View More Button */}
                  <button
                    className="view-more-btn"
                    style={{ backgroundColor: category.color }}
                  >
                    <a href="#" style={{ color: "white" }}>
                      View More
                    </a>
                  </button>

                  {/* Title overlaid on image */}
                  <h3 className="category-title">{category.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default CategorySlider;
