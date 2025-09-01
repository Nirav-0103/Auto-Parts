import React, { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ArrowUp,
  Send,
} from "lucide-react";

// Custom Link component - replace with your routing solution when needed
const Link = ({ to, href, children, className, onClick, ...props }) => (
  <a
    href={to || href || "#"}
    className={className}
    onClick={(e) => {
      if (onClick) {
        e.preventDefault();
        onClick(e);
      }
    }}
    {...props}
  >
    {children}
  </a>
);

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [isValidating, setIsValidating] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      return "Email is required";
    }
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }
    if (email.length > 254) {
      return "Email address is too long";
    }
    return "";
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    // Clear error when user starts typing
    if (emailError) {
      setEmailError("");
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setIsValidating(true);

    const error = validateEmail(email);
    if (error) {
      setEmailError(error);
      setIsValidating(false);
      return;
    }

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSubscribed(true);
      setEmail("");
      setEmailError("");
      setTimeout(() => setIsSubscribed(false), 4000);
    } catch (error) {
      setEmailError("Subscription failed. Please try again.");
    } finally {
      setIsValidating(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = {
    products: [
      { name: "Prices drop", path: "/prices-drop" },
      { name: "Our special products", path: "/special-products" },
      { name: "New products", path: "/new-products" },
      { name: "Best sales", path: "/best-sales" },
      { name: "Sitemap", path: "/sitemap" },
      { name: "Stores", path: "/stores" },
    ],
    company: [
      { name: "Delivery", path: "/delivery" },
      { name: "Legal Notice", path: "/legal-notice" },
      { name: "About us", path: "/about-us" },
      { name: "Secure payment", path: "/secure-payment" },
      { name: "Contact us", path: "/contact-us" },
    ],
  };

  const socialIcons = [
    { Icon: Facebook, name: "Facebook", color: "#1877f2" },
    { Icon: Twitter, name: "Twitter", color: "#1da1f2" },
    { Icon: Instagram, name: "Instagram", color: "#e4405f" },
    { Icon: Youtube, name: "YouTube", color: "#ff0000" },
  ];

  const paymentIcons = [
    { name: "Visa", bg: "#1a1f71" },
    { name: "PayPal", bg: "#003087" },
    { name: "Discover", bg: "#ff6000" },
    { name: "AmEx", bg: "#006fcf" },
    { name: "MC", bg: "#eb001b" },
  ];

  return (
    <footer className="footer-container">
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="scroll-to-top"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>

      {/* WhatsApp Float Button */}
      <div className="whatsapp-float">
        <div className="whatsapp-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.569-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516z" />
          </svg>
        </div>
      </div>

      <div className="footer-content">
        {/* Main Footer Content */}
        <div className="footer-grid">
          {/* Contact Section */}
          <div className="footer-column">
            <h3 className="footer-title">CONTACT</h3>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin className="contact-icon" size={16} />
                <div>
                  <p className="contact-title">Address</p>
                  <p className="contact-details">Etrend Autoparts</p>
                  <p className="contact-details">123 Street, City, London</p>
                  <p className="contact-details">United States</p>
                </div>
              </div>
              <div className="contact-item">
                <Mail className="contact-icon" size={16} />
                <div>
                  <p className="contact-title">Mail us</p>
                  <Link href="mailto:sales@domain.com" className="contact-link">
                    sales@domain.com
                  </Link>
                </div>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon" size={16} />
                <div>
                  <p className="contact-title">Phone</p>
                  <Link href="tel:1234567890" className="contact-link">
                    (123) 456 7890
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="footer-column">
            <h3 className="footer-title">PRODUCTS</h3>
            <ul className="footer-links">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="footer-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Company Section */}
          <div className="footer-column">
            <h3 className="footer-title">OUR COMPANY</h3>
            <ul className="footer-links">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="footer-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe Section */}
          <div className="footer-column">
            <h3 className="footer-title">SUBSCRIBE</h3>
            <p className="subscribe-text">
              Enter your email & hit send to subscribe & get latest news &
              updates
            </p>
            <div className="subscribe-form">
              <div className="input-container">
                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="Enter your email address"
                  className={`subscribe-input ${emailError ? "error" : ""} ${
                    email && !emailError ? "valid" : ""
                  }`}
                />
                {emailError && (
                  <div className="error-message">
                    <span>⚠</span>
                    {emailError}
                  </div>
                )}
                {email && !emailError && email.length > 0 && (
                  <div className="valid-indicator">
                    <span>✓</span>
                  </div>
                )}
              </div>
              <button
                onClick={handleSubscribe}
                className={`subscribe-button ${
                  isSubscribed ? "subscribed" : ""
                } ${isValidating ? "validating" : ""}`}
                disabled={isSubscribed || isValidating || !email}
              >
                {isValidating ? (
                  <>
                    <div className="spinner"></div>
                    <span>VALIDATING...</span>
                  </>
                ) : isSubscribed ? (
                  <>
                    <span>✓ SUBSCRIBED</span>
                  </>
                ) : (
                  <>
                    <span>SEND</span>
                    <Send size={16} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          {/* Social Media & Payment Icons */}
          <div className="footer-icons">
            <div className="social-icons">
              {socialIcons.map(({ Icon, name, color }, index) => (
                <Link
                  key={index}
                  href="#"
                  className="social-icon"
                  style={{ "--hover-color": color }}
                  aria-label={name}
                >
                  <Icon size={20} />
                </Link>
              ))}
            </div>
            <div className="payment-icons">
              {paymentIcons.map((payment, index) => (
                <div
                  key={index}
                  className="payment-icon"
                  style={{ "--payment-bg": payment.bg }}
                >
                  {payment.name}
                </div>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="copyright">
            <p>© 2025 - Ecommerce software by PrestaShop™</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-container {
          background: #0b0b0c;
          color: #ffffff;
          position: relative;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            sans-serif;
        }

        .scroll-to-top {
          position: fixed;
          bottom: 120px;
          right: 30px;
          width: 50px;
          height: 50px;
          background: #e10600;
          color: white;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(225, 6, 0, 0.3);
          transition: all 0.3s ease-in-out;
          z-index: 1000;
        }

        .scroll-to-top:hover {
          transform: translateY(-3px) scale(1.1);
          box-shadow: 0 6px 25px rgba(225, 6, 0, 0.4);
        }

        .whatsapp-float {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 60px;
          height: 60px;
          z-index: 1000;
        }

        .whatsapp-icon {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #25d366, #128c7e);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.3);
          transition: all 0.3s ease-in-out;
          animation: pulse 2s infinite;
        }

        .whatsapp-icon:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 25px rgba(37, 211, 102, 0.4);
        }

        .whatsapp-icon svg {
          width: 30px;
          height: 30px;
        }

        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 20px 20px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 40px;
          margin-bottom: 50px;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
        }

        .footer-title {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 25px;
          letter-spacing: 1px;
          position: relative;
        }

        .footer-title::after {
          content: "";
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 40px;
          height: 3px;
          background: linear-gradient(90deg, #e10600, #ff4444);
          border-radius: 2px;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 15px;
        }

        .contact-icon {
          color: #e10600;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .contact-title {
          font-weight: 600;
          margin-bottom: 5px;
        }

        .contact-details {
          color: #cccccc;
          margin-bottom: 2px;
          line-height: 1.5;
        }

        .contact-link {
          color: #ffffff;
          text-decoration: none;
          transition: all 0.3s ease-in-out;
        }

        .contact-link:hover {
          color: #e10600;
          transform: translateX(3px);
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 12px;
        }

        .footer-link {
          color: #ffffff;
          text-decoration: none;
          transition: all 0.3s ease-in-out;
          display: inline-block;
          position: relative;
        }

        .footer-link::before {
          content: "";
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -3px;
          left: 0;
          background: #e10600;
          transition: width 0.3s ease-in-out;
        }

        .footer-link:hover {
          color: #e10600;
          transform: translateX(5px);
        }

        .footer-link:hover::before {
          width: 100%;
        }

        .special-link {
          color: #e10600;
          font-weight: 600;
        }

        .highlight-link {
          background: linear-gradient(90deg, #e10600, #ff4444);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 600;
          position: relative;
        }

        .highlight-link::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(225, 6, 0, 0.1);
          border-radius: 4px;
          z-index: -1;
          padding: 2px 6px;
          margin: -2px -6px;
        }

        .subscribe-text {
          color: #cccccc;
          margin-bottom: 25px;
          line-height: 1.6;
        }

        .subscribe-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .input-container {
          position: relative;
        }

        .subscribe-input {
          width: 100%;
          padding: 15px 50px 15px 20px;
          border: 2px solid transparent;
          border-radius: 8px;
          background: #ffffff;
          color: #333;
          font-size: 14px;
          transition: all 0.3s ease-in-out;
          box-sizing: border-box;
        }

        .subscribe-input:focus {
          outline: none;
          border-color: #e10600;
          box-shadow: 0 0 20px rgba(225, 6, 0, 0.2);
          transform: translateY(-2px);
        }

        .subscribe-input.error {
          border-color: #ff4757;
          background: #fff5f5;
          box-shadow: 0 0 20px rgba(255, 71, 87, 0.2);
        }

        .subscribe-input.valid {
          border-color: #2ed573;
          background: #f0fff4;
          box-shadow: 0 0 20px rgba(46, 213, 115, 0.2);
        }

        .error-message {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: #ff4757;
          color: white;
          padding: 8px 12px;
          border-radius: 0 0 6px 6px;
          font-size: 12px;
          display: flex;
          align-items: center;
          gap: 6px;
          animation: slideDown 0.3s ease-out;
          z-index: 10;
        }

        .valid-indicator {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #2ed573;
          font-weight: bold;
          font-size: 16px;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .subscribe-button {
          background: linear-gradient(135deg, #e10600, #ff4444);
          color: white;
          border: none;
          padding: 15px 25px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease-in-out;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          position: relative;
          overflow: hidden;
          min-height: 50px;
        }

        .subscribe-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .subscribe-button:disabled:not(.subscribed):not(.validating) {
          background: #666;
        }

        .subscribe-button::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.5s ease-in-out;
        }

        .subscribe-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(225, 6, 0, 0.3);
        }

        .subscribe-button:hover:not(:disabled)::before {
          left: 100%;
        }

        .subscribe-button.validating {
          background: linear-gradient(135deg, #3742fa, #5352ed);
          cursor: wait;
        }

        .subscribe-button.subscribed {
          background: linear-gradient(135deg, #28a745, #34ce57);
          cursor: not-allowed;
        }

        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s ease-in-out infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .footer-bottom {
          border-top: 1px solid #333;
          padding-top: 40px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .footer-icons {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 40px;
          flex-wrap: wrap;
        }

        .social-icons {
          display: flex;
          gap: 15px;
        }

        .social-icon {
          width: 45px;
          height: 45px;
          border: 2px solid #333;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          text-decoration: none;
          transition: all 0.3s ease-in-out;
          position: relative;
          overflow: hidden;
        }

        .social-icon::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: var(--hover-color);
          opacity: 0;
          transition: all 0.3s ease-in-out;
          z-index: -1;
        }

        .social-icon:hover {
          transform: translateY(-3px) scale(1.1);
          border-color: var(--hover-color);
          color: white;
        }

        .social-icon:hover::before {
          opacity: 1;
        }

        .payment-icons {
          display: flex;
          gap: 10px;
        }

        .payment-icon {
          padding: 8px 15px;
          background: var(--payment-bg);
          color: white;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 700;
          transition: all 0.3s ease-in-out;
          cursor: pointer;
        }

        .payment-icon:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }

        .copyright {
          text-align: center;
          color: #888;
          font-size: 14px;
          padding-top: 20px;
          border-top: 1px solid #222;
        }

        @media (max-width: 1440px) {
          .footer-content {
            max-width: 1000px;
            padding: 50px 30px 20px;
          }

          .footer-grid {
            gap: 35px;
          }
        }

        @media (max-width: 1200px) {
          .footer-content {
            max-width: 900px;
            padding: 45px 25px 20px;
          }

          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }

          .footer-column:last-child {
            grid-column: span 2;
            max-width: 400px;
            margin: 0 auto;
          }
        }

        @media (max-width: 992px) {
          .footer-content {
            padding: 40px 20px 15px;
          }

          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }

          .footer-column:last-child {
            grid-column: span 2;
          }
        }

        @media (max-width: 768px) {
          .footer-content {
            padding: 35px 15px 15px;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .footer-column:last-child {
            grid-column: span 1;
            max-width: none;
          }

          .footer-title {
            font-size: 16px;
            margin-bottom: 20px;
          }

          .contact-item {
            gap: 12px;
          }

          .footer-icons {
            flex-direction: column;
            gap: 20px;
          }

          .scroll-to-top,
          .whatsapp-float {
            right: 20px;
            width: 50px;
            height: 50px;
          }

          .scroll-to-top {
            bottom: 90px;
          }

          .whatsapp-icon svg {
            width: 25px;
            height: 25px;
          }
        }

        @media (max-width: 480px) {
          .footer-content {
            padding: 30px 10px 10px;
          }

          .footer-grid {
            gap: 20px;
          }

          .footer-title {
            font-size: 15px;
            margin-bottom: 15px;
          }

          .contact-details,
          .subscribe-text {
            font-size: 13px;
          }

          .subscribe-input {
            padding: 12px 15px;
            font-size: 13px;
          }

          .subscribe-button {
            padding: 12px 20px;
            font-size: 13px;
          }

          .social-icons {
            gap: 10px;
          }

          .social-icon {
            width: 40px;
            height: 40px;
          }

          .payment-icons {
            gap: 8px;
          }

          .payment-icon {
            padding: 6px 12px;
            font-size: 11px;
          }

          .scroll-to-top,
          .whatsapp-float {
            width: 45px;
            height: 45px;
            right: 15px;
          }

          .scroll-to-top {
            bottom: 75px;
          }
        }

        @media (max-width: 360px) {
          .footer-content {
            padding: 25px 8px 8px;
          }

          .contact-item {
            gap: 10px;
          }

          .footer-title {
            font-size: 14px;
          }

          .contact-details,
          .subscribe-text {
            font-size: 12px;
          }

          .subscribe-input {
            padding: 10px 12px;
            font-size: 12px;
          }

          .subscribe-button {
            padding: 10px 15px;
            font-size: 12px;
          }

          .social-icon {
            width: 35px;
            height: 35px;
          }

          .payment-icon {
            padding: 5px 10px;
            font-size: 10px;
          }

          .copyright p {
            font-size: 12px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
