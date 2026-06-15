import React, { useState } from 'react';
import { Trash2, ShoppingCart, CreditCard, ChevronRight, ChevronLeft, Check, Sparkles, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage({ onRequireAuth }) {
  const { cart, cartSubtotal, updateQuantity, removeItem, clearCart, currentUser, recordOrder } = useCart();
  const [step, setStep] = useState(1); // Steps: 1: Cart, 2: Shipping, 3: Payment, 4: Success

  // Form states
  const [shipping, setShipping] = useState({
    fullName: '',
    phone: '',
    address: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('cod'); // cod, jazzcash, easypaisa
  const [transactionId, setTransactionId] = useState('');
  
  // Validation errors
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState(null);

  // Input handlers
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShipping(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Step 2 Validation (Shipping Info)
  const validateShipping = () => {
    const newErrors = {};
    if (!shipping.fullName.trim()) newErrors.fullName = 'Full Name is required';
    
    // Strict 11-digit validation for mobile
    const phoneRegex = /^\d{11}$/;
    if (!shipping.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(shipping.phone.replace(/[-\s]/g, ''))) {
      newErrors.phone = 'Phone number must be exactly 11 digits';
    }
    
    if (!shipping.address.trim()) newErrors.address = 'Complete Address is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Step 3 Validation (Payment Select)
  const validatePayment = () => {
    const newErrors = {};
    if (paymentMethod !== 'cod') {
      const tidRegex = /^\d{11}$/;
      if (!transactionId.trim()) {
        newErrors.tid = '11-digit Transaction ID (TID) is required';
      } else if (!tidRegex.test(transactionId.trim())) {
        newErrors.tid = 'TID must be exactly 11 digits';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!currentUser) {
        if (onRequireAuth) {
          onRequireAuth();
        }
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (validateShipping()) {
        setStep(3);
      }
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Form Submission
  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!validatePayment()) return;

    setIsSubmitting(true);

    try {
      // Record order in local database context
      const recorded = recordOrder(
        shipping,
        { method: paymentMethod, transactionId },
        cart,
        cartSubtotal
      );

      // Store local receipt for final success screen
      setOrderReceipt({
        orderId: recorded.id,
        customerName: recorded.shipping.fullName,
        phone: recorded.shipping.phone,
        method: recorded.payment.method === 'cod' ? 'Cash on Delivery (COD)' : (recorded.payment.method === 'jazzcash' ? 'JazzCash Mobile Pay' : 'EasyPaisa Mobile Pay'),
        total: recorded.total
      });

      // Clear the cart globally
      clearCart();
      
      // Transition to final success step
      setStep(4);
    } catch (err) {
      console.error('Error executing checkout submission:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="cart-page container" style={{ paddingTop: '130px', paddingBottom: '80px' }}>
      {/* Checkout step indicator node */}
      {step < 4 && cart.length > 0 && (
        <div style={{ maxWidth: '800px', margin: '0 auto 3rem' }}>
          <div className="checkout-steps">
            <div className={`step-node ${step >= 1 ? 'completed' : ''} ${step === 1 ? 'active' : ''}`}>
              {step > 1 ? <Check size={14} /> : '1'}
              <span className="step-label">Bag</span>
            </div>
            <div className="step-line"></div>
            <div className={`step-node ${step >= 2 ? 'completed' : ''} ${step === 2 ? 'active' : ''}`}>
              {step > 2 ? <Check size={14} /> : '2'}
              <span className="step-label">Shipping</span>
            </div>
            <div className="step-line"></div>
            <div className={`step-node ${step >= 3 ? 'completed' : ''} ${step === 3 ? 'active' : ''}`}>
              {step > 3 ? <Check size={14} /> : '3'}
              <span className="step-label">Payment</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Checkout View Grid */}
      <div className={step === 4 || cart.length === 0 ? "" : "checkout-main-grid"} style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Left Hand: Interactive form, cart details or receipts */}
        <div className="checkout-left-panel">
          {/* STEP 1: CART REVIEW */}
          {step === 1 && (
            <>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem 0' }} className="glass-panel">
                  <ShoppingCart size={48} style={{ color: 'hsl(var(--amber-gold))', marginBottom: '1.5rem' }} />
                  <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Your Bag is Empty</h2>
                  <p style={{ maxWidth: '450px', margin: '0 auto 2rem' }}>
                    Choose from our collection of hand-forged blades, technical jackets, and premium leather accessories to load your cabinet.
                  </p>
                  <button className="btn-primary" onClick={() => window.location.hash = '#/'}>
                    Explore Masterpieces
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '1rem' }}>Review Shopping Bag</h2>
                  
                  <div className="cart-items-collection" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {cart.map((item) => (
                      <div 
                        className="cart-page-item" 
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1.5rem',
                          background: '#ffffff',
                          padding: '1.25rem',
                          borderRadius: '16px',
                          border: '1px solid var(--border-dim)'
                        }}
                      >
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '12px', border: '1px solid var(--border-dim)' }} 
                        />
                        <div style={{ flexGrow: 1 }}>
                          <span className="product-category" style={{ fontSize: '0.7rem' }}>{item.category}</span>
                          <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', fontWeight: 700, margin: '0.15rem 0' }}>{item.title}</h4>
                          <span style={{ fontSize: '0.9rem', color: 'hsl(var(--amber-gold))', fontWeight: 700 }}>${item.price} each</span>
                        </div>
                        
                        {/* Quantity controls */}
                        <div className="qty-control" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                          <span className="qty-num" style={{ minWidth: '24px', textAlign: 'center', fontWeight: 700 }}>{item.quantity}</span>
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>

                        <span style={{ fontSize: '1.1rem', fontWeight: 800, minWidth: '70px', textAlign: 'right' }}>
                          ${item.price * item.quantity}
                        </span>

                        <button 
                          className="cart-item-remove" 
                          onClick={() => removeItem(item.id)}
                          style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer', padding: '0.5rem' }}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* STEP 2: SHIPPING DETAILS FORM */}
          {step === 2 && (
            <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: '20px' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '1.5rem' }}>Shipping Credentials</h2>
              
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">Full Recipient Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  className="form-input"
                  placeholder="e.g. Alexander Vance"
                  value={shipping.fullName}
                  onChange={handleShippingChange}
                  required
                />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">Mobile Contact (11 Digits)</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="form-input"
                  placeholder="e.g. 03001234567"
                  value={shipping.phone}
                  onChange={handleShippingChange}
                  required
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="address">Complete Physical Address</label>
                <textarea
                  id="address"
                  name="address"
                  className="form-input"
                  placeholder="Street Address, Appt, City"
                  rows={3}
                  value={shipping.address}
                  onChange={handleShippingChange}
                  required
                />
                {errors.address && <span className="form-error">{errors.address}</span>}
              </div>
            </div>
          )}

          {/* STEP 3: SECURE PAYMENT OPTIONS */}
          {step === 3 && (
            <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: '20px' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '1.5rem' }}>Securing Transaction</h2>
              
              <div className="payment-options-grid" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {/* Cash on Delivery */}
                <div 
                  className={`payment-card ${paymentMethod === 'cod' ? 'selected' : ''}`}
                  onClick={() => { setPaymentMethod('cod'); setErrors({}); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    padding: '1.25rem',
                    border: '1px solid var(--border-dim)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  <div className="payment-radio"></div>
                  <div>
                    <span style={{ display: 'block', fontWeight: 700 }}>Cash on Delivery (COD)</span>
                    <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Pay with physical cash upon delivery.</span>
                  </div>
                </div>

                {/* JazzCash Mobile Transfer */}
                <div 
                  className={`payment-card ${paymentMethod === 'jazzcash' ? 'selected' : ''}`}
                  onClick={() => { setPaymentMethod('jazzcash'); setErrors({}); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    padding: '1.25rem',
                    border: '1px solid var(--border-dim)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  <div className="payment-radio"></div>
                  <div>
                    <span style={{ display: 'block', fontWeight: 700 }}>JazzCash Wallet Transfer</span>
                    <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Transfer directly and input transaction proof.</span>
                  </div>
                </div>

                {/* EasyPaisa Mobile Transfer */}
                <div 
                  className={`payment-card ${paymentMethod === 'easypaisa' ? 'selected' : ''}`}
                  onClick={() => { setPaymentMethod('easypaisa'); setErrors({}); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    padding: '1.25rem',
                    border: '1px solid var(--border-dim)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  <div className="payment-radio"></div>
                  <div>
                    <span style={{ display: 'block', fontWeight: 700 }}>EasyPaisa Wallet Transfer</span>
                    <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Transfer directly and input transaction proof.</span>
                  </div>
                </div>
              </div>

              {/* Mobile Wallet Details */}
              {paymentMethod !== 'cod' && (
                <div className="manual-payment-block" style={{ padding: '1.5rem', background: 'rgba(20, 23, 31, 0.02)', borderRadius: '12px', border: '1px solid var(--border-dim)', marginBottom: '1.5rem' }}>
                  <div className="merchant-details" style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                      <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>Account Title:</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>PEROZE KAMAL</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                      <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>Merchant Number:</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>+1 3074008241</span>
                    </div>
                  </div>
                  
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">11-Digit Transaction ID (TID)</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. 17797227362"
                      value={transactionId}
                      onChange={(e) => {
                        setTransactionId(e.target.value);
                        if (errors.tid) setErrors(prev => ({ ...prev, tid: '' }));
                      }}
                      required
                    />
                    {errors.tid && <span className="form-error">{errors.tid}</span>}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: ORDER SUCCESS RECEIPT */}
          {step === 4 && orderReceipt && (
            <div className="order-success-container glass-panel" style={{ padding: '3.5rem', borderRadius: '24px', textAlign: 'center' }}>
              <div 
                className="success-icon-wrap" 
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
                <Sparkles size={32} />
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.25rem', marginBottom: '1rem' }}>Order Secured</h2>
              <p style={{ maxWidth: '500px', margin: '0 auto 2.5rem', color: 'hsl(var(--text-muted))' }}>
                Thank you for choosing Goldstags, {orderReceipt.customerName}. Your order has been registered for curation.
              </p>

              {/* Invoice receipt */}
              <div 
                className="order-receipt-card"
                style={{
                  maxWidth: '500px',
                  margin: '0 auto 2.5rem',
                  border: '1px solid var(--border-glass)',
                  borderRadius: '16px',
                  padding: '2rem',
                  background: 'hsl(var(--text-silk))',
                  color: '#ffffff',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ opacity: 0.7 }}>Order ID</span>
                  <span style={{ fontWeight: 800, color: 'hsl(var(--amber-gold))' }}>{orderReceipt.orderId}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ opacity: 0.7 }}>Recipient Name</span>
                  <span>{orderReceipt.customerName}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ opacity: 0.7 }}>Mobile Number</span>
                  <span>{orderReceipt.phone}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <span style={{ opacity: 0.7 }}>Payment Channel</span>
                  <span>{orderReceipt.method}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '1rem' }}>
                  <span style={{ fontWeight: 700 }}>Grand Total</span>
                  <span style={{ fontWeight: 900, color: 'hsl(var(--amber-gold))', fontSize: '1.35rem' }}>${orderReceipt.total}</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
                <button className="btn-primary" onClick={() => window.location.hash = '#/'}>
                  Continue Shopping
                </button>
                <button className="btn-secondary" onClick={() => window.location.hash = '#/profile'}>
                  View Cabinet Orders
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Hand: Summary of costs and wizard flow buttons */}
        {step < 4 && cart.length > 0 && (
          <aside 
            className="checkout-summary-panel glass-panel"
            style={{
              padding: '2rem',
              borderRadius: '20px',
              border: '1px solid var(--border-glass)',
              boxShadow: 'var(--shadow-heavy)',
              position: 'sticky',
              top: '100px'
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', marginBottom: '1.5rem' }}>Order Details</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'hsl(var(--text-muted))' }}>Items Subtotal</span>
                <span>${cartSubtotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'hsl(var(--text-muted))' }}>Luxury Shipping</span>
                <span style={{ color: 'hsl(var(--amber-gold))', fontWeight: 700 }}>Complimentary</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-dim)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                <strong style={{ fontSize: '1.05rem' }}>Grand Total (USD)</strong>
                <strong style={{ fontSize: '1.15rem', color: 'hsl(var(--amber-gold))' }}>${cartSubtotal}</strong>
              </div>
            </div>

            {/* Action buttons based on steps */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {step < 3 ? (
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleNextStep}>
                  Proceed to Checkout
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button 
                  className="btn-primary" 
                  style={{ width: '100%', justifyContent: 'center' }} 
                  onClick={handleSubmitOrder}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Securing Curation...' : 'Place Secure Order'}
                  <CreditCard size={16} />
                </button>
              )}

              {step > 1 && (
                <button 
                  className="btn-secondary" 
                  style={{ width: '100%', justifyContent: 'center' }} 
                  onClick={handlePrevStep}
                >
                  <ChevronLeft size={16} style={{ marginRight: '4px' }} />
                  Back
                </button>
              )}
            </div>

            {/* Micro badges below form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem', borderTop: '1px solid var(--border-dim)', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>
                <ShieldCheck size={18} style={{ color: 'hsl(var(--amber-gold))' }} />
                <span>256-Bit SSL Encrypted Checkout</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>
                <Truck size={18} style={{ color: 'hsl(var(--amber-gold))' }} />
                <span>Insured Luxury Courier Transit</span>
              </div>
            </div>
          </aside>
        )}
      </div>
    </main>
  );
}
