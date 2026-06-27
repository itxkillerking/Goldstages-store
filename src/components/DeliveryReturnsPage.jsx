import React from 'react';
import { Truck, Calendar, Home, MapPin, ArrowRight, ArrowLeftRight, RotateCcw } from 'lucide-react';

export default function DeliveryReturnsPage() {
  const deliveryOptions = [
    {
      title: "Saturday Delivery",
      description: "Saturday delivery service available for orders placed Sunday - Friday.",
      icon: Calendar
    },
    {
      title: "Next Business Day Delivery",
      description: "1 business day service available for orders placed Monday - Friday.",
      icon: Truck
    },
    {
      title: "Standard Delivery",
      description: "This delivery option has less carbon emissions than Air Delivery (on average for US mainland shipments). Receive your order within 1-5 business days.",
      icon: Home
    },
    {
      title: "Collect-in-Store",
      description: "Have your order delivered to the store of your choice within 1 business day (available in select Gold Stag boutiques).",
      icon: MapPin
    }
  ];

  const exchangeOptions = [
    {
      title: "Online Exchange",
      description: "Initiate your exchange easily in your Gold Stag online account profile."
    },
    {
      title: "In-Store Exchange",
      description: "Bring your purchase to a Gold Stag boutique to exchange in person (except partner retail locations)."
    },
    {
      title: "Exchange with an Advisor",
      description: "Contact our dedicated Client Services team to initiate your exchange."
    }
  ];

  const returnOptions = [
    {
      title: "Online Return",
      description: "Initiate your return online through your account profile to print a prepaid shipping label."
    },
    {
      title: "In-Store Return",
      description: "Bring your purchase to any official Gold Stag boutique for an immediate refund in person."
    },
    {
      title: "Return with an Advisor",
      description: "Contact our Client Services team to assist in scheduling a complimentary courier pickup."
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
            Delivery & Returns
          </span>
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

      {/* Main Content Container */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
        
        {/* Main Title Section */}
        <div style={{ marginBottom: '4rem' }}>
          <h1 style={{ 
            fontFamily: 'var(--font-sans)', 
            fontSize: '1.6rem', 
            fontWeight: 300, 
            lineHeight: '1.4', 
            color: '#000000', 
            margin: 0 
          }}>
            Information regarding delivery, exchanges, and returns of online orders.
          </h1>
        </div>

        {/* Section: Delivery Options */}
        <div style={{ marginBottom: '5rem', borderTop: '1px solid #eaeaea', paddingTop: '3rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2.5rem' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 300, color: '#000000', margin: 0, textTransform: 'uppercase' }}>
              Delivery Options
            </h2>
            <p style={{ fontSize: '0.85rem', color: '#666666', fontWeight: 300, margin: 0 }}>
              Please note that adding a personalization service will extend your delivery by several weeks depending on the product category.
            </p>
          </div>

          {/* Delivery Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '3rem 4rem' 
          }} className="delivery-grid">
            {deliveryOptions.map((opt, index) => {
              const IconComponent = opt.icon;
              return (
                <div key={index} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ 
                    padding: '0.75rem', 
                    borderRadius: '50%', 
                    backgroundColor: '#f6f6f6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <IconComponent size={20} strokeWidth={1.2} style={{ color: '#000000' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 500, color: '#000000', margin: 0 }}>
                      {opt.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', lineHeight: '1.5', color: '#666666', fontWeight: 300, margin: 0 }}>
                      {opt.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section: Exchanges */}
        <div style={{ marginBottom: '5rem', borderTop: '1px solid #eaeaea', paddingTop: '3rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 300, color: '#000000', margin: 0, textTransform: 'uppercase' }}>
              Exchanges (must be within 30 days of purchase)
            </h2>
          </div>

          {/* Exchanges List */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {exchangeOptions.map((opt, index) => (
              <div 
                key={index} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '1.5rem 0',
                  borderBottom: '1px solid #eaeaea' 
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 500, color: '#000000', margin: 0 }}>
                    {opt.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#666666', fontWeight: 300, margin: 0 }}>
                    {opt.description}
                  </p>
                </div>
                <ArrowRight size={18} strokeWidth={1.2} style={{ color: '#888888', marginLeft: '2rem' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Section: Returns */}
        <div style={{ marginBottom: '3rem', borderTop: '1px solid #eaeaea', paddingTop: '3rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 300, color: '#000000', margin: 0, textTransform: 'uppercase' }}>
              Returns (must be within 30 days of purchase)
            </h2>
          </div>

          {/* Returns List */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {returnOptions.map((opt, index) => (
              <div 
                key={index} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '1.5rem 0',
                  borderBottom: '1px solid #eaeaea' 
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 500, color: '#000000', margin: 0 }}>
                    {opt.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#666666', fontWeight: 300, margin: 0 }}>
                    {opt.description}
                  </p>
                </div>
                <ArrowRight size={18} strokeWidth={1.2} style={{ color: '#888888', marginLeft: '2rem' }} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
