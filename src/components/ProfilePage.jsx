import React from 'react';
import { LogOut, Package, Clock, ShieldCheck, UserCheck, Inbox, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProfilePage({ onOpenAuth }) {
  const { currentUser, logoutUser, getUserOrders } = useCart();

  const handleLogoutClick = () => {
    logoutUser();
    window.location.hash = '#/';
  };

  const handleShopNow = () => {
    window.location.hash = '#/';
  };

  if (!currentUser) {
    return (
      <main className="profile-page container" style={{ paddingTop: '140px', paddingBottom: '80px', display: 'flex', justifyContent: 'center' }}>
        <div className="glass-panel" style={{ maxWidth: '500px', width: '100%', padding: '3.5rem 2.5rem', borderRadius: '24px', textAlign: 'center' }}>
          <div 
            style={{ 
              width: '64px', 
              height: '64px', 
              borderRadius: '50%', 
              background: 'rgba(185, 134, 32, 0.1)', 
              border: '1px solid var(--border-glass)',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1.5rem',
              color: 'hsl(var(--amber-gold))'
            }}
          >
            <UserCheck size={30} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '1rem' }}>Cabinet Access Restricted</h2>
          <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '2rem' }}>
            Please sign in or register a Goldstags account session to review your active order histories, delivery statuses, and custom client credentials.
          </p>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={onOpenAuth}>
            Access Sign-In Portal
          </button>
        </div>
      </main>
    );
  }

  const orders = getUserOrders();

  return (
    <main className="profile-page container" style={{ paddingTop: '130px', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Header Back Link */}
        <button 
          onClick={handleShopNow}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'none',
            border: 'none',
            color: 'hsl(var(--text-muted))',
            fontWeight: 600,
            cursor: 'pointer',
            marginBottom: '2rem',
            fontSize: '0.9rem'
          }}
        >
          <ArrowLeft size={16} />
          <span>Return to Boutique</span>
        </button>

        {/* Profile Details Bar */}
        <div 
          className="glass-panel" 
          style={{ 
            padding: '2.5rem', 
            borderRadius: '20px', 
            border: '1px solid var(--border-glass)',
            boxShadow: 'var(--shadow-heavy)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem',
            marginBottom: '3rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div 
              style={{ 
                background: 'rgba(185, 134, 32, 0.08)',
                border: '1px solid var(--border-glass)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'hsl(var(--amber-gold))'
              }}
            >
              <UserCheck size={28} />
            </div>
            <div>
              <span className="section-subtitle font-sans" style={{ fontSize: '0.75rem', marginBottom: '0.2rem', display: 'block' }}>Verified Client Profile</span>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', margin: 0 }}>{currentUser.email}</h1>
            </div>
          </div>

          <button 
            className="btn-secondary" 
            onClick={handleLogoutClick}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}
          >
            <LogOut size={16} />
            Sign Out Session
          </button>
        </div>

        {/* Acquisition History Section */}
        <div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-dim)', paddingBottom: '0.75rem' }}>
            Acquisition History Queue
          </h2>

          {orders.length === 0 ? (
            <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', borderRadius: '16px' }}>
              <Inbox size={40} style={{ color: 'hsl(var(--amber-gold))', opacity: 0.5, marginBottom: '1.25rem' }} />
              <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '0.75rem' }}>No Curations Found</h3>
              <p style={{ maxWidth: '380px', margin: '0 auto 1.75rem' }}>
                You have not requested any curations. Explore our Damascus blades, technical shells, or small leather goods.
              </p>
              <button className="btn-primary" onClick={handleShopNow}>
                Discover Masterpieces
              </button>
            </div>
          ) : (
            <div className="order-history-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {orders.map((order) => (
                <div 
                  className="order-history-card" 
                  key={order.id}
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border-dim)',
                    borderRadius: '16px',
                    padding: '1.75rem',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.01)'
                  }}
                >
                  {/* Card Header */}
                  <div 
                    className="order-history-card-header"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottom: '1px solid var(--border-dim)',
                      paddingBottom: '1rem',
                      marginBottom: '1.25rem'
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span className="order-history-id" style={{ fontWeight: 800, color: 'hsl(var(--text-silk))' }}>{order.id}</span>
                      <span className="order-history-date" style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>
                        <Clock size={12} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />
                        {order.date}
                      </span>
                    </div>
                    <span 
                      className="order-status-badge curation"
                      style={{
                        background: 'rgba(185, 134, 32, 0.08)',
                        border: '1px solid var(--border-glass)',
                        color: 'hsl(var(--amber-gold))',
                        padding: '0.4rem 0.8rem',
                        borderRadius: '50px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}
                    >
                      <Package size={12} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />
                      {order.status}
                    </span>
                  </div>

                  {/* Purchased Items List */}
                  <div className="order-history-items" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    {order.items.map((item) => (
                      <div 
                        className="order-history-item-row" 
                        key={item.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.92rem',
                          color: 'hsl(var(--text-silk))'
                        }}
                      >
                        <span>
                          {item.title} <strong style={{ color: 'hsl(var(--amber-gold))' }}>x{item.quantity}</strong>
                        </span>
                        <strong style={{ fontWeight: 700 }}>${item.price * item.quantity}</strong>
                      </div>
                    ))}
                  </div>

                  {/* Summary Footer */}
                  <div 
                    className="order-history-summary"
                    style={{
                      borderTop: '1px solid var(--border-dim)',
                      paddingTop: '1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '1rem',
                      fontSize: '0.82rem',
                      color: 'hsl(var(--text-muted))'
                    }}
                  >
                    <span>Shipment Target: <strong>{order.shipping.fullName}</strong> • {order.shipping.phone}</span>
                    <span style={{ fontSize: '0.95rem', color: 'hsl(var(--text-silk))' }}>
                      Grand Total: <strong style={{ color: 'hsl(var(--text-silk))', fontSize: '1.1rem', fontFamily: 'var(--font-serif)' }}>${order.total}</strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cabinet Security Footnote */}
        <div style={{ marginTop: '3.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>
          <ShieldCheck size={14} style={{ color: 'hsl(var(--amber-gold))' }} />
          <span>Full 256-Bit Cabinet Protection Active</span>
        </div>

      </div>
    </main>
  );
}
