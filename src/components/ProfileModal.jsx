import React from 'react';
import { X, LogOut, Package, Clock, ShieldCheck, UserCheck, Inbox } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProfileModal({ isOpen, onClose }) {
  const { currentUser, logoutUser, getUserOrders } = useCart();
  
  if (!isOpen || !currentUser) return null;

  const orders = getUserOrders();

  const handleLogoutClick = () => {
    logoutUser();
    onClose();
  };

  return (
    <div className="modal-overlay open" style={{ zIndex: 10002 }}>
      
      {/* Liquid background blobs */}
      <div className="liquid-bg-container">
        <div className="liquid-blob blob-1" style={{ background: 'radial-gradient(circle, rgba(185, 134, 32, 0.15) 0%, transparent 60%)' }}></div>
        <div className="liquid-blob blob-3" style={{ background: 'radial-gradient(circle, rgba(100, 180, 100, 0.08) 0%, transparent 60%)' }}></div>
      </div>

      <div className="liquid-glass-card profile-card" style={{ maxWidth: '640px', width: '100%' }}>
        <button 
          className="auth-modal-close" 
          onClick={onClose}
          aria-label="Close dashboard"
        >
          <X size={18} />
        </button>

        {/* Dashboard Header */}
        <div className="auth-card-header" style={{ borderBottom: '1px solid var(--border-dim)', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
          <div className="auth-logo-badge" style={{ background: 'rgba(185, 134, 32, 0.08)' }}>
            <UserCheck size={26} className="logo-badge-icon" />
          </div>
          <h3 className="auth-card-title">Goldstags Client Cabinet</h3>
          <p className="auth-card-subtitle" style={{ color: 'hsl(var(--text-muted))', wordBreak: 'break-all' }}>
            Authenticated Client: <strong>{currentUser.email}</strong>
          </p>
        </div>

        {/* Orders list / Profile details */}
        <div className="modal-body profile-dashboard-body" style={{ padding: 0, maxHeight: '60vh', overflowY: 'auto' }}>
          <h4 className="section-subtitle" style={{ fontSize: '0.75rem', marginBottom: '1rem', textAlign: 'left' }}>Your Acquisition History</h4>
          
          {orders.length === 0 ? (
            <div className="cart-empty-state" style={{ padding: '2.5rem 1rem' }}>
              <Inbox className="empty-icon" style={{ opacity: 0.4, width: '40px', height: '40px' }} />
              <h4 style={{ fontSize: '1rem', marginTop: '0.75rem' }}>No curations requested yet</h4>
              <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', maxWidth: '280px', color: 'hsl(var(--text-muted))' }}>
                Your order queue is currently clear. Once you secure camp blades or performance parkas, they will display here.
              </p>
            </div>
          ) : (
            <div className="order-history-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {orders.map((order) => (
                <div className="order-history-card" key={order.id}>
                  {/* Card top banner */}
                  <div className="order-history-card-header">
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span className="order-history-id">{order.id}</span>
                      <span className="order-history-date">
                        <Clock size={12} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />
                        {order.date}
                      </span>
                    </div>
                    <span className="order-status-badge curation">
                      <Package size={12} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />
                      {order.status}
                    </span>
                  </div>

                  {/* Purchased items list */}
                  <div className="order-history-items">
                    {order.items.map((item) => (
                      <div className="order-history-item-row" key={item.id}>
                        <span className="order-history-item-name">
                          {item.title} <strong style={{ color: 'hsl(var(--amber-gold))' }}>x{item.quantity}</strong>
                        </span>
                        <span className="order-history-item-price">${item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Summary footer */}
                  <div className="order-history-summary">
                    <div className="order-history-shipment-details">
                      <span>Shipment: {order.shipping.fullName} • {order.shipping.phone}</span>
                    </div>
                    <div className="order-history-total-row">
                      <span style={{ color: 'hsl(var(--text-muted))', fontSize: '0.8rem' }}>Payment via {order.payment.method === 'cod' ? 'COD' : 'Mobile Pay'}</span>
                      <span>Total Secured: <strong style={{ color: 'hsl(var(--text-silk))', fontSize: '1.05rem', fontFamily: 'var(--font-serif)' }}>${order.total}</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action footer */}
        <div style={{ borderTop: '1px solid var(--border-dim)', paddingTop: '1.25rem', marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>
            <ShieldCheck size={14} style={{ color: 'hsl(var(--amber-gold))' }} />
            <span>Secure Encryption Active</span>
          </div>
          <button 
            className="btn-secondary-action" 
            onClick={handleLogoutClick}
            style={{ width: 'auto', marginTop: 0, padding: '0.6rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
