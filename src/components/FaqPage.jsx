import React, { useState } from 'react';
import { Globe, Truck, RefreshCw, Gift, Package, ShoppingBag, ShieldCheck, Search, ChevronRight } from 'lucide-react';

export default function FaqPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('all');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const themes = [
    { id: 'all', label: 'All FAQs', icon: Globe },
    { id: 'corporate', label: 'Corporate Info', icon: ShieldCheck },
    { id: 'shipping', label: 'Shipping & Delivery', icon: Truck },
    { id: 'returns', label: 'Exchanges & Returns', icon: RefreshCw },
    { id: 'gifting', label: 'Gifting Services', icon: Gift },
    { id: 'orders', label: 'Orders & Payments', icon: Package },
    { id: 'products', label: 'Product Care', icon: ShoppingBag }
  ];

  const faqs = [
    { 
      q: "What is the Return & Exchange Policy?", 
      a: "We offer complimentary returns and exchanges within 30 days of delivery. All returned items must be in perfect, unused condition with all original packaging and tags attached.",
      theme: "returns"
    },
    { 
      q: "What shipping options are available?", 
      a: "Complimentary standard shipping is provided on all orders within the United States. Overnight and express delivery options are available at checkout for urgent orders.",
      theme: "shipping"
    },
    { 
      q: "What are the accepted payment methods?", 
      a: "We accept all major credit cards (Visa, MasterCard, American Express, Discover), Apple Pay, PayPal, and select luxury financing options (such as Affirm and Klarna) at checkout.",
      theme: "orders"
    },
    { 
      q: "How do I return or exchange my online purchase?", 
      a: "You can easily initiate a return online through your profile page to generate a prepaid shipping label. Alternatively, you can bring your item to any official Gold Stag boutique for immediate assistance.",
      theme: "returns"
    },
    { 
      q: "Where can I register my Lifetime Warranty?", 
      a: "All Founders Edition and Limited Edition purchases are auto-registered to your account upon checkout. You can verify your warranty status by logging into your profile or contacting our Client Advisors.",
      theme: "corporate"
    },
    { 
      q: "How can I obtain a duplicate invoice for my Gold Stag purchase?", 
      a: "You can download PDF copies of all past invoices from your Account dashboard. If you checked out as a guest, please contact our Client Services Team and we will email it to you.",
      theme: "orders"
    },
    {
      q: "Does Gold Stag offer complimentary gift wrapping?",
      a: "Yes. Every order is meticulously hand-packed in our signature Gold Stag amber box, finished with silk ribbon, and accompanied by a customizable gift card.",
      theme: "gifting"
    },
    {
      q: "How do I care for my Obsidian leather wallet?",
      a: "We recommend cleaning your leather goods with a soft, dry cloth and storing them in their original dust bag. Avoid prolonged exposure to moisture, direct heat, and strong light.",
      theme: "products"
    },
    {
      q: "Can I customize or monogram my leather goods?",
      a: "Yes. We offer complimentary hot-stamping and custom foil monogram services for our obsidian leather collection. You can specify details when placing your order.",
      theme: "corporate"
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTheme = selectedTheme === 'all' || faq.theme === selectedTheme;
    return matchesSearch && matchesTheme;
  });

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
            FAQ
          </span>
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

      {/* Main Content Area */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
        
        {/* Page Title & Search */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '4rem' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 300, color: '#000000', margin: 0, textTransform: 'uppercase' }}>
            FAQ
          </h1>
          <p style={{ fontSize: '0.9rem', color: '#666666', fontWeight: 300, margin: 0 }}>
            Find out more information with our FAQ page.
          </p>
          
          {/* Search Box */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            border: '1px solid #d5d5d5', 
            borderRadius: '4px',
            padding: '0.8rem 1.2rem', 
            width: '100%', 
            maxWidth: '550px',
            backgroundColor: '#fdfdfd',
            marginTop: '1rem'
          }}>
            <Search size={18} strokeWidth={1.5} style={{ color: '#888888', marginRight: '0.75rem' }} />
            <input 
              type="text"
              placeholder="How can we assist you?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                fontSize: '0.95rem',
                color: '#000000',
                width: '100%',
                fontWeight: 300,
                background: 'transparent',
                fontFamily: 'var(--font-sans)'
              }}
            />
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="faq-page-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.2fr 2fr', 
          gap: '4rem' 
        }}>
          
          {/* Left Column: Themes Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0, color: '#000000' }}>
              Themes
            </h2>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '1px',
              backgroundColor: '#eaeaea',
              border: '1px solid #eaeaea'
            }}>
              {themes.map((theme) => {
                const IconComponent = theme.icon;
                const isSelected = selectedTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => {
                      setSelectedTheme(theme.id);
                      setOpenFaqIndex(null);
                    }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.75rem',
                      padding: '2rem 1rem',
                      backgroundColor: isSelected ? '#faf9f8' : '#ffffff',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textAlign: 'center'
                    }}
                    className="faq-theme-card"
                  >
                    <IconComponent 
                      size={20} 
                      strokeWidth={1.2} 
                      style={{ 
                        color: '#000000',
                        opacity: isSelected ? 1 : 0.6
                      }} 
                    />
                    <span style={{ 
                      fontSize: '0.75rem', 
                      fontWeight: isSelected ? 600 : 400, 
                      letterSpacing: '0.02em',
                      color: '#000000',
                      fontFamily: 'var(--font-sans)'
                    }}>
                      {theme.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Accordion Questions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0, color: '#000000' }}>
              Frequent Questions
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div 
                      key={idx} 
                      style={{ 
                        borderBottom: '1px solid #eaeaea',
                        padding: '1.25rem 0',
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
                          fontSize: '1rem', 
                          fontWeight: 500, 
                          fontFamily: 'var(--font-sans)', 
                          letterSpacing: '0.01em',
                          textTransform: 'none',
                          lineHeight: '1.4'
                        }}>
                          {faq.q}
                        </span>
                        <span style={{ 
                          fontSize: '1.2rem', 
                          fontWeight: 300, 
                          color: '#888888',
                          marginLeft: '1rem',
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
                        marginTop: isOpen ? '0.75rem' : '0'
                      }}>
                        <p style={{ 
                          fontSize: '0.88rem', 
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
                })
              ) : (
                <div style={{ padding: '3rem 0', textAlign: 'center', color: '#888888', fontSize: '0.9rem', fontWeight: 300 }}>
                  No frequent questions found matching your selection.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Contact Client Services Link Banner */}
        <div style={{ 
          marginTop: '6rem', 
          borderTop: '1px solid #eaeaea', 
          paddingTop: '4rem', 
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 400, color: '#000000', margin: 0, letterSpacing: '0.02em' }}>
            Still need assistance?
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#666666', fontWeight: 300, margin: '0 0 1rem 0' }}>
            Our Client Services Team is happy to connect with you.
          </p>
          <a 
            href="#/contact"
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
              cursor: 'pointer',
              textDecoration: 'none'
            }} className="contact-action-btn-primary">
            Contact Us
          </a>
        </div>

      </div>
    </div>
  );
}
