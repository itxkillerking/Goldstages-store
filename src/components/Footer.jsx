import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function Footer({ onOpenModal, onOpenContact }) {
  const [email, setEmail] = useState('');
  const [signedUp, setSignedUp] = useState(false);
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() !== '') {
      setSignedUp(true);
      setEmail('');
    }
  };

  const AccordionItem = ({ title, id, children }) => {
    const isOpen = openSection === id;
    return (
      <div style={{ borderBottom: '1px solid #e5e5e5' }}>
        <button
          onClick={() => toggleSection(id)}
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.25rem 0',
            background: 'none',
            border: 'none',
            color: '#000000',
            fontSize: '0.9rem',
            cursor: 'pointer',
            textAlign: 'left',
            fontFamily: "'Inter', sans-serif"
          }}
        >
          {title}
          {isOpen ? <Minus size={16} color="#000000" /> : <Plus size={16} color="#000000" />}
        </button>
        <div 
          style={{ 
            maxHeight: isOpen ? '500px' : '0', 
            overflow: 'hidden', 
            transition: 'max-height 0.3s ease-in-out' 
          }}
        >
          <div style={{ paddingBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {children}
          </div>
        </div>
      </div>
    );
  };

  return (
    <footer 
      className="site-footer" 
      style={{ 
        backgroundColor: '#ffffff', 
        color: '#000000', 
        fontFamily: "'Inter', sans-serif", 
        padding: '3rem 0', 
        position: 'relative',
        borderTop: '1px solid #e5e5e5'
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1.5rem', paddingBottom: '3rem' }}>
        
        {/* Header Text */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ 
            fontFamily: 'var(--font-serif)', 
            fontSize: '1.8rem', 
            fontWeight: 500, 
            letterSpacing: '0.2em', 
            margin: '0 0 1rem 0',
            background: 'linear-gradient(135deg, #19110b 30%, #b98620 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            GOLDSTAGS
          </h2>
          <div style={{ fontSize: '0.9rem', letterSpacing: '0.05em' }}>
            <a href="#/category/Knives" style={{ color: '#000000', textDecoration: 'none' }}>Knives</a> -{' '}
            <a href="#/category/Jackets" style={{ color: '#000000', textDecoration: 'none' }}>Jackets</a> -{' '}
            <a href="#/categories" style={{ color: '#000000', textDecoration: 'none' }}>View All</a>
          </div>
        </div>

        {/* Accordion List */}
        <div style={{ borderTop: '1px solid #e5e5e5', marginBottom: '3rem' }}>
          
          <AccordionItem title="Help" id="help">
            <a href="tel:+13074008241" style={{ color: '#555555', textDecoration: 'none', fontSize: '0.85rem' }}>+1.307.GOLDSTAGS</a>
            <button onClick={onOpenContact} style={{ background: 'none', border: 'none', color: '#555555', textDecoration: 'none', fontSize: '0.85rem', textAlign: 'left', padding: 0, cursor: 'pointer' }}>Chat with us</button>
            <button onClick={() => onOpenModal('refund')} style={{ background: 'none', border: 'none', color: '#555555', textDecoration: 'none', fontSize: '0.85rem', textAlign: 'left', padding: 0, cursor: 'pointer' }}>FAQs</button>
          </AccordionItem>

          <AccordionItem title="Services" id="services">
            <a href="#/about" style={{ color: '#555555', textDecoration: 'none', fontSize: '0.85rem' }}>Personalization</a>
            <a href="#/" style={{ color: '#555555', textDecoration: 'none', fontSize: '0.85rem' }}>Art of Gifting</a>
          </AccordionItem>

          <AccordionItem title="About Goldstags" id="about">
            <a href="#/about" style={{ color: '#555555', textDecoration: 'none', fontSize: '0.85rem' }}>About Us</a>
            <button onClick={() => onOpenModal('terms')} style={{ background: 'none', border: 'none', color: '#555555', textDecoration: 'none', fontSize: '0.85rem', textAlign: 'left', padding: 0, cursor: 'pointer' }}>Terms and Policies</button>
          </AccordionItem>

          <AccordionItem title="Connect" id="connect">
            <p style={{ color: '#555555', fontSize: '0.85rem', lineHeight: '1.5', margin: '0 0 1rem 0' }}>
              Subscribe for exclusive email and SMS updates and receive the latest news from Goldstags.
            </p>
            {signedUp ? (
              <p style={{ fontSize: '0.85rem', color: '#000000', margin: 0 }}>Thank you for subscribing.</p>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', borderBottom: '1px solid #000000', paddingBottom: '0.25rem' }}>
                <input 
                  type="email" 
                  placeholder="Email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ 
                    border: 'none', 
                    outline: 'none', 
                    fontSize: '0.85rem', 
                    width: '100%', 
                    color: '#000000',
                    background: 'transparent'
                  }}
                />
                <button type="submit" style={{ background: 'none', border: 'none', color: '#000000', cursor: 'pointer', padding: '0 5px' }}>→</button>
              </form>
            )}
          </AccordionItem>

        </div>

        {/* Sub-footer Links */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', fontSize: '0.85rem' }}>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
            <span style={{ color: '#000000', cursor: 'default' }}>Sitemap</span>
            <span onClick={() => onOpenModal('terms')} style={{ color: '#000000', cursor: 'pointer' }}>Legal & Privacy</span>
            <span onClick={() => onOpenModal('privacy')} style={{ color: '#000000', cursor: 'pointer' }}>Cookies</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ color: '#555555' }}>Ship to :</span>
            <span style={{ fontSize: '1rem', fontWeight: 600 }}>US</span>
            <span style={{ color: '#000000', textDecoration: 'underline', cursor: 'pointer' }}>United States of America</span>
          </div>

        </div>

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
          color: '#000000',
          fontFamily: "'Inter', sans-serif"
        }}
        onClick={onOpenContact}
      >
        <span style={{ fontSize: '14px', fontWeight: 600 }}>⚜</span>
        <span style={{ fontSize: '12px', fontWeight: 500 }}>Chat with us</span>
        <span style={{ fontSize: '10px' }}>▲</span>
      </div>

    </footer>
  );
}
