import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    subject: '',
    email: '',
    message: '',
    attachment: null
  });
  const [fileStatus, setFileStatus] = useState('optional');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('Please fill in all required fields correctly.');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error styling on input
    if (e.target.style.borderColor === 'rgb(220, 53, 69)') {
      e.target.style.borderColor = '#ddd';
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const fileName = file.name;
      const fileSize = (file.size / 1024 / 1024).toFixed(2);
      setFileStatus(`${fileName} (${fileSize} MB)`);
      setFormData(prev => ({
        ...prev,
        attachment: file
      }));
    } else {
      setFileStatus('optional');
      setFormData(prev => ({
        ...prev,
        attachment: null
      }));
    }
  };

  const handleInputBlur = (e) => {
    if (e.target.hasAttribute('required') && !e.target.value.trim()) {
      e.target.style.borderColor = '#dc3545';
    } else {
      e.target.style.borderColor = '#ddd';
    }
  };

  const validateForm = () => {
    const { subject, email, message } = formData;
    
    if (!subject || !email || !message) {
      setErrorMessage('Please fill in all required fields correctly.');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setShowSuccess(false);
    setShowError(false);
    
    if (!validateForm()) {
      setShowError(true);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call - replace with your actual API endpoint
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Reset form
      setFormData({
        subject: '',
        email: '',
        message: '',
        attachment: null
      });
      setFileStatus('optional');
      
      // Show success message
      setShowSuccess(true);
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
      
    } catch (error) {
      setErrorMessage('Something went wrong. Please try again.');
      setShowError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoHome = () => {
    // Replace with your actual navigation logic
    console.log('Navigate to home page');
    // For React Router: navigate('/');
    // For Next.js: router.push('/');
  };

  return (
    <div className="contact-page">
      {/* Breadcrumb */}
      <div className="contact-breadcrumb">
        <div className="contact-breadcrumb-content">
          <button onClick={handleGoHome} className="contact-breadcrumb-link">
            Home
          </button>
          <span className="contact-breadcrumb-separator">/</span>
          <span className="contact-breadcrumb-current">Contact us</span>
        </div>
      </div>

      <div className="contact-wrapper">
        <div className="contact-content">
          {/* Store Information */}
          <div className="contact-store-info">
            <h2>STORE INFORMATION</h2>
            
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div className="contact-info-content">
                <p>
                  Etrend Winestore<br/>
                  85 Street, Arizona<br/>
                  85002<br/>
                  United States
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div className="contact-info-content">
                <h3>Call us:</h3>
                <p>
                  <a href="tel:+11234567890">(123) 456 789</a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <div className="contact-info-content">
                <h3>Email us:</h3>
                <p>
                  <a href="mailto:sales@domain.com">sales@domain.com</a>
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <h2>CONTACT US</h2>
            
            {showSuccess && (
              <div className="contact-message contact-message-success">
                Thank you! Your message has been sent successfully.
              </div>
            )}
            
            {showError && (
              <div className="contact-message contact-message-error">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-group">
                <div className="contact-form-row">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    onBlur={handleInputBlur}
                    className="contact-form-control"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="customer-service">Customer service</option>
                    <option value="technical-support">Technical support</option>
                    <option value="billing">Billing inquiry</option>
                    <option value="general">General inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="contact-form-group">
                <div className="contact-form-row">
                  <label htmlFor="email">Email address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={handleInputBlur}
                    className="contact-form-control"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="contact-form-group">
                <div className="contact-form-row">
                  <label htmlFor="attachment">Attachment</label>
                  <div className="contact-file-wrapper">
                    <div className="contact-file-input-wrapper">
                      <input
                        type="file"
                        id="attachment"
                        name="attachment"
                        onChange={handleFileChange}
                        className="contact-file-input"
                      />
                      <button type="button" className="contact-file-button">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                        </svg>
                        CHOOSE FILE
                      </button>
                    </div>
                    <span className={`contact-file-status ${formData.attachment ? 'contact-file-selected' : ''}`}>
                      {fileStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="contact-form-group">
                <div className="contact-form-row contact-message-row">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    onBlur={handleInputBlur}
                    className="contact-form-control"
                    placeholder="How can we help?"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="contact-submit-btn"
              >
                {isSubmitting ? 'SENDING...' : 'SEND'}
              </button>
              <div className="contact-clear-fix"></div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;