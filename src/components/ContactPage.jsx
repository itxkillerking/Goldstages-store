import React, { useState } from 'react';
import { Smartphone, MessageSquare, Mail, ShieldCheck, Search } from 'lucide-react';

export default function ContactPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const faqs = [
    { q: "What is the Return & Exchange Policy?", a: "We offer complimentary returns and exchanges within 30 days of delivery." },
    { q: "What shipping options are available?", a: "Complimentary standard shipping on all orders, with overnight delivery options available at checkout." },
    { q: "What are the accepted payment methods?", a: "We accept all major credit cards, Apple Pay, PayPal, and select luxury financing options." },
    { q: "How do I return or exchange my online purchase?", a: "You can initiate a return label online through your profile, or visit any official boutique." },
    { q: "Where can I register my Lifetime Warranty?", a: "Founders Edition purchases are auto-registered. You can verify warranty status via our help desk." },
    { q: "How can I obtain a duplicate invoice for my Gold Stag purchase?", a: "Log in to your account page to download pdf invoices, or contact our advisors." }
  ];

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

      {/* Info Banner box */}
      <div style={{ padding: '1rem 4rem', backgroundColor: '#f6f6f6' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '1.5rem',
          backgroundColor: '#ffffff',
          padding: '1.25rem 2rem',
          border: '1px solid #eaeaea',
          borderRadius: '4px'
        }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            backgroundColor: '#000000', 
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            fontWeight: 600,
            borderRadius: '4px',
            fontFamily: 'var(--font-serif)'
          }}>
            GS
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#000000', marginBottom: '0.2rem' }}>
              Frequently Asked Questions
            </div>
            <a href="#/faq" style={{ fontSize: '0.8rem', color: '#666666', textDecoration: 'underline' }}>
              Read More
            </a>
          </div>
        </div>
      </div>

      {/* Main Title Section */}
      <div style={{ textAlign: 'center', padding: '4rem 2rem 3rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ 
          fontFamily: 'var(--font-serif)', 
          fontSize: '2.5rem', 
          fontWeight: 300, 
          letterSpacing: '0.05em', 
          color: '#000000', 
          marginBottom: '1rem',
          textTransform: 'uppercase'
        }}>
          Contact Us
        </h1>
        <p style={{ 
          fontFamily: 'var(--font-sans)', 
          fontSize: '0.95rem', 
          lineHeight: '1.6', 
          color: '#555555', 
          fontWeight: 300 
        }}>
          Choose your preferred method of contact to connect with our Client Services team or find out more information through our FAQ page.
        </p>
      </div>

      {/* Contact Methods Grid */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '0 2rem 4rem 2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2.5rem'
      }} className="contact-methods-grid">
        
        {/* Call Us Column */}
        <div style={{ 
          borderTop: '1px solid #eaeaea', 
          paddingTop: '2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '380px'
        }}>
          <div>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              Call Us
            </h3>
            <p style={{ fontSize: '0.85rem', lineHeight: '1.6', color: '#555555', fontWeight: 300, marginBottom: '1.5rem' }}>
              Our Client Advisors are here to help, providing information on your inquiries and advice on your purchases.
            </p>
            <p style={{ fontSize: '0.85rem', lineHeight: '1.6', color: '#555555', fontWeight: 300, marginBottom: '1.5rem' }}>
              You may contact us by phone:
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem', color: '#555555', fontWeight: 300, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <li>• Monday to Friday: 9am - 8pm EST</li>
              <li>• Saturday and Sunday: 10am - 7pm EST</li>
            </ul>
          </div>
          <a href="tel:+13074008241" style={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            border: '1px solid #000000',
            borderRadius: '24px',
            padding: '12px 24px',
            textDecoration: 'none',
            color: '#000000',
            fontSize: '0.85rem',
            fontWeight: 400,
            textAlign: 'center',
            marginTop: '2rem',
            transition: 'background-color 0.2s'
          }} className="contact-action-btn">
            <Smartphone size={16} strokeWidth={1.5} />
            <span>+1.307.GOLDSTAG</span>
          </a>
        </div>

        {/* Chat Us Column */}
        <div style={{ 
          borderTop: '1px solid #eaeaea', 
          paddingTop: '2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '380px'
        }}>
          <div>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              Chat With Us
            </h3>
            <p style={{ fontSize: '0.85rem', lineHeight: '1.6', color: '#555555', fontWeight: 300, marginBottom: '1.5rem' }}>
              Our Live Chat Client Advisors are available to assist:
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem', color: '#555555', fontWeight: 300, display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem' }}>
              <li>• Monday to Friday: 9am - 8pm EST</li>
              <li>• Saturday and Sunday: 10am - 7pm EST</li>
            </ul>
            <p style={{ fontSize: '0.85rem', lineHeight: '1.6', color: '#555555', fontWeight: 300 }}>
              Find the live chat icon in the bottom right hand corner of the screen. It will become active during these hours.
            </p>
          </div>
          <button 
            onClick={() => alert('Bespoke Advisor chat session starting...')}
            style={{ 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              border: '1px solid #000000',
              borderRadius: '24px',
              padding: '12px 24px',
              backgroundColor: 'transparent',
              color: '#000000',
              fontSize: '0.85rem',
              fontWeight: 400,
              cursor: 'pointer',
              marginTop: '2rem',
              transition: 'background-color 0.2s'
            }} className="contact-action-btn">
            <MessageSquare size={16} strokeWidth={1.5} />
            <span>Chat with an Advisor</span>
          </button>
        </div>

        {/* Email Us Column */}
        <div style={{ 
          borderTop: '1px solid #eaeaea', 
          paddingTop: '2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '380px'
        }}>
          <div>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              Email Us
            </h3>
            <p style={{ fontSize: '0.85rem', lineHeight: '1.6', color: '#555555', fontWeight: 300, marginBottom: '1.5rem' }}>
              Please complete our online form to email us with any questions or requests regarding product details, warranties, or bespoke orders.
            </p>
            <p style={{ fontSize: '0.85rem', lineHeight: '1.6', color: '#555555', fontWeight: 300 }}>
              Our dedicated specialist team will respond within 24 business hours to address your inquiry with the utmost care.
            </p>
          </div>
          <button 
            onClick={() => window.location.hash = '#/email-us'}
            style={{ 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              backgroundColor: '#000000',
              border: 'none',
              borderRadius: '24px',
              padding: '12px 24px',
              color: '#ffffff',
              fontSize: '0.85rem',
              fontWeight: 400,
              cursor: 'pointer',
              marginTop: '2rem',
              transition: 'background-color 0.2s'
            }} className="contact-action-btn-primary">
            <Mail size={16} strokeWidth={1.5} />
            <span>Send an Email</span>
          </button>
        </div>

      </div>

      {/* Frequent Questions Section */}
      <div style={{ borderTop: '1px solid #eaeaea', padding: '5rem 2rem 6rem 2rem', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 300, margin: 0, textTransform: 'uppercase' }}>
              Frequent Questions
            </h2>
            
            {/* Search Input */}
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #000000', paddingBottom: '0.5rem', width: '100%', maxWidth: '350px' }}>
              <input 
                type="text"
                placeholder="How can we assist you?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  fontSize: '0.9rem',
                  color: '#000000',
                  width: '100%',
                  fontWeight: 300,
                  background: 'transparent'
                }}
              />
              <Search size={18} strokeWidth={1.5} style={{ color: '#000000' }} />
            </div>
          </div>

          {/* Centered Luxury Accordion of FAQs */}
          <div style={{ 
            maxWidth: '850px',
            margin: '0 auto 4rem auto',
            display: 'flex',
            flexDirection: 'column'
          }} className="faq-accordion-container">
            {faqs.filter(faq => 
              faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
              faq.a.toLowerCase().includes(searchQuery.toLowerCase())
            ).map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx} 
                  style={{ 
                    borderBottom: '1px solid #eaeaea',
                    padding: '1.5rem 0',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      textAlign: 'left',
                      color: '#000000'
                    }}
                  >
                    <span style={{ 
                      fontSize: '1.05rem', 
                      fontWeight: 600, 
                      fontFamily: 'var(--font-sans)', 
                      letterSpacing: '0.01em',
                      textTransform: 'none',
                      lineHeight: '1.4'
                    }}>
                      {faq.q}
                    </span>
                    <span style={{ 
                      fontSize: '1.5rem', 
                      fontWeight: 200, 
                      color: '#888888',
                      marginLeft: '1.5rem',
                      transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      transform: isOpen ? 'rotate(45deg)' : 'none',
                      display: 'inline-block',
                      lineHeight: '1'
                    }}>
                      +
                    </span>
                  </button>
                  
                  <div style={{
                    maxHeight: isOpen ? '150px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease, margin-top 0.4s ease',
                    opacity: isOpen ? 1 : 0,
                    marginTop: isOpen ? '1rem' : '0'
                  }}>
                    <p style={{ 
                      fontSize: '0.9rem', 
                      lineHeight: '1.6', 
                      color: '#555555', 
                      fontWeight: 300, 
                      margin: 0,
                      fontFamily: 'var(--font-sans)'
                    }}>
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button 
            onClick={() => window.location.hash = '#/faq'}
            style={{ 
              display: 'block',
              margin: '0 auto',
              border: '1px solid #000000',
              borderRadius: '24px',
              padding: '12px 48px',
              backgroundColor: 'transparent',
              color: '#000000',
              fontSize: '0.85rem',
              fontWeight: 400,
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }} className="contact-action-btn">
            Discover More
          </button>

        </div>
      </div>

    </div>
  );
}
