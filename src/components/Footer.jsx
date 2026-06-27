import React, { useState } from 'react';

export default function Footer({ onOpenModal, onOpenContact }) {
  const [email, setEmail] = useState('');
  const [signedUp, setSignedUp] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() !== '') {
      setSignedUp(true);
      setEmail('');
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      className="site-footer" 
      style={{ 
        backgroundColor: '#ffffff', 
        color: '#000000', 
        fontFamily: "'Inter', sans-serif", 
        padding: '80px 40px 40px 40px', 
        borderTop: '1px solid #e5e5e5',
        position: 'relative'
      }}
    >
      <div 
        className="container" 
        style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
          gap: '40px', 
          marginBottom: '60px' 
        }}
      >
        
        {/* Column 1: HELP */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h4 style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 10px 0', color: '#000000' }}>
            Help
          </h4>
          <p style={{ fontSize: '12px', color: '#000000', lineHeight: '1.7', margin: 0 }}>
            Our Client Advisors are available to assist you by phone at{' '}
            <a href="tel:+13074008241" style={{ color: '#000000', textDecoration: 'underline', fontWeight: 500 }}>
              +1.307.GOLDSTAGS
            </a>
            , or you may also{' '}
            <button 
              onClick={onOpenContact}
              style={{ background: 'none', border: 'none', padding: 0, color: '#000000', textDecoration: 'underline', cursor: 'pointer', font: 'inherit' }}
            >
              chat with us
            </button>
            .
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <button 
                onClick={() => onOpenModal('refund')} 
                style={{ background: 'none', border: 'none', padding: 0, fontSize: '12px', color: '#000000', cursor: 'pointer', textAlign: 'left' }}
              >
                FAQs
              </button>
            </li>
          </ul>
        </div>

        {/* Column 2: SERVICES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h4 style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 10px 0', color: '#000000' }}>
            Services
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <a 
                href="#/about" 
                style={{ fontSize: '12px', color: '#000000', textDecoration: 'none' }}
              >
                Personalization
              </a>
            </li>
            <li>
              <a 
                href="#/" 
                style={{ fontSize: '12px', color: '#000000', textDecoration: 'none' }}
              >
                Art of Gifting
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: ABOUT GOLDSTAGS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h4 style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 10px 0', color: '#000000' }}>
            About Goldstags
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <a href="#/about" style={{ fontSize: '12px', color: '#000000', textDecoration: 'none' }}>
                About Us
              </a>
            </li>
            <li>
              <button 
                onClick={() => onOpenModal('terms')} 
                style={{ background: 'none', border: 'none', padding: 0, fontSize: '12px', color: '#000000', cursor: 'pointer', textAlign: 'left' }}
              >
                Terms and Policies
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: EMAIL AND SMS SIGN-UP */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h4 style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 10px 0', color: '#000000' }}>
            Email and SMS Sign-Up
          </h4>
          <p style={{ fontSize: '12px', color: '#000000', lineHeight: '1.7', margin: 0 }}>
            Subscribe for exclusive email and SMS updates and receive the latest news from Goldstags, including new arrivals and exclusive collections.
          </p>
          
          {signedUp ? (
            <p style={{ fontSize: '12px', color: '#000000', fontWeight: '500', margin: 0 }}>
              Thank you for subscribing to our updates.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: 'flex', borderBottom: '1px solid #000000', paddingBottom: '5px' }}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ 
                  border: 'none', 
                  outline: 'none', 
                  fontSize: '12px', 
                  width: '100%', 
                  color: '#000000',
                  background: 'transparent'
                }}
              />
              <button 
                type="submit" 
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0 5px' }}
                aria-label="Subscribe to newsletter"
              >
                →
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Sub-footer Separator Line */}
      <hr style={{ border: 'none', borderTop: '1px solid #eaeaea', margin: '0 auto 30px auto', maxWidth: '1200px' }} />

      {/* Ship-to and Compliance Policy Row */}
      <div 
        className="container" 
        style={{ 
          maxWidth: '1200px', 
          margin: '0 auto 40px auto', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: '20px',
          fontSize: '12px'
        }}
      >
        {/* Left Hand: USA Lock Shipping */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#000000', height: '24px' }}>
          <span style={{ lineHeight: '1' }}>Ship to:</span>
          <svg 
            viewBox="0 0 7410 3900" 
            style={{ width: '18px', height: '12px', marginRight: '2px', verticalAlign: 'middle', display: 'inline-block', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}
          >
            <rect width="7410" height="3900" fill="#b22234"/>
            <path d="M0,300H7410M0,900H7410M0,1500H7410M0,2100H7410M0,2700H7410M0,3300H7410" stroke="#fff" strokeWidth="300"/>
            <rect width="2964" height="2100" fill="#3c3b6e"/>
            <g fill="#fff">
              <circle cx="247" cy="175" r="45"/>
              <circle cx="741" cy="175" r="45"/>
              <circle cx="1235" cy="175" r="45"/>
              <circle cx="1729" cy="175" r="45"/>
              <circle cx="2223" cy="175" r="45"/>
              <circle cx="2717" cy="175" r="45"/>
              
              <circle cx="494" cy="350" r="45"/>
              <circle cx="988" cy="350" r="45"/>
              <circle cx="1482" cy="350" r="45"/>
              <circle cx="1976" cy="350" r="45"/>
              <circle cx="2470" cy="350" r="45"/>
              
              <circle cx="247" cy="525" r="45"/>
              <circle cx="741" cy="525" r="45"/>
              <circle cx="1235" cy="525" r="45"/>
              <circle cx="1729" cy="525" r="45"/>
              <circle cx="2223" cy="525" r="45"/>
              <circle cx="2717" cy="525" r="45"/>

              <circle cx="494" cy="700" r="45"/>
              <circle cx="988" cy="700" r="45"/>
              <circle cx="1482" cy="700" r="45"/>
              <circle cx="1976" cy="700" r="45"/>
              <circle cx="2470" cy="700" r="45"/>

              <circle cx="247" cy="875" r="45"/>
              <circle cx="741" cy="875" r="45"/>
              <circle cx="1235" cy="875" r="45"/>
              <circle cx="1729" cy="875" r="45"/>
              <circle cx="2223" cy="875" r="45"/>
              <circle cx="2717" cy="875" r="45"/>

              <circle cx="494" cy="1050" r="45"/>
              <circle cx="988" cy="1050" r="45"/>
              <circle cx="1482" cy="1050" r="45"/>
              <circle cx="1976" cy="1050" r="45"/>
              <circle cx="2470" cy="1050" r="45"/>

              <circle cx="247" cy="1225" r="45"/>
              <circle cx="741" cy="1225" r="45"/>
              <circle cx="1235" cy="1225" r="45"/>
              <circle cx="1729" cy="1225" r="45"/>
              <circle cx="2223" cy="1225" r="45"/>
              <circle cx="2717" cy="1225" r="45"/>

              <circle cx="494" cy="1400" r="45"/>
              <circle cx="988" cy="1400" r="45"/>
              <circle cx="1482" cy="1400" r="45"/>
              <circle cx="1976" cy="1400" r="45"/>
              <circle cx="2470" cy="1400" r="45"/>

              <circle cx="247" cy="1575" r="45"/>
              <circle cx="741" cy="1575" r="45"/>
              <circle cx="1235" cy="1575" r="45"/>
              <circle cx="1729" cy="1575" r="45"/>
              <circle cx="2223" cy="1575" r="45"/>
              <circle cx="2717" cy="1575" r="45"/>

              <circle cx="494" cy="1750" r="45"/>
              <circle cx="988" cy="1750" r="45"/>
              <circle cx="1482" cy="1750" r="45"/>
              <circle cx="1976" cy="1750" r="45"/>
              <circle cx="2470" cy="1750" r="45"/>

              <circle cx="247" cy="1925" r="45"/>
              <circle cx="741" cy="1925" r="45"/>
              <circle cx="1235" cy="1925" r="45"/>
              <circle cx="1729" cy="1925" r="45"/>
              <circle cx="2223" cy="1925" r="45"/>
              <circle cx="2717" cy="1925" r="45"/>
            </g>
          </svg>
          <span 
            style={{ textDecoration: 'underline', fontWeight: 500, cursor: 'default', lineHeight: '1' }}
          >
            United States of America
          </span>
        </div>

        {/* Right Hand: Policy Links */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center', height: '24px' }}>
          <span style={{ color: '#000000', textDecoration: 'none', cursor: 'default', lineHeight: '1' }}>Sitemap</span>
          <span 
            onClick={() => onOpenModal('terms')}
            style={{ color: '#000000', cursor: 'pointer', lineHeight: '1' }}
          >
            Legal Notices
          </span>
          <span 
            onClick={() => onOpenModal('privacy')}
            style={{ color: '#000000', cursor: 'pointer', lineHeight: '1' }}
          >
            Privacy Policy
          </span>
          <span 
            onClick={() => onOpenModal('shipping')}
            style={{ color: '#000000', cursor: 'pointer', lineHeight: '1' }}
          >
            California Supply Chains Act
          </span>
          
          <span 
            onClick={() => onOpenModal('privacy')}
            style={{ 
              color: '#000000', 
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              lineHeight: '1'
            }}
          >
            <span>Your Privacy Choices</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 30 14" 
              style={{ height: '12px', marginLeft: '6px', verticalAlign: 'middle' }}
            >
              <path d="M7.4 12.8h14.8c4.1 0 7.4-3.3 7.4-7.4S26.3.6 22.2.6H7.4C3.3.6 0 3.9 0 8s3.3 4.8 7.4 4.8z" fill="#067FFF" />
              <path d="M22.2 12.8H7.4C3.3 12.8 0 9.5 0 5.4S3.3.6 7.4.6h14.8c4.1 0 7.4 3.3 7.4 7.4s-3.3 4.8-7.4 4.8z" fill="#067FFF" />
              <path d="M12 4.4L8 8.4l-2-2-1.4 1.4L8 11.2l5.4-5.4L12 4.4z" fill="#ffffff" />
              <path d="M21 4.4l-1.4 1.4 2.6 2.6-2.6 2.6 1.4 1.4 2.6-2.6 2.6 2.6 1.4-1.4-2.6-2.6 2.6-2.6-1.4-1.4-2.6 2.6-2.6-2.6z" fill="#ffffff" />
            </svg>
          </span>
        </div>
      </div>

      {/* Centered Large Logo wordmark */}
      <div 
        style={{ 
          textAlign: 'center', 
          fontSize: '3.5rem', 
          fontWeight: 300, 
          letterSpacing: '0.4em', 
          color: '#000000', 
          marginTop: '60px',
          fontFamily: 'var(--font-serif)',
          lineHeight: '1.2'
        }}
      >
        GOLDSTAGS
      </div>

      {/* Floating Chat Widget */}
      <div 
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          backgroundColor: '#ffffff',
          border: '1px solid #000000',
          borderRadius: '24px',
          padding: '10px 20px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          zIndex: 1000,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: "'Inter', sans-serif"
        }}
        onClick={onOpenContact}
      >
        <span style={{ fontSize: '14px', fontWeight: 600 }}>⚜</span>
        <span style={{ fontSize: '12px', fontWeight: 500, color: '#000000' }}>Chat with us</span>
        <span style={{ fontSize: '10px', color: '#000000' }}>▲</span>
      </div>

    </footer>
  );
}
