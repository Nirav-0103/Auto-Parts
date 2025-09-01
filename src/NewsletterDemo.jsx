import React, { useState } from "react";
import { X } from "lucide-react";

const NewsletterPopup = ({ defaultVisible = true }) => {
  const [isVisible, setIsVisible] = useState(defaultVisible);
  const [email, setEmail] = useState("");
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async () => {
    setErrors({});

    if (!email) {
      setErrors({ email: "Email is required" });
      return;
    }

    if (!validateEmail(email)) {
      setErrors({ email: "Please enter a valid email address" });
      return;
    }

    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Newsletter subscription:", { email, dontShowAgain });

    setIsSubmitting(false);
    setEmail("");
    setIsVisible(false); // close after success
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      setIsVisible(false);
    }
  };

  if (!isVisible) return null;

  return (
    <>
       <style jsx>{`
        /* Keyframes */
        @keyframes popup-entrance {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.9);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes shake-error {
          0%, 100% { 
            transform: translateX(0); 
          }
          10%, 30%, 50%, 70%, 90% { 
            transform: translateX(-2px); 
          }
          20%, 40%, 60%, 80% { 
            transform: translateX(2px); 
          }
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        /* Backdrop */
        .newsletter-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: fade-in 0.3s ease-out;
          padding-top: 8rem;
        }

        /* Popup Container */
        .newsletter-popup {
          position: relative;
          background-color: white;
          border-radius: 1rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          max-width: 42rem;
          width: 100%;
          margin: 0 1rem;
          overflow: hidden;
          transform: translateY(0) scale(1);
          transition: all 0.5s ease;
          animation: popup-entrance 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          z-index: 51;
        }

        /* Close Button - FIXED */
        .newsletter-close-btn {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          z-index: 100; /* Higher z-index */
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          background-color: #f8f9fa;
          border: 2px solid #e9ecef;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          pointer-events: auto; /* Ensure it receives clicks */
        }

        .newsletter-close-btn:hover {
          background-color: #dc2626;
          color: white;
          border-color: #dc2626;
          transform: scale(1.1);
          box-shadow: 0 6px 20px rgba(220, 38, 38, 0.3);
        }

        .close-icon {
          transition: transform 0.3s ease;
          pointer-events: none; /* Prevent icon from blocking clicks */
        }

        .newsletter-close-btn:hover .close-icon {
          transform: rotate(90deg);
        }

        /* Background Pattern - FIXED */
        .background-pattern {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          opacity: 0.05;
          pointer-events: none; /* Prevent from blocking clicks */
          z-index: 1;
        }

        .pattern-circle-1 {
          position: absolute;
          top: 0;
          left: 0;
          width: 8rem;
          height: 8rem;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          border-radius: 50%;
          transform: translate(-4rem, -4rem);
        }

        .pattern-circle-2 {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 6rem;
          height: 6rem;
          background: linear-gradient(315deg, #000000, #374151);
          border-radius: 50%;
          transform: translate(3rem, 3rem);
        }

        /* Content */
        .newsletter-content {
          position: relative;
          padding: 4rem 4rem 2rem 4rem;
          text-align: center;
          z-index: 2;
        }

        /* Header */
        .newsletter-header {
          margin-bottom: 2.5rem;
        }

        .header-title {
          margin-bottom: 1rem;
        }

        .title {
          font-size: 2.25rem;
          font-weight: bold;
          color: #111827;
          margin: 0 0 0.75rem 0;
          letter-spacing: -0.025em;
        }

        .title-underline {
          width: 5rem;
          height: 0.25rem;
          background: linear-gradient(90deg, #ef4444, #dc2626);
          margin: 0 auto;
          border-radius: 0.125rem;
        }

        .subtitle {
          color: #6b7280;
          line-height: 1.625;
          font-size: 1.125rem;
          margin: 0;
          max-width: 32rem;
          margin-left: auto;
          margin-right: auto;
        }

        /* Input Container */
        .input-container {
          margin-bottom: 1.5rem;
          max-width: 28rem;
          margin-left: auto;
          margin-right: auto;
        }

        .input-wrapper {
          position: relative;
        }

        .email-input {
          width: 100%;
          padding: 1rem 1.5rem;
          border: 2px solid #e5e7eb;
          border-radius: 0.75rem;
          color: #111827;
          background-color: #f9fafb;
          transition: all 0.3s ease;
          outline: none;
          font-size: 1rem;
          box-sizing: border-box;
        }

        .email-input::placeholder {
          color: #6b7280;
        }

        .email-input:hover {
          background-color: white;
          border-color: #d1d5db;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
        }

        .email-input:focus {
          border-color: #ef4444;
          box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1), 0 20px 40px -10px rgba(0, 0, 0, 0.15);
        }

        .email-input.error {
          border-color: #f87171;
        }

        .email-input.error:focus {
          border-color: #ef4444;
          box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
        }

        .input-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 0.75rem;
          background: linear-gradient(90deg, #ef4444, #dc2626);
          opacity: 0;
          z-index: -1;
          filter: blur(8px);
          transition: opacity 0.3s ease;
        }

        .input-wrapper:hover .input-glow {
          opacity: 0.1;
        }

        .error-message {
          color: #ef4444;
          font-size: 0.875rem;
          margin: 0.5rem 0 0 0;
          text-align: left;
          animation: shake-error 0.5s ease-in-out;
        }

        /* Button Container */
        .button-container {
          margin-bottom: 1.5rem;
          max-width: 28rem;
          margin-left: auto;
          margin-right: auto;
        }

        .subscribe-btn {
          width: 100%;
          padding: 1rem 2.5rem;
          background-color: #000000;
          color: white;
          border-radius: 0.75rem;
          font-weight: 600;
          font-size: 1.125rem;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.2);
          position: relative;
          overflow: hidden;
          white-space: nowrap;
          min-height: 3.5rem;
        }

        .subscribe-btn:hover {
          background-color: #dc2626;
          transform: scale(1.05);
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.3);
        }

        .subscribe-btn:active {
          transform: scale(0.95);
        }

        .subscribe-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .btn-content {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .btn-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, #dc2626, #b91c1c);
          transform: translateX(-100%);
          transition: transform 0.5s ease-out;
        }

        .subscribe-btn:hover .btn-background {
          transform: translateX(0);
        }

        .loading-spinner {
          width: 1.25rem;
          height: 1.25rem;
          border: 2px solid white;
          border-top: 2px solid transparent;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-right: 0.75rem;
        }

        /* Checkbox Container */
        .checkbox-container {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          cursor: pointer;
        }

        .checkbox-wrapper {
          position: relative;
          margin-right: 0.75rem;
        }

        .checkbox-input {
          width: 1.25rem;
          height: 1.25rem;
          accent-color: #dc2626;
          border: 2px solid #d1d5db;
          border-radius: 0.25rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .checkbox-input:hover {
          border-color: #f87171;
        }

        .checkbox-input:focus {
          box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
        }

        .checkbox-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 0.25rem;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .checkbox-label:hover .checkbox-glow {
          opacity: 0.1;
        }

        .checkbox-text {
          color: #6b7280;
          transition: color 0.2s ease;
          user-select: none;
        }

        .checkbox-label:hover .checkbox-text {
          color: #111827;
        }

        /* Trust Indicators */
        .trust-indicators {
          margin-top: 1.5rem;
          padding-top: 1rem;
          border-top: 1px solid #f3f4f6;
        }

        .trust-items {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          font-size: 0.75rem;
          color: #9ca3af;
          flex-wrap: wrap;
        }

        .trust-item {
          display: flex;
          align-items: center;
        }

        .trust-dot {
          width: 0.5rem;
          height: 0.5rem;
          border-radius: 50%;
          margin-right: 0.5rem;
        }

        .trust-dot.green {
          background-color: #10b981;
        }

        .trust-dot.blue {
          background-color: #3b82f6;
        }

        .trust-dot.purple {
          background-color: #8b5cf6;
        }

        /* Responsive Design */
        @media (max-width: 640px) {
          .newsletter-popup {
            margin: 0 0.5rem;
            max-width: calc(100vw - 1rem);
          }
          
          .newsletter-content {
            padding: 1.5rem;
            padding-top: 3rem;
          }
          
          .title {
            font-size: 1.5rem;
          }
          
          .subtitle {
            font-size: 1rem;
          }
          
          .trust-items {
            gap: 0.5rem;
            font-size: 0.625rem;
          }
        }

        @media (max-width: 480px) {
          .newsletter-backdrop {
            padding: 0.5rem;
          }
          
          .trust-items {
            flex-direction: column;
            gap: 0.75rem;
          }

          .newsletter-close-btn {
            top: 1rem;
            right: 1rem;
            width: 2.5rem;
            height: 2.5rem;
          }
        }
      `}</style>

      {/* Backdrop */}
      <div className="newsletter-backdrop" onClick={handleBackdropClick}>
        <div className="newsletter-popup">
          {/* Close Button */}
          <button
            onClick={() => setIsVisible(false)}
            className="newsletter-close-btn"
            type="button"
          >
            <X size={20} className="close-icon" />
          </button>

          {/* Content */}
          <div className="newsletter-content">
            <div className="newsletter-header">
              <div className="header-title">
                <h2 className="title">Newsletter</h2>
                <div className="title-underline"></div>
              </div>
              <p className="subtitle">
                Subscribe to our newsletter to get exclusive discounts and new theme updates right in your inbox.
              </p>
            </div>

            {/* Email Input */}
            <div className="input-container">
              <div className="input-wrapper">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className={`email-input ${errors.email ? "error" : ""}`}
                />
                <div className="input-glow"></div>
              </div>
              {errors.email && (
                <p className="error-message">{errors.email}</p>
              )}
            </div>

            {/* Button */}
            <div className="button-container">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="subscribe-btn"
                type="button"
              >
                <span className="btn-content">
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner"></div>
                      Subscribing...
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </span>
                <div className="btn-background"></div>
              </button>
            </div>

            {/* Checkbox */}
            <div className="checkbox-container">
              <label className="checkbox-label">
                <div className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    checked={dontShowAgain}
                    onChange={(e) => setDontShowAgain(e.target.checked)}
                    className="checkbox-input"
                  />
                  <div className="checkbox-glow"></div>
                </div>
                <span className="checkbox-text">Don't show this popup again</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsletterPopup;
