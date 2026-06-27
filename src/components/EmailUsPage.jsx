import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export default function EmailUsPage() {
  const [formData, setFormData] = useState({
    title: '',
    firstName: '',
    lastName: '',
    email: '',
    country: 'United States',
    phoneType: 'Mobile',
    phonePrefix: '+1',
    phoneNumber: '',
    language: 'English',
    subject: '',
    message: ''
  });

  const [charCount, setCharCount] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'message') {
      setCharCount(value.length);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const countries = ['United States', 'United Kingdom', 'Canada', 'Australia', 'France', 'Germany', 'Japan', 'Other'];
  const phoneTypes = ['Mobile', 'Landline'];
  const languages = ['English', 'Spanish', 'French', 'Japanese', 'German', 'Other'];
  const subjects = ['General Inquiry', 'Order Status', 'Product Care & Warranty', 'Custom Embroidery Request', 'Feedback'];

  if (isSubmitted) {
    return (
      <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', marginTop: '80px', fontFamily: 'var(--font-sans)', color: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: '600px', width: '100%', padding: '4rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#b98620' }}>
            Message Sent
          </span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 300, margin: 0, textTransform: 'uppercase', color: '#000000' }}>
            Thank You For Contacting Gold Stag
          </h1>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: '#555555', fontWeight: 300, margin: 0 }}>
            Your request has been received. Our Client Advisors will review your inquiry and respond to you via email within 24 hours.
          </p>
          <a 
            href="#/"
            style={{ 
              display: 'inline-block',
              marginTop: '2rem',
              border: '1px solid #000000',
              borderRadius: '24px',
              padding: '12px 48px',
              color: '#ffffff',
              backgroundColor: '#000000',
              fontSize: '0.85rem',
              fontWeight: 400,
              cursor: 'pointer',
              textDecoration: 'none'
            }} className="contact-action-btn-primary">
            Return to Homepage
          </a>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', marginTop: '80px', fontFamily: 'var(--font-sans)', color: '#000000' }}>
      
      {/* Sub-navigation Tabs Header */}
      <div style={{ 
        borderTop: '1px solid #eaeaea',
        borderBottom: '1px solid #eaeaea', 
        display: 'flex',
        alignItems: 'center',
        height: '60px',
        backgroundColor: '#ffffff',
        width: '100%'
      }} className="contact-sub-nav">
        <div style={{ 
          flex: 1,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '4rem',
          borderRight: '1px solid #eaeaea'
        }}>
          <span style={{ 
            fontSize: '14px', 
            fontWeight: 400, 
            letterSpacing: '0.12em', 
            textTransform: 'uppercase',
            color: '#000000'
          }}>
            NEED HELP
          </span>
        </div>
        
        <div style={{
          height: '100%',
          borderRight: '1px solid #eaeaea',
          display: 'flex',
          alignItems: 'center'
        }}>
          <span style={{ 
            fontSize: '12px', 
            fontWeight: 400, 
            letterSpacing: '0.05em', 
            color: '#000000',
            padding: '0 2.5rem',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '2px solid #000000',
            boxSizing: 'border-box',
            cursor: 'default'
          }}>
            Contact Us
          </span>
        </div>

        <div style={{
          height: '100%',
          borderRight: '1px solid #eaeaea',
          display: 'flex',
          alignItems: 'center'
        }}>
          <a href="#/faq" style={{ 
            fontSize: '12px', 
            fontWeight: 400, 
            letterSpacing: '0.05em', 
            color: '#767676',
            textDecoration: 'none',
            padding: '0 2.5rem',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
            cursor: 'pointer'
          }} className="contact-tab-link">
            FAQ
          </a>
        </div>

        <div style={{
          height: '100%',
          borderRight: '1px solid #eaeaea',
          display: 'flex',
          alignItems: 'center'
        }}>
          <a href="#/delivery-and-returns" style={{ 
            fontSize: '12px', 
            fontWeight: 400, 
            letterSpacing: '0.05em', 
            color: '#767676',
            textDecoration: 'none',
            padding: '0 2.5rem',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
            cursor: 'pointer'
          }} className="contact-tab-link">
            Delivery & Returns
          </a>
        </div>

        <div style={{
          height: '100%',
          borderRight: '1px solid #eaeaea',
          display: 'flex',
          alignItems: 'center'
        }}>
          <a href="#/care-services" style={{ 
            fontSize: '12px', 
            fontWeight: 400, 
            letterSpacing: '0.05em', 
            color: '#767676',
            textDecoration: 'none',
            padding: '0 2.5rem',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
            cursor: 'pointer'
          }} className="contact-tab-link">
            Care Services
          </a>
        </div>
      </div>

      {/* Form Container */}
      <div style={{ maxWidth: '650px', margin: '0 auto', padding: '4rem 2.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 300, color: '#000000', margin: '0 0 1rem 0', textTransform: 'uppercase' }}>
          Email Us
        </h1>
        <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: '#555555', fontWeight: 300, marginBottom: '3rem' }}>
          Please provide the following information, and our Client Services Team will respond to your inquiry as soon as possible.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          
          <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#666666', marginBottom: '-0.5rem' }}>
            * Required Fields
          </div>

          {/* Title Select */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333333', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Title *
            </label>
            <select
              name="title"
              required
              value={formData.title}
              onChange={handleInputChange}
              style={{
                padding: '0.85rem',
                border: '1px solid #d5d5d5',
                borderRadius: '4px',
                fontSize: '0.95rem',
                color: '#000000',
                backgroundColor: '#fcfcfc',
                outline: 'none',
                fontFamily: 'var(--font-sans)'
              }}
            >
              <option value="">Select Title</option>
              <option value="Mr.">Mr.</option>
              <option value="Ms.">Ms.</option>
              <option value="Mrs.">Mrs.</option>
              <option value="Dr.">Dr.</option>
            </select>
          </div>

          {/* First Name & Last Name */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333333', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleInputChange}
                style={{
                  padding: '0.85rem',
                  border: '1px solid #d5d5d5',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  color: '#000000',
                  backgroundColor: '#fcfcfc',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)'
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333333', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleInputChange}
                style={{
                  padding: '0.85rem',
                  border: '1px solid #d5d5d5',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  color: '#000000',
                  backgroundColor: '#fcfcfc',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)'
                }}
              />
            </div>
          </div>

          {/* Email */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333333', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Email *
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              style={{
                padding: '0.85rem',
                border: '1px solid #d5d5d5',
                borderRadius: '4px',
                fontSize: '0.95rem',
                color: '#000000',
                backgroundColor: '#fcfcfc',
                outline: 'none',
                fontFamily: 'var(--font-sans)'
              }}
            />
          </div>

          {/* Country/Region */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333333', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Country/Region *
            </label>
            <select
              name="country"
              required
              value={formData.country}
              onChange={handleInputChange}
              style={{
                padding: '0.85rem',
                border: '1px solid #d5d5d5',
                borderRadius: '4px',
                fontSize: '0.95rem',
                color: '#000000',
                backgroundColor: '#fcfcfc',
                outline: 'none',
                fontFamily: 'var(--font-sans)'
              }}
            >
              {countries.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Phone Number Group */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333333', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Phone Number (Optional)
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 2.5fr', gap: '0.75rem' }}>
              <select
                name="phoneType"
                value={formData.phoneType}
                onChange={handleInputChange}
                style={{
                  padding: '0.85rem',
                  border: '1px solid #d5d5d5',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  color: '#000000',
                  backgroundColor: '#fcfcfc',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)'
                }}
              >
                {phoneTypes.map(pt => <option key={pt} value={pt}>{pt}</option>)}
              </select>
              <select
                name="phonePrefix"
                value={formData.phonePrefix}
                onChange={handleInputChange}
                style={{
                  padding: '0.85rem',
                  border: '1px solid #d5d5d5',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  color: '#000000',
                  backgroundColor: '#fcfcfc',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)'
                }}
              >
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+33">+33</option>
                <option value="+81">+81</option>
                <option value="+61">+61</option>
              </select>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="555-555-5555"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                style={{
                  padding: '0.85rem',
                  border: '1px solid #d5d5d5',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  color: '#000000',
                  backgroundColor: '#fcfcfc',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)'
                }}
              />
            </div>
          </div>

          {/* Language */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333333', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Language *
            </label>
            <select
              name="language"
              required
              value={formData.language}
              onChange={handleInputChange}
              style={{
                padding: '0.85rem',
                border: '1px solid #d5d5d5',
                borderRadius: '4px',
                fontSize: '0.95rem',
                color: '#000000',
                backgroundColor: '#fcfcfc',
                outline: 'none',
                fontFamily: 'var(--font-sans)'
              }}
            >
              {languages.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          {/* Subject */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333333', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Subject of Your Message *
            </label>
            <select
              name="subject"
              required
              value={formData.subject}
              onChange={handleInputChange}
              style={{
                padding: '0.85rem',
                border: '1px solid #d5d5d5',
                borderRadius: '4px',
                fontSize: '0.95rem',
                color: '#000000',
                backgroundColor: '#fcfcfc',
                outline: 'none',
                fontFamily: 'var(--font-sans)'
              }}
            >
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Message Textarea */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333333', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Your Message *
            </label>
            <textarea
              name="message"
              required
              maxLength={1000}
              rows={6}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="How can our advisors help you?"
              style={{
                padding: '0.85rem',
                border: '1px solid #d5d5d5',
                borderRadius: '4px',
                fontSize: '0.95rem',
                color: '#000000',
                backgroundColor: '#fcfcfc',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'var(--font-sans)',
                lineHeight: '1.5'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#666666', marginTop: '0.25rem' }}>
              <span>Please do not include any sensitive personal details.</span>
              <span>({charCount}/1000 characters)</span>
            </div>
          </div>

          {/* Submit Button */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
            <button 
              type="submit"
              style={{ 
                border: 'none',
                borderRadius: '24px',
                padding: '12px 64px',
                backgroundColor: '#000000',
                color: '#ffffff',
                fontSize: '0.85rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }} className="contact-action-btn-primary">
              Send Your Message
            </button>
          </div>

          {/* Legal Privacy Disclaimer */}
          <p style={{ fontSize: '0.7rem', lineHeight: '1.5', color: '#777777', fontWeight: 300, textAlign: 'center', marginTop: '2.5rem', borderTop: '1px solid #eaeaea', paddingTop: '1.5rem' }}>
            If you provide us with personally identifiable information, we may use it to process your inquiry and improve our understanding of your preferences. Your details will be handled securely in accordance with our Privacy Policy.
          </p>

        </form>
      </div>

    </div>
  );
}
