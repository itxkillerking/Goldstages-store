import React, { useState } from 'react';
import { ShoppingBag, Check, Sparkles, ShieldCheck, Truck, Plus, Minus, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

const COUNTRY_CODES = [
  { code: '+1', flag: '🇺🇸', name: 'United States', iso: 'US' }
];

export default function CartPage({ onRequireAuth }) {
  const { cart, cartSubtotal, updateQuantity, removeItem, clearCart, currentUser, recordOrder } = useCart();
  const [step, setStep] = useState(1); // Steps: 1: Cart, 2: Shipping, 3: Payment, 4: Success

  // Form states
  const [shipping, setShipping] = useState({
    fullName: '',
    countryCode: '+1',
    phone: '',
    address: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('card'); // card, paypal, cod
  const [cardInfo, setCardInfo] = useState({
    cardholderName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  
  // Validation errors
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState(null);

  // Input handlers
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const digits = value.replace(/\D/g, '');
      setShipping(prev => ({ ...prev, phone: digits.substring(0, 15) }));
    } else {
      setShipping(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'cardNumber') {
      const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      const matches = v.match(/\d{4,16}/g);
      const match = (matches && matches[0]) || '';
      const parts = [];

      for (let i = 0, len = match.length; i < len; i += 4) {
        parts.push(match.substring(i, i + 4));
      }

      if (parts.length > 0) {
        setCardInfo(prev => ({ ...prev, cardNumber: parts.join(' ') }));
      } else {
        setCardInfo(prev => ({ ...prev, cardNumber: v }));
      }
    } 
    else if (name === 'expiry') {
      const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      if (v.length >= 2) {
        setCardInfo(prev => ({ ...prev, expiry: `${v.substring(0, 2)}/${v.substring(2, 4)}` }));
      } else {
        setCardInfo(prev => ({ ...prev, expiry: v }));
      }
    }
    else if (name === 'cvv') {
      const v = value.replace(/\D/g, '').substring(0, 4);
      setCardInfo(prev => ({ ...prev, cvv: v }));
    }
    else {
      setCardInfo(prev => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateShipping = () => {
    const newErrors = {};
    if (!shipping.fullName.trim()) newErrors.fullName = 'Full Name is required';
    
    const digitsOnly = shipping.phone.replace(/\D/g, '');
    if (!shipping.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (shipping.countryCode === '+1') {
      if (digitsOnly.length !== 10) {
        newErrors.phone = 'US Phone number must be exactly 10 digits';
      }
    } else {
      if (digitsOnly.length < 8 || digitsOnly.length > 13) {
        newErrors.phone = 'Phone number must be between 8 and 13 digits';
      }
    }
    
    if (!shipping.address.trim()) newErrors.address = 'Complete Address is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors = {};
    if (paymentMethod === 'card') {
      if (!cardInfo.cardholderName.trim()) {
        newErrors.cardholderName = 'Cardholder Name is required';
      }
      
      const numOnly = cardInfo.cardNumber.replace(/\s/g, '');
      if (!numOnly) {
        newErrors.cardNumber = 'Card Number is required';
      } else if (numOnly.length < 13 || numOnly.length > 19 || !/^\d+$/.test(numOnly)) {
        newErrors.cardNumber = 'Card Number must be between 13 and 19 digits';
      }
      
      const exp = cardInfo.expiry.replace(/\s/g, '');
      if (!exp) {
        newErrors.expiry = 'Expiration Date is required';
      } else if (!/^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(exp)) {
        newErrors.expiry = 'Use MM/YY format';
      } else {
        const parts = exp.split('/');
        const month = parseInt(parts[0], 10);
        const year = parseInt('20' + parts[1], 10);
        const now = new Date();
        const curMonth = now.getMonth() + 1;
        const curYear = now.getFullYear();
        if (year < curYear || (year === curYear && month < curMonth)) {
          newErrors.expiry = 'Card is expired';
        }
      }
      
      if (!cardInfo.cvv.trim()) {
        newErrors.cvv = 'CVV is required';
      } else if (cardInfo.cvv.length < 3 || cardInfo.cvv.length > 4) {
        newErrors.cvv = 'CVV must be 3 or 4 digits';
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
      window.scrollTo(0, 0);
    } else if (step === 2) {
      if (validateShipping()) {
        setStep(3);
        window.scrollTo(0, 0);
      }
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmitOrder = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!validatePayment()) return;

    setIsSubmitting(true);

    try {
      const fullPhone = `${shipping.countryCode} ${shipping.phone}`;
      const orderShipping = { ...shipping, phone: fullPhone };
      
      let txId = '';
      if (paymentMethod === 'card') {
        const cleanNum = cardInfo.cardNumber.replace(/\s/g, '');
        txId = `Card ending in ${cleanNum.slice(-4)}`;
      } else if (paymentMethod === 'paypal') {
        txId = 'PayPal Express Session';
      } else {
        txId = 'COD Pending';
      }

      const recorded = recordOrder(
        orderShipping,
        { method: paymentMethod, transactionId: txId },
        cart,
        cartSubtotal
      );

      let payMethodLabel = 'Cash on Delivery (COD)';
      if (recorded.payment.method === 'card') {
        payMethodLabel = `Credit Card (${txId})`;
      } else if (recorded.payment.method === 'paypal') {
        payMethodLabel = 'PayPal Secure Checkout';
      }

      setOrderReceipt({
        orderId: recorded.id,
        customerName: recorded.shipping.fullName,
        phone: recorded.shipping.phone,
        method: payMethodLabel,
        total: recorded.total
      });

      clearCart();
      setStep(4);
      window.scrollTo(0, 0);
    } catch (err) {
      console.error('Error executing checkout submission:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper styles mimicking the LV design
  const inputStyle = { 
    width: '100%', 
    padding: '1rem', 
    border: '1px solid #e5e5e5', 
    borderRadius: 0, 
    fontSize: '0.9rem', 
    outline: 'none', 
    backgroundColor: '#ffffff',
    fontFamily: 'var(--font-sans)',
    transition: 'border-color 0.2s'
  };

  const labelStyle = { 
    fontSize: '0.8rem', 
    fontWeight: 400, 
    color: '#666666', 
    marginBottom: '0.5rem', 
    display: 'block',
    fontFamily: 'var(--font-sans)'
  };

  return (
    <div style={{ backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      {/* Header Area */}
      <div style={{ backgroundColor: '#ffffff', paddingTop: '120px', paddingBottom: '2rem', borderBottom: '1px solid #e5e5e5', display: 'flex', justifyContent: 'center' }}>
        {step === 1 && <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 300, color: '#19110b', letterSpacing: '0.02em', margin: 0 }}>My Shopping Bag</h1>}
        {step === 2 && <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 300, color: '#19110b', letterSpacing: '0.02em', margin: 0 }}>Shipping</h1>}
        {step === 3 && <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 300, color: '#19110b', letterSpacing: '0.02em', margin: 0 }}>Payment</h1>}
      </div>

      <div className="container" style={{ padding: '3rem 2rem 5rem', maxWidth: '1280px', margin: '0 auto' }}>
        
        {cart.length === 0 && step === 1 ? (
          <div style={{ textAlign: 'center', padding: '5rem 0', backgroundColor: '#ffffff', border: '1px solid #e5e5e5' }}>
            <ShoppingBag size={48} style={{ color: '#000000', marginBottom: '1.5rem', opacity: 0.8 }} strokeWidth={1} />
            <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1rem', fontWeight: 300, fontSize: '2rem' }}>Your Shopping Bag is Empty</h2>
            <p style={{ maxWidth: '450px', margin: '0 auto 2.5rem', fontSize: '0.95rem', color: '#666666', lineHeight: 1.6, fontFamily: 'var(--font-sans)' }}>
              Explore our latest collections and find your new favorites.
            </p>
            <button className="lv-btn-pill" style={{ maxWidth: '300px', display: 'inline-block', padding: '1rem 3rem' }} onClick={() => window.location.hash = '#/'}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className={step === 4 ? "" : "cart-grid-lv"} style={{ display: step === 4 ? 'block' : 'grid', gridTemplateColumns: step === 4 ? '1fr' : '1.8fr 1fr', gap: '3rem', alignItems: 'start' }}>
            
            {/* LEFT COLUMN - MAIN CONTENT */}
            <div className="cart-main-col">
              
              {/* STEP 1: CART ITEMS */}
              {step === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                  {cart.map((item) => (
                    <div 
                      key={item.id}
                      className="cart-page-item"
                      style={{
                        display: 'flex',
                        padding: '2rem 0',
                        borderBottom: '1px solid #e5e5e5',
                        gap: '2rem',
                        position: 'relative'
                      }}
                    >
                      {/* Product Image */}
                      <div className="cart-page-img-container" style={{ width: '180px', height: '180px', backgroundColor: '#f6f5f3', flexShrink: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <img loading="lazy" decoding="async" 
                          src={item.image} 
                          alt={item.title} 
                          style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '10px' }} 
                        />
                      </div>
                      
                      {/* Product Details */}
                      <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#666666', marginBottom: '0.5rem', display: 'block' }}>{item.category}</span>
                            <h3 className="cart-page-item-title" style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', fontWeight: 400, margin: '0 0 1rem', color: '#19110b', lineHeight: 1.3, maxWidth: '80%' }}>{item.title}</h3>
                          </div>
                          <span style={{ fontSize: '1.1rem', fontWeight: 400, color: '#19110b' }}>${item.price.toLocaleString()}</span>
                        </div>
                        
                        <div className="cart-page-item-actions" style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap' }}>
                          <button 
                            onClick={() => removeItem(item.id)}
                            style={{ 
                              background: 'none', 
                              border: 'none', 
                              color: '#666666', 
                              fontSize: '0.85rem', 
                              cursor: 'pointer', 
                              padding: 0,
                              textDecoration: 'underline',
                              textUnderlineOffset: '4px'
                            }}
                          >
                            Remove
                          </button>
                          
                          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e5e5e5', borderRadius: '4px' }}>
                            <button 
                              style={{ width: '36px', height: '36px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#19110b' }} 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus size={14} />
                            </button>
                            <span style={{ minWidth: '36px', textAlign: 'center', fontSize: '0.9rem', fontWeight: 500, color: '#19110b' }}>{item.quantity}</span>
                            <button 
                              style={{ width: '36px', height: '36px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#19110b' }} 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Complimentary Services Info */}
                  <div style={{ padding: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1.5rem', backgroundColor: '#ffffff', border: '1px solid #e5e5e5' }}>
                      <Sparkles size={24} strokeWidth={1} />
                      <div>
                        <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.95rem', fontWeight: 500 }}>Complimentary Gift Packaging</h4>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: '#666666' }}>Every order arrives in our signature premium packaging.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: SHIPPING DETAILS FORM */}
              {step === 2 && (
                <div style={{ backgroundColor: '#ffffff', padding: '3rem', border: '1px solid #e5e5e5' }}>
                  <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.5rem', marginBottom: '2rem', fontWeight: 400 }}>Shipping Information</h2>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                    <div>
                      <label style={labelStyle} htmlFor="fullName">Full Name</label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={shipping.fullName}
                        onChange={handleShippingChange}
                        style={{ ...inputStyle, borderColor: errors.fullName ? '#ff4444' : '#e5e5e5' }}
                      />
                      {errors.fullName && <span style={{ color: '#ff4444', fontSize: '0.75rem', marginTop: '0.5rem', display: 'block' }}>{errors.fullName}</span>}
                    </div>

                    <div className="responsive-grid-uneven" style={{ gridTemplateColumns: '120px 1fr', gap: '1rem' }}>
                      <div>
                        <label style={labelStyle} htmlFor="countryCode">Code</label>
                        <select
                          name="countryCode"
                          id="countryCode"
                          value={shipping.countryCode}
                          onChange={(e) => setShipping(prev => ({ ...prev, countryCode: e.target.value }))}
                          style={inputStyle}
                        >
                          {COUNTRY_CODES.map((c, index) => (
                            <option key={`${c.code}-${index}`} value={c.code}>{c.iso} ({c.code})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle} htmlFor="phone">Phone Number</label>
                        <input
                          type="text"
                          id="phone"
                          name="phone"
                          value={shipping.phone}
                          onChange={handleShippingChange}
                          style={{ ...inputStyle, borderColor: errors.phone ? '#ff4444' : '#e5e5e5' }}
                        />
                        {errors.phone && <span style={{ color: '#ff4444', fontSize: '0.75rem', marginTop: '0.5rem', display: 'block' }}>{errors.phone}</span>}
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle} htmlFor="address">Address</label>
                      <textarea
                        id="address"
                        name="address"
                        rows={4}
                        value={shipping.address}
                        onChange={handleShippingChange}
                        style={{ ...inputStyle, resize: 'vertical', borderColor: errors.address ? '#ff4444' : '#e5e5e5' }}
                      />
                      {errors.address && <span style={{ color: '#ff4444', fontSize: '0.75rem', marginTop: '0.5rem', display: 'block' }}>{errors.address}</span>}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: PAYMENT METHOD */}
              {step === 3 && (
                <div style={{ backgroundColor: '#ffffff', padding: '3rem', border: '1px solid #e5e5e5' }}>
                  <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.5rem', marginBottom: '2rem', fontWeight: 400 }}>Payment Method</h2>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
                    {[
                      { id: 'card', label: 'Credit Card', icon: '💳' },
                      { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                      { id: 'cod', label: 'Cash on Delivery', icon: '💵' }
                    ].map(method => (
                      <div 
                        key={method.id}
                        onClick={() => { setPaymentMethod(method.id); setErrors({}); }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1rem',
                          padding: '1.5rem',
                          border: `1px solid ${paymentMethod === method.id ? '#19110b' : '#e5e5e5'}`,
                          backgroundColor: paymentMethod === method.id ? '#fbfbfb' : '#ffffff',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          border: '1px solid #19110b',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {paymentMethod === method.id && <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#19110b' }}></div>}
                        </div>
                        <span style={{ fontSize: '1.5rem' }}>{method.icon}</span>
                        <span style={{ fontSize: '1rem', fontWeight: 400, color: '#19110b' }}>{method.label}</span>
                      </div>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      <div>
                        <label style={labelStyle} htmlFor="cardholderName">Name on Card</label>
                        <input
                          type="text"
                          id="cardholderName"
                          name="cardholderName"
                          value={cardInfo.cardholderName}
                          onChange={handleCardChange}
                          style={{ ...inputStyle, borderColor: errors.cardholderName ? '#ff4444' : '#e5e5e5' }}
                        />
                        {errors.cardholderName && <span style={{ color: '#ff4444', fontSize: '0.75rem', marginTop: '0.5rem', display: 'block' }}>{errors.cardholderName}</span>}
                      </div>
                      
                      <div>
                        <label style={labelStyle} htmlFor="cardNumber">Card Number</label>
                        <div style={{ position: 'relative' }}>
                          <input
                            type="text"
                            id="cardNumber"
                            name="cardNumber"
                            value={cardInfo.cardNumber}
                            onChange={handleCardChange}
                            placeholder="0000 0000 0000 0000"
                            style={{ ...inputStyle, borderColor: errors.cardNumber ? '#ff4444' : '#e5e5e5' }}
                          />
                          <Lock size={16} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#999999' }} />
                        </div>
                        {errors.cardNumber && <span style={{ color: '#ff4444', fontSize: '0.75rem', marginTop: '0.5rem', display: 'block' }}>{errors.cardNumber}</span>}
                      </div>

                      <div className="responsive-grid-2" style={{ gap: '1.5rem' }}>
                        <div>
                          <label style={labelStyle} htmlFor="expiry">Expiry Date</label>
                          <input
                            type="text"
                            id="expiry"
                            name="expiry"
                            placeholder="MM/YY"
                            value={cardInfo.expiry}
                            onChange={handleCardChange}
                            style={{ ...inputStyle, borderColor: errors.expiry ? '#ff4444' : '#e5e5e5' }}
                          />
                          {errors.expiry && <span style={{ color: '#ff4444', fontSize: '0.75rem', marginTop: '0.5rem', display: 'block' }}>{errors.expiry}</span>}
                        </div>
                        <div>
                          <label style={labelStyle} htmlFor="cvv">Security Code (CVV)</label>
                          <input
                            type="password"
                            id="cvv"
                            name="cvv"
                            placeholder="123"
                            value={cardInfo.cvv}
                            onChange={handleCardChange}
                            style={{ ...inputStyle, borderColor: errors.cvv ? '#ff4444' : '#e5e5e5' }}
                          />
                          {errors.cvv && <span style={{ color: '#ff4444', fontSize: '0.75rem', marginTop: '0.5rem', display: 'block' }}>{errors.cvv}</span>}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {paymentMethod === 'paypal' && (
                    <div style={{ padding: '2rem', backgroundColor: '#f9f9f9', textAlign: 'center', border: '1px solid #e5e5e5' }}>
                      <p style={{ margin: 0, color: '#666666', fontSize: '0.9rem' }}>You will be redirected to PayPal to complete your purchase securely.</p>
                    </div>
                  )}
                  
                  {paymentMethod === 'cod' && (
                    <div style={{ padding: '2rem', backgroundColor: '#f9f9f9', textAlign: 'center', border: '1px solid #e5e5e5' }}>
                      <p style={{ margin: 0, color: '#666666', fontSize: '0.9rem' }}>Payment will be collected upon delivery of your order.</p>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: SUCCESS RECEIPT */}
              {step === 4 && orderReceipt && (
                <div style={{ padding: '4rem 2rem', backgroundColor: '#ffffff', textAlign: 'center', border: '1px solid #e5e5e5', maxWidth: '800px', margin: '0 auto' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#f9f9f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                    <Check size={40} style={{ color: '#19110b' }} strokeWidth={1.5} />
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 300 }}>Order Confirmed</h2>
                  <p style={{ color: '#666666', fontSize: '1rem', marginBottom: '3rem' }}>
                    Thank you, {orderReceipt.customerName}. Your order #{orderReceipt.orderId} has been successfully placed.
                  </p>
                  
                  <div style={{ textAlign: 'left', backgroundColor: '#f9f9f9', padding: '2rem', border: '1px solid #e5e5e5', marginBottom: '3rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: 500 }}>Order Details</h3>
                    <div style={{ display: 'grid', gap: '1rem', fontSize: '0.9rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#666666' }}>Order Total</span>
                        <span style={{ fontWeight: 500 }}>${orderReceipt.total.toLocaleString()}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#666666' }}>Payment Method</span>
                        <span>{orderReceipt.method}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#666666' }}>Delivery To</span>
                        <span>{orderReceipt.customerName}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                    <button style={{ padding: '1rem 3rem', backgroundColor: '#ffffff', color: '#19110b', border: '1px solid #19110b', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '0.9rem' }} onClick={() => window.location.hash = '#/'}>
                      Continue Shopping
                    </button>
                    <button style={{ padding: '1rem 3rem', backgroundColor: '#19110b', color: '#ffffff', border: '1px solid #19110b', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '0.9rem' }} onClick={() => window.location.hash = '#/profile'}>
                      View My Orders
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN - ORDER SUMMARY (Sticky) */}
            {step < 4 && (
              <div style={{ position: 'sticky', top: '120px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '2.5rem', border: '1px solid #e5e5e5' }}>
                  <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', margin: '0 0 2rem', fontWeight: 400 }}>Order Summary</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid #e5e5e5' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                      <span style={{ color: '#666666' }}>Subtotal</span>
                      <span>${cartSubtotal.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                      <span style={{ color: '#666666' }}>Delivery</span>
                      <span>Complimentary</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 400, marginBottom: '2.5rem' }}>
                    <span>Total</span>
                    <span>${cartSubtotal.toLocaleString()}</span>
                  </div>

                  {step === 1 && (
                    <button 
                      onClick={handleNextStep}
                      style={{ 
                        width: '100%', 
                        padding: '1.2rem', 
                        backgroundColor: '#19110b', 
                        color: '#ffffff', 
                        border: 'none', 
                        fontSize: '0.95rem', 
                        fontWeight: 400, 
                        cursor: 'pointer',
                        fontFamily: 'var(--font-sans)',
                        letterSpacing: '0.05em',
                        transition: 'opacity 0.2s'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
                      onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      Proceed to Checkout
                    </button>
                  )}
                  
                  {step === 2 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <button 
                        onClick={handleNextStep}
                        style={{ width: '100%', padding: '1.2rem', backgroundColor: '#19110b', color: '#ffffff', border: 'none', fontSize: '0.95rem', cursor: 'pointer', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em' }}
                      >
                        Continue to Payment
                      </button>
                      <button 
                        onClick={handlePrevStep}
                        style={{ width: '100%', padding: '1.2rem', backgroundColor: 'transparent', color: '#19110b', border: '1px solid #e5e5e5', fontSize: '0.95rem', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                      >
                        Back to Bag
                      </button>
                    </div>
                  )}

                  {step === 3 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <button 
                        onClick={handleSubmitOrder}
                        disabled={isSubmitting}
                        style={{ width: '100%', padding: '1.2rem', backgroundColor: '#19110b', color: '#ffffff', border: 'none', fontSize: '0.95rem', cursor: isSubmitting ? 'not-allowed' : 'pointer', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em', opacity: isSubmitting ? 0.7 : 1 }}
                      >
                        {isSubmitting ? 'Processing...' : 'Place Order'}
                      </button>
                      <button 
                        onClick={handlePrevStep}
                        style={{ width: '100%', padding: '1.2rem', backgroundColor: 'transparent', color: '#19110b', border: '1px solid #e5e5e5', fontSize: '0.95rem', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                      >
                        Back to Shipping
                      </button>
                    </div>
                  )}
                  
                  {/* Additional LV style contact footer */}
                  <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #e5e5e5', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#666666', lineHeight: 1.5 }}>
                      <strong style={{ color: '#19110b', display: 'block', marginBottom: '0.5rem' }}>Client Services</strong>
                      Our Client Advisors are available to assist you by phone at +1.307.GOLDSTAG.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', color: '#666666' }}>
                      <ShieldCheck size={20} strokeWidth={1.5} />
                      <Truck size={20} strokeWidth={1.5} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        /* Minimalist Cart Layout Styles */
        @media (max-width: 900px) {
          .cart-grid-lv {
            grid-template-columns: 1fr !important;
          }
          .cart-grid-lv > div:last-child {
            position: static !important;
          }
        }
        @media (max-width: 600px) {
          .cart-page-item {
            gap: 1rem !important;
            padding: 1.5rem 0 !important;
          }
          .cart-page-img-container {
            width: 110px !important;
            height: 110px !important;
          }
          .cart-page-item-title {
            font-size: 1rem !important;
            max-width: 100% !important;
            margin-bottom: 0.5rem !important;
          }
          .cart-page-item-actions {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
