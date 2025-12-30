import React, { useState } from "react";
import "../Styles/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Please sign up or sign in to send your message.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Get in Touch</h1>
        <p>Have a question? We'd love to hear from you.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-form-box">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us more about your inquiry..."
                required
              />
            </div>
            <button type="submit" className="submit-btn">
              Send Message
              <span className="auth-note"> (Sign-up/Sign-In required)</span>
            </button>
          </form>
        </div>


        <div className="contact-info-box">
          <h2>Contact Information</h2>
          <div className="info-item">
            <strong>Email:</strong>
            <a href="mailto:support@bookhub.com">support@pageturner.com</a>
          </div>
          <div className="info-item">
            <strong>Phone:</strong>
            <a href="tel:+9611123456">+961 1 123 456</a>
          </div>
          <div className="info-item">
            <strong>Address:</strong>
            <p>
              Beirut, Lebanon<br />
              Postal Code 1001
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;