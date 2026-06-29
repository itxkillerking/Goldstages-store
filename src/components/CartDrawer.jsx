import React, { useState } from 'react';
import { X, Trash2, ShoppingCart, CreditCard, ChevronRight, ChevronLeft, Check, Upload, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ isOpen, onClose, onRequireAuth }) {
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
  const [screenshotFile, setScreenshotFile] = useState(null);
  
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

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setScreenshotFile(e.target.files[0]);
      if (errors.screenshot) {
        setErrors(prev => ({ ...prev, screenshot: '' }));
      }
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
      
      if (!screenshotFile) {
        newErrors.screenshot = 'Payment screenshot proof is required';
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
  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!validatePayment()) return;

    setIsSubmitting(true);

    try {
      // Create FormData as requested by requirements (strict e-commerce format)
      const orderFormData = new FormData();
      
      // Append Cart Details
      orderFormData.append('cartItems', JSON.stringify(cart));
      orderFormData.append('cartSubtotal', cartSubtotal.toString());
      
      // Append Shipping Details
      orderFormData.append('fullName', shipping.fullName);
      orderFormData.append('phone', shipping.phone);
      orderFormData.append('address', shipping.address);
      
      // Append Payment Details
      orderFormData.append('paymentMethod', paymentMethod);
      if (paymentMethod !== 'cod') {
        orderFormData.append('transactionId', transactionId);
        orderFormData.append('screenshot', screenshotFile);
      }

      // Output FormData for proof of functional delivery
      console.log('--- COMPILING ORDER FORM DATA ---');
      for (let pair of orderFormData.entries()) {
        console.log(pair[0] + ': ', pair[1]);
      }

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

  // Reset all states on closing drawer after successful order
  const handleFinalizeClose = () => {
    onClose();
    // Delay slightly to let animation finish before resetting states
    setTimeout(() => {
      setStep(1);
      setShipping({ fullName: '', phone: '', address: '' });
      setPaymentMethod('cod');
      setTransactionId('');
      setScreenshotFile(null);
      setErrors({});
      setOrderReceipt(null);
    }, 400);
  };

  return (
    <>
      {/* Dark Blurred Backdrop */}
      <div 
        className={`drawer-backdrop ${isOpen ? 'open' : ''}`}
        onClick={step === 4 ? handleFinalizeClose : onClose}
      />

      {/* Slideout offcanvas panel */}
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3 className="drawer-title">
            <ShoppingCart size={20} className="logo-icon" />
            {step === 4 ? 'Order Receipt' : 'Your Shopping Bag'}
          </h3>
          <button 
            className="drawer-close" 
            onClick={step === 4 ? handleFinalizeClose : onClose}
            aria-label="Close cart drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Step progress node indicator */}
        {step < 4 && cart.length > 0 && (
          <div style={{ padding: '1.25rem 1.5rem 0' }}>
            <div className="checkout-steps">
              <div className={`step-node ${step >= 1 ? 'completed' : ''} ${step === 1 ? 'active' : ''}`}>
                {step > 1 ? <Check size={14} /> : '1'}
              </div>
              <div className={`step-node ${step >= 2 ? 'completed' : ''} ${step === 2 ? 'active' : ''}`}>
                {step > 2 ? <Check size={14} /> : '2'}
              </div>
              <div className={`step-node ${step >= 3 ? 'completed' : ''} ${step === 3 ? 'active' : ''}`}>
                {step > 3 ? <Check size={14} /> : '3'}
              </div>
            </div>
          </div>
        )}

        <div className="drawer-body">
          {/* VIEW 1: Cart Summary */}
          {step === 1 && (
            <>
              {cart.length === 0 ? (
                <div className="cart-empty-state">
                  <ShoppingCart className="empty-icon" />
                  <h4>Your bag is currently empty</h4>
                  <p style={{ margin: '0.75rem 0 1.5rem', fontSize: '0.85rem' }}>
                    Browse our premium utility blade collection to add precision cutlery to your toolkit.
                  </p>
                  <button className="btn-checkout-action" onClick={onClose}>
                    Shop Collection
                  </button>
                </div>
              ) : (
                <div className="cart-items-list">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img loading="lazy" decoding="async" src={item.image} alt={item.title} className="cart-item-img" />
                      <div className="cart-item-info">
                        <div>
                          <h4 className="cart-item-title">{item.title}</h4>
                          <span className="product-category" style={{ fontSize: '0.7rem' }}>{item.category}</span>
                        </div>
                        <div className="cart-item-price-row">
                          <span className="cart-item-price">${item.price * item.quantity}</span>
                          <div className="qty-control">
                            <button 
                              className="qty-btn" 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                            >
                              -
                            </button>
                            <span className="qty-num">{item.quantity}</span>
                            <button 
                              className="qty-btn" 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <button 
                        className="cart-item-remove" 
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* VIEW 2: Shipping Info Form */}
          {step === 2 && (
            <div className="shipping-form-section">
              <h4 style={{ marginBottom: '1.25rem' }}>Shipping Details</h4>
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">Full Name</label>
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
                <label className="form-label" htmlFor="phone">Phone Number (11 Digits)</label>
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

              <div className="form-group">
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

          {/* VIEW 3: Payment Choice */}
          {step === 3 && (
            <form onSubmit={handleSubmitOrder}>
              <h4 style={{ marginBottom: '1.25rem' }}>Payment Selection</h4>
              
              <div className="payment-options-grid">
                {/* Option A: Cash on Delivery */}
                <div 
                  className={`payment-card ${paymentMethod === 'cod' ? 'selected' : ''}`}
                  onClick={() => { setPaymentMethod('cod'); setErrors({}); }}
                >
                  <div className="payment-radio"></div>
                  <div className="payment-info">
                    <span className="payment-title">Cash on Delivery (COD)</span>
                    <span className="payment-subtitle">Pay securely with cash upon physical delivery.</span>
                  </div>
                </div>

                {/* Option B: JazzCash */}
                <div 
                  className={`payment-card ${paymentMethod === 'jazzcash' ? 'selected' : ''}`}
                  onClick={() => { setPaymentMethod('jazzcash'); setErrors({}); }}
                >
                  <div className="payment-radio"></div>
                  <div className="payment-info">
                    <span className="payment-title">JazzCash Pay</span>
                    <span className="payment-subtitle">Direct manual transfer with instant verification.</span>
                  </div>
                </div>

                {/* Option C: EasyPaisa */}
                <div 
                  className={`payment-card ${paymentMethod === 'easypaisa' ? 'selected' : ''}`}
                  onClick={() => { setPaymentMethod('easypaisa'); setErrors({}); }}
                >
                  <div className="payment-radio"></div>
                  <div className="payment-info">
                    <span className="payment-title">EasyPaisa Pay</span>
                    <span className="payment-subtitle">Direct manual transfer with instant verification.</span>
                  </div>
                </div>
              </div>

              {/* Manual Verification Block if JazzCash/EasyPaisa selected */}
              {paymentMethod !== 'cod' && (
                <div className="manual-payment-block">
                  <div className="merchant-details">
                    <div className="merchant-row">
                      <span className="merchant-label">Account Title:</span>
                      <span className="merchant-value">PEROZE KAMAL</span>
                    </div>
                    <div className="merchant-row">
                      <span className="merchant-label">Merchant Phone:</span>
                      <span className="merchant-value">+1 3074008241 (USA)</span>
                    </div>
                    <div className="merchant-row">
                      <span className="merchant-label">Channel:</span>
                      <span className="merchant-value" style={{ textTransform: 'capitalize' }}>
                        {paymentMethod}
                      </span>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.8rem', marginBottom: '1rem', color: 'hsl(var(--text-silk) / 0.7)' }}>
                    Please transfer the grand total of <strong>${cartSubtotal}</strong> to the merchant account details above, then submit your transaction details below.
                  </p>

                  <div className="form-group">
                    <label className="form-label" htmlFor="transactionId">11-Digit Transaction ID (TID)</label>
                    <input
                      type="text"
                      id="transactionId"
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

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Upload Payment Screenshot</label>
                    <input
                      type="file"
                      className="file-upload-input"
                      accept="image/*"
                      onChange={handleFileChange}
                      required
                    />
                    {errors.screenshot && <span className="form-error">{errors.screenshot}</span>}
                    {screenshotFile && (
                      <span style={{ fontSize: '0.75rem', color: 'hsl(var(--amber-gold))', marginTop: '0.35rem', display: 'block' }}>
                        ✓ {screenshotFile.name} uploaded successfully
                      </span>
                    )}
                  </div>
                </div>
              )}
            </form>
          )}

          {/* VIEW 4: Order Success Confirmation */}
          {step === 4 && orderReceipt && (
            <div className="order-success-container">
              <div className="success-icon-wrap">
                <Sparkles size={32} />
              </div>
              <h2 className="success-title">Order Secured</h2>
              <p className="success-description">
                Thank you for your order, {orderReceipt.customerName}. Your transaction has been registered successfully for luxury curation.
              </p>

              {/* Order details invoice card */}
              <div className="order-receipt-card">
                <div className="receipt-row">
                  <span className="receipt-label">Order ID</span>
                  <span className="receipt-value order-id">{orderReceipt.orderId}</span>
                </div>
                <div className="receipt-row">
                  <span className="receipt-label">Customer Name</span>
                  <span className="receipt-value">{orderReceipt.customerName}</span>
                </div>
                <div className="receipt-row">
                  <span className="receipt-label">Mobile Contact</span>
                  <span className="receipt-value">{orderReceipt.phone}</span>
                </div>
                <div className="receipt-row">
                  <span className="receipt-label">Payment Method</span>
                  <span className="receipt-value">{orderReceipt.method}</span>
                </div>
                <div className="receipt-row grand-total" style={{ borderTop: '1px solid var(--border-dim)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                  <span className="receipt-label" style={{ color: '#fff', fontWeight: '700' }}>Grand Total Paid</span>
                  <span className="receipt-value highlight" style={{ color: 'hsl(var(--amber-gold))', fontWeight: '800' }}>${orderReceipt.total}</span>
                </div>
              </div>

              <button className="btn-checkout-action" onClick={handleFinalizeClose}>
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* Dynamic footer matching states */}
        {step < 4 && cart.length > 0 && (
          <div className="drawer-footer">
            <div className="totals-row">
              <span className="totals-label">Order Subtotal</span>
              <span className="totals-val">${cartSubtotal}</span>
            </div>
            <div className="totals-row">
              <span className="totals-label">Luxury Courier Delivery</span>
              <span className="totals-val" style={{ color: 'hsl(var(--amber-gold))' }}>FREE</span>
            </div>
            <div className="totals-row grand-total">
              <span className="totals-label">Grand Total (USD)</span>
              <span className="totals-val">${cartSubtotal}</span>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
              {step > 1 && (
                <button 
                  className="btn-secondary-action" 
                  onClick={handlePrevStep}
                  style={{ width: '40%', marginTop: 0 }}
                  aria-label="Go back to previous step"
                >
                  <ChevronLeft size={16} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                  Back
                </button>
              )}
              
              {step < 3 ? (
                <button 
                  className="btn-checkout-action" 
                  onClick={handleNextStep}
                  style={{ width: step > 1 ? '60%' : '100%' }}
                  aria-label="Proceed to next step"
                >
                  Proceed
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button 
                  className="btn-checkout-action" 
                  onClick={handleSubmitOrder}
                  disabled={isSubmitting}
                  style={{ width: '60%' }}
                  aria-label="Place secure order"
                >
                  {isSubmitting ? (
                    'Securing...'
                  ) : (
                    <>
                      Secure Order
                      <CreditCard size={16} />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
