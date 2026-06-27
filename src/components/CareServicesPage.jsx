import React from 'react';
import { ShoppingBag, Globe, Sparkles, Type, Settings, Package } from 'lucide-react';

export default function CareServicesPage() {
  const careCategories = [
    { label: "LEATHER GOODS", icon: ShoppingBag },
    { label: "TRAVEL ACCESSORIES", icon: Globe },
    { label: "EXOTIC LEATHERS", icon: Sparkles },
    { label: "MONOGRAMMING", icon: Type },
    { label: "HARDWARE CARE", icon: Settings },
    { label: "STORAGE & GIFTING", icon: Package }
  ];

  const repairServices = [
    {
      title: "Stitching & Edge Coloring",
      description: "Over time, high-wear areas may require restitching. Our artisans will restore the hand-finished edge coloring and renew loose seams."
    },
    {
      title: "Hardware & Zipper Restorations",
      description: "Repair or replacement of premium brass snap buttons, snaps, zipper tracks, and custom monogrammed clasps."
    },
    {
      title: "Leather Conditioning & Patina Restoration",
      description: "Professional leather nourishing treatment to restore the natural moisture, clear scuffs, and enhance the beautiful organic aging process."
    }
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
          <a href="#/contact" style={{ 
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
            Contact Us
          </a>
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
            Care Services
          </span>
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
          borderRadius: '4px',
          maxWidth: '1200px',
          margin: '0 auto'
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

      {/* Main Content Area */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
        
        {/* Page Title */}
        <h1 style={{ 
          fontFamily: 'var(--font-serif)', 
          fontSize: '2.5rem', 
          fontWeight: 300, 
          color: '#000000', 
          margin: '0 0 4rem 0', 
          textTransform: 'uppercase' 
        }}>
          Care Services
        </h1>

        {/* 2-Column Grid */}
        <div className="care-services-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.8fr 1.2fr', 
          gap: '5rem' 
        }}>
          
          {/* Left Column: Product Care & Repairs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
            
            {/* Section: Product Care */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <h2 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0, color: '#000000' }}>
                Product Care
              </h2>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(3, 1fr)', 
                gap: '1px',
                backgroundColor: '#eaeaea',
                border: '1px solid #eaeaea'
              }}>
                {careCategories.map((cat, idx) => {
                  const Icon = cat.icon;
                  return (
                    <a
                      key={idx}
                      href="#/faq"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        padding: '3rem 1rem',
                        backgroundColor: '#ffffff',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s ease',
                        textDecoration: 'none',
                        textAlign: 'center'
                      }}
                      className="care-category-card"
                    >
                      <Icon size={24} strokeWidth={1.2} style={{ color: '#000000' }} />
                      <span style={{ 
                        fontSize: '0.75rem', 
                        fontWeight: 500, 
                        letterSpacing: '0.05em', 
                        color: '#000000'
                      }}>
                        {cat.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Section: Repair Services */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', borderTop: '1px solid #eaeaea', paddingTop: '4rem' }}>
              <h2 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0, color: '#000000' }}>
                Repair Services
              </h2>
              
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: '#555555', fontWeight: 300, margin: 0 }}>
                Gold Stag creations are crafted to accompany you for a lifetime. To preserve their beauty and functionality over the years, we offer premium restoration services carried out by our master leather artisans.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', marginTop: '1rem' }}>
                {repairServices.map((service, idx) => (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 500, color: '#000000', margin: 0 }}>
                      {service.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', lineHeight: '1.6', color: '#666666', fontWeight: 300, margin: 0 }}>
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem' }}>
                <a 
                  href="#/email-us" 
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #000000',
                    borderRadius: '24px',
                    padding: '12px 48px',
                    color: '#ffffff',
                    backgroundColor: '#000000',
                    fontSize: '0.85rem',
                    fontWeight: 400,
                    textDecoration: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  className="contact-action-btn-primary"
                >
                  Request Care Service
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Contact Us Card */}
          <div style={{ position: 'relative' }}>
            <div style={{ 
              position: 'sticky', 
              top: '120px', 
              backgroundColor: '#f6f6f6', 
              padding: '3rem 2.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              borderRadius: '4px'
            }}>
              <h2 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0, color: '#000000' }}>
                Contact Us
              </h2>
              <p style={{ fontSize: '0.88rem', lineHeight: '1.6', color: '#555555', fontWeight: 300, margin: 0 }}>
                Reach out to our Client Services team for personalized assistance regarding care guidelines or to initiate a restoration request.
              </p>
              
              <a 
                href="#/contact" 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#000000',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '24px',
                  padding: '12px 24px',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all 0.2s'
                }}
                className="contact-action-btn-primary"
              >
                Contact Client Advisors
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
