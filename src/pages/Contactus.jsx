import React, { useState } from "react";

const Contactus = () => {
  // State for form fields
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("customer_service");
  const [fileName, setFileName] = useState("No file selected");
  const [fileData, setFileData] = useState(null);
  
  // State for validation errors
  const [errors, setErrors] = useState({
    email: false,
    subject: false,
    message: false
  });

  // Handle file input change
  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
      setFileData(e.target.files[0]);
    } else {
      setFileName("No file selected");
      setFileData(null);
    }
  };

  // Validate email format
  const validateEmail = (email) => {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    let isValid = true;
    const newErrors = { email: false, subject: false, message: false };

    // Validate email
    if (!email || !validateEmail(email)) {
      newErrors.email = true;
      isValid = false;
    }

    // Validate subject
    if (!subject) {
      newErrors.subject = true;
      isValid = false;
    }

    // Validate message
    if (!message.trim()) {
      newErrors.message = true;
      isValid = false;
    }

    setErrors(newErrors);

    // If form is valid, simulate submission
    if (isValid) {
      // For demo purposes, we'll just show an alert
      alert('Form submitted successfully! In a real implementation, this would be sent to a server.');
      // Reset form
      setEmail("");
      setMessage("");
      setSubject("customer_service");
      setFileName("No file selected");
      setFileData(null);
    }
  };

  return (
    <>
      <div className="page-wrapper">
        <div className="contact-main">
          <div className="contact-main-inner">
            <div className="breadcrumb">
              <a href="#">Home</a>
              <span>/</span>
              <a href="#" style={{fontWeight: 500, color: '#333'}}>Contact us</a>
            </div>
            <div className="contact-container">
              <div className="store-info">
                <div className="store-header">STORE INFORMATION</div>
                <div className="store-content">
                  <div className="info-item">
                    <div className="icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx={12} cy={10} r={3} />
                      </svg>
                    </div>
                    <div className="info-text">
                      <h3>Address</h3>
                      <p>Etrend Fashion<br />187 Street, Arizona<br />85002<br />United States</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div className="info-text">
                      <h3>Call us:</h3>
                      <a href="tel:+11234567890">(123)456 7890</a>
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div className="info-text">
                      <h3>Email us:</h3>
                      <a href="mailto:info@domain.com">info@domain.com</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="contact-form">
                <div className="form-header">CONTACT US</div>
                <div className="form-content">
                  <form id="contactForm" onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <div className="dropdown">
                        <select 
                          className={`dropdown-select ${errors.subject ? 'error' : ''}`}
                          id="subject" 
                          name="subject"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          required
                        >
                          <option value="" disabled>Select subject</option>
                          <option value="customer_service">Customer service</option>
                          <option value="returns">Returns &amp; Refunds</option>
                          <option value="shipping">Shipping &amp; Delivery</option>
                          <option value="product">Product Inquiry</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.subject && <div className="error-message" id="subject-error">Please select a subject</div>}
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email address</label>
                      <input 
                        type="email" 
                        className={`form-control ${errors.email ? 'error' : ''}`}
                        id="email" 
                        name="email" 
                        placeholder="your@email.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required 
                      />
                      {errors.email && <div className="error-message" id="email-error">Please enter a valid email address</div>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="attachment">
                        Attachment
                        <span className="optional-text">optional</span>
                      </label>
                      <div className="file-upload">
                        <input 
                          type="file" 
                          id="attachment" 
                          name="attachment"
                          onChange={handleFileChange}
                        />
                        <label htmlFor="attachment" className="file-upload-label">
                          <span className="file-name">{fileName}</span>
                          <span className="file-upload-btn">CHOOSE FILE</span>
                        </label>
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="message">Message</label>
                      <textarea 
                        className={`form-control ${errors.message ? 'error' : ''}`}
                        id="message" 
                        name="message" 
                        placeholder="How can we help?" 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required 
                      />
                      {errors.message && <div className="error-message" id="message-error">Please enter your message</div>}
                    </div>
                    <button type="submit" className="submit-btn">SEND</button>
                    <div style={{clear: 'both'}} />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contactus;