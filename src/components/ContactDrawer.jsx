import React, { useState, useEffect } from 'react';
import { X, Phone, MessageSquare, Mail, ChevronLeft, Smartphone } from 'lucide-react';

export default function ContactDrawer({ isOpen, onClose }) {
  const [view, setView] = useState('main'); // 'main' or 'email'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Reset view to 'main' when drawer closes
  useEffect(() => {
    if (!isOpen) {
      setView('main');
      setIsSubmitted(false);
    }
  }, [isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: ''
      });
      onClose();
    }, 2500);
  };

  return (
    <>
      {/* Background Overlay */}
      <div 
        className={`contact-drawer-overlay ${isOpen ? 'show' : ''}`} 
        onClick={onClose}
      />

      {/* Slideout Sidebar Drawer */}
      <div className={`contact-drawer ${isOpen ? 'open' : ''}`}>
        
        {/* Header */}
        <div className="contact-drawer-header">
          {view === 'email' ? (
            <button 
              onClick={() => setView('main')} 
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#000000',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.85rem',
                fontWeight: 300,
                padding: 0
              }}
            >
              <ChevronLeft size={16} strokeWidth={1.5} />
              <span>Back</span>
            </button>
          ) : (
            <span className="contact-drawer-title">Contact Us</span>
          )}
          <button className="contact-drawer-close" onClick={onClose} aria-label="Close contact sidebar">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        <div className="contact-drawer-body">
          
          {view === 'main' ? (
            <>
              {/* Intro Text */}
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                lineHeight: '1.6',
                color: '#555555',
                fontWeight: 300,
                margin: '0 0 1.5rem 0'
              }}>
                Wherever you are, Gold Stag Client Advisors will be delighted to assist you.
              </p>

              {/* Main Contact Options Grid */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', marginTop: '1.5rem' }}>
                
                {/* Phone Item */}
                <a 
                  href="tel:+13074008241" 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1.75rem', 
                    textDecoration: 'none', 
                    color: '#000000'
                  }}
                  className="lv-contact-item"
                >
                  <Smartphone size={24} strokeWidth={1} style={{ color: '#000000' }} />
                  <span style={{ fontSize: '1rem', fontWeight: 300, letterSpacing: '0.03em' }}>
                    +1.307.GOLDSTAG
                  </span>
                </a>

                {/* Chat Item */}
                <div 
                  onClick={() => alert('Bespoke Advisor chat session starting...')}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1.75rem', 
                    cursor: 'pointer',
                    color: '#000000'
                  }}
                  className="lv-contact-item"
                >
                  <MessageSquare size={24} strokeWidth={1} style={{ color: '#000000' }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    <span style={{ fontSize: '1rem', fontWeight: 300, letterSpacing: '0.03em' }}>
                      Chat with an Advisor
                    </span>
                    <span style={{ fontSize: '0.85rem', color: '#888888', fontWeight: 400 }}>
                      Available
                    </span>
                  </div>
                </div>

              </div>

              {/* Divider */}
              <hr style={{ border: 'none', borderTop: '1px solid #e5e5e5', margin: '2.5rem 0' }} />

              {/* Secondary Link List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <button 
                  onClick={() => {
                    window.location.hash = '#/contact';
                    onClose();
                  }}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    padding: 0, 
                    margin: 0, 
                    font: 'inherit', 
                    cursor: 'pointer', 
                    textAlign: 'left',
                    fontSize: '0.95rem',
                    fontWeight: 300,
                    color: '#000000'
                  }}
                  className="lv-drawer-link"
                >
                  Contact Us
                </button>

                <a 
                  href="#/faq" 
                  onClick={onClose}
                  style={{ 
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 300,
                    color: '#000000'
                  }}
                  className="lv-drawer-link"
                >
                  FAQ
                </a>

                <a 
                  href="#/care-services" 
                  onClick={onClose}
                  style={{ 
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 300,
                    color: '#000000'
                  }}
                  className="lv-drawer-link"
                >
                  Care Services
                </a>
              </div>
            </>
          ) : (
            /* Email Form View */
            <div className="contact-form-container" style={{ animation: 'fade-in 0.3s ease-out' }}>
              <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.6rem',
                fontWeight: 300,
                color: '#000000',
                marginBottom: '2rem'
              }}>
                Write To Us
              </h2>

              {isSubmitted ? (
                <div className="contact-form-success">
                  Thank you. Your message has been sent to a Boutique Specialist.
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  
                  <div className="contact-form-group">
                    <label className="contact-form-label">Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      className="contact-form-input" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      required 
                    />
                  </div>

                  <div className="contact-form-group">
                    <label className="contact-form-label">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      className="contact-form-input" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      required 
                    />
                  </div>

                  <div className="contact-form-group">
                    <label className="contact-form-label">Subject</label>
                    <select 
                      name="subject" 
                      className="contact-form-select" 
                      value={formData.subject} 
                      onChange={handleInputChange}
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Product Details & Care">Product Details & Care</option>
                      <option value="Order Curation Status">Order Curation Status</option>
                      <option value="Repairs & Tailoring">Repairs & Tailoring</option>
                    </select>
                  </div>

                  <div className="contact-form-group">
                    <label className="contact-form-label">Message</label>
                    <textarea 
                      name="message" 
                      rows="5" 
                      className="contact-form-textarea" 
                      value={formData.message} 
                      onChange={handleInputChange} 
                      required
                    />
                  </div>

                  <button type="submit" className="contact-form-submit">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
}
