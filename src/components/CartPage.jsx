import React, { useState } from 'react';
import { Trash2, ShoppingCart, CreditCard, ChevronRight, ChevronLeft, Check, Sparkles, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';

const COUNTRY_CODES = [
  { code: '+1', flag: '🇺🇸', name: 'United States', iso: 'US' },
  { code: '+1', flag: '🇨🇦', name: 'Canada', iso: 'CA' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom', iso: 'GB' },
  { code: '+61', flag: '🇦🇺', name: 'Australia', iso: 'AU' },
  { code: '+92', flag: '🇵🇰', name: 'Pakistan', iso: 'PK' },
  { code: '+971', flag: '🇦🇪', name: 'United Arab Emirates', iso: 'AE' },
  { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia', iso: 'SA' },
  { code: '+91', flag: '🇮🇳', name: 'India', iso: 'IN' },
  { code: '+86', flag: '🇨🇳', name: 'China', iso: 'CN' },
  { code: '+81', flag: '🇯🇵', name: 'Japan', iso: 'JP' },
  { code: '+49', flag: '🇩🇪', name: 'Germany', iso: 'DE' },
  { code: '+33', flag: '🇫🇷', name: 'France', iso: 'FR' },
  { code: '+39', flag: '🇮🇹', name: 'Italy', iso: 'IT' },
  { code: '+34', flag: '🇪🇸', name: 'Spain', iso: 'ES' },
  { code: '+7', flag: '🇷🇺', name: 'Russia', iso: 'RU' },
  { code: '+55', flag: '🇧🇷', name: 'Brazil', iso: 'BR' },
  { code: '+52', flag: '🇲🇽', name: 'Mexico', iso: 'MX' },
  { code: '+27', flag: '🇿🇦', name: 'South Africa', iso: 'ZA' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore', iso: 'SG' },
  { code: '+64', flag: '🇳🇿', name: 'New Zealand', iso: 'NZ' },
  { code: '+82', flag: '🇰🇷', name: 'South Korea', iso: 'KR' },
  { code: '+31', flag: '🇳🇱', name: 'Netherlands', iso: 'NL' },
  { code: '+41', flag: '🇨🇭', name: 'Switzerland', iso: 'CH' },
  { code: '+46', flag: '🇸🇪', name: 'Sweden', iso: 'SE' },
  { code: '+351', flag: '🇵🇹', name: 'Portugal', iso: 'PT' },
  { code: '+32', flag: '🇧🇪', name: 'Belgium', iso: 'BE' },
  { code: '+47', flag: '🇳🇴', name: 'Norway', iso: 'NO' },
  { code: '+43', flag: '🇦🇹', name: 'Austria', iso: 'AT' },
  { code: '+45', flag: '🇩🇰', name: 'Denmark', iso: 'DK' },
  { code: '+353', flag: '🇮🇪', name: 'Ireland', iso: 'IE' },
  { code: '+30', flag: '🇬🇷', name: 'Greece', iso: 'GR' },
  { code: '+90', flag: '🇹🇷', name: 'Turkey', iso: 'TR' },
  { code: '+60', flag: '🇲🇾', name: 'Malaysia', iso: 'MY' },
  { code: '+66', flag: '🇹🇭', name: 'Thailand', iso: 'TH' },
  { code: '+62', flag: '🇮🇩', name: 'Indonesia', iso: 'ID' },
  { code: '+63', flag: '🇵🇭', name: 'Philippines', iso: 'PH' },
  { code: '+84', flag: '🇻🇳', name: 'Vietnam', iso: 'VN' },
  { code: '+20', flag: '🇪🇬', name: 'Egypt', iso: 'EG' },
  { code: '+48', flag: '🇵🇱', name: 'Poland', iso: 'PL' },
  { code: '+380', flag: '🇺🇦', name: 'Ukraine', iso: 'UA' },
  { code: '+54', flag: '🇦🇷', name: 'Argentina', iso: 'AR' },
  { code: '+56', flag: '🇨🇱', name: 'Chile', iso: 'CL' },
  { code: '+57', flag: '🇨🇴', name: 'Colombia', iso: 'CO' },
  { code: '+51', flag: '🇵🇪', name: 'Peru', iso: 'PE' },
  { code: '+234', flag: '🇳🇬', name: 'Nigeria', iso: 'NG' },
  { code: '+254', flag: '🇰🇪', name: 'Kenya', iso: 'KE' },
  { code: '+216', flag: '🇹🇳', name: 'Tunisia', iso: 'TN' },
  { code: '+212', flag: '🇲🇦', name: 'Morocco', iso: 'MA' },
  { code: '+972', flag: '🇮🇱', name: 'Israel', iso: 'IL' },
  { code: '+962', flag: '🇯🇴', name: 'Jordan', iso: 'JO' },
  { code: '+965', flag: '🇰🇼', name: 'Kuwait', iso: 'KW' },
  { code: '+968', flag: '🇴🇲', name: 'Oman', iso: 'OM' },
  { code: '+973', flag: '🇧🇭', name: 'Bahrain', iso: 'BH' },
  { code: '+974', flag: '🇶🇦', name: 'Qatar', iso: 'QA' },
  { code: '+94', flag: '🇱🇰', name: 'Sri Lanka', iso: 'LK' },
  { code: '+880', flag: '🇧🇩', name: 'Bangladesh', iso: 'BD' },
  { code: '+977', flag: '🇳🇵', name: 'Nepal', iso: 'NP' },
  { code: '+960', flag: '🇲🇻', name: 'Maldives', iso: 'MV' },
  { code: '+358', flag: '🇫🇮', name: 'Finland', iso: 'FI' },
  { code: '+40', flag: '🇷🇴', name: 'Romania', iso: 'RO' },
  { code: '+36', flag: '🇭🇺', name: 'Hungary', iso: 'HU' },
  { code: '+420', flag: '🇨🇿', name: 'Czech Republic', iso: 'CZ' },
  { code: '+352', flag: '🇱🇺', name: 'Luxembourg', iso: 'LU' },
  { code: '+354', flag: '🇮🇸', name: 'Iceland', iso: 'IS' },
  { code: '+381', flag: '🇷🇸', name: 'Serbia', iso: 'RS' },
  { code: '+385', flag: '🇭🇷', name: 'Croatia', iso: 'HR' },
  { code: '+359', flag: '🇧🇬', name: 'Bulgaria', iso: 'BG' },
  { code: '+356', flag: '🇲🇹', name: 'Malta', iso: 'MT' },
  { code: '+357', flag: '🇨🇾', name: 'Cyprus', iso: 'CY' },
  { code: '+994', flag: '🇦🇿', name: 'Azerbaijan', iso: 'AZ' },
  { code: '+995', flag: '🇬🇪', name: 'Georgia', iso: 'GE' },
  { code: '+374', flag: '🇦🇲', name: 'Armenia', iso: 'AM' },
  { code: '+998', flag: '🇺🇿', name: 'Uzbekistan', iso: 'UZ' },
  { code: '+7', flag: '🇰🇿', name: 'Kazakhstan', iso: 'KZ' },
  { code: '+976', flag: '🇲🇳', name: 'Mongolia', iso: 'MN' },
  { code: '+852', flag: '🇭🇰', name: 'Hong Kong', iso: 'HK' },
  { code: '+886', flag: '🇹🇼', name: 'Taiwan', iso: 'TW' },
  { code: '+853', flag: '🇲🇴', name: 'Macau', iso: 'MO' },
  { code: '+855', flag: '🇰🇭', name: 'Cambodia', iso: 'KH' },
  { code: '+856', flag: '🇱🇦', name: 'Laos', iso: 'LA' },
  { code: '+95', flag: '🇲🇲', name: 'Myanmar', iso: 'MM' },
  { code: '+673', flag: '🇧🇳', name: 'Brunei', iso: 'BN' },
  { code: '+506', flag: '🇨🇷', name: 'Costa Rica', iso: 'CR' },
  { code: '+507', flag: '🇵🇦', name: 'Panama', iso: 'PA' },
  { code: '+502', flag: '🇬🇹', name: 'Guatemala', iso: 'GT' },
  { code: '+503', flag: '🇸🇻', name: 'El Salvador', iso: 'SV' },
  { code: '+504', flag: '🇭🇳', name: 'Honduras', iso: 'HN' },
  { code: '+505', flag: '🇳🇮', name: 'Nicaragua', iso: 'NI' },
  { code: '+593', flag: '🇪🇨', name: 'Ecuador', iso: 'EC' },
  { code: '+591', flag: '🇧🇴', name: 'Bolivia', iso: 'BO' },
  { code: '+598', flag: '🇺🇾', name: 'Uruguay', iso: 'UY' },
  { code: '+595', flag: '🇵🇾', name: 'Paraguay', iso: 'PY' },
  { code: '+1', flag: '🇯🇲', name: 'Jamaica', iso: 'JM' },
  { code: '+1', flag: '🇧🇸', name: 'Bahamas', iso: 'BS' },
  { code: '+509', flag: '🇭🇹', name: 'Haiti', iso: 'HT' },
  { code: '+244', flag: '🇦🇴', name: 'Angola', iso: 'AO' },
  { code: '+233', flag: '🇬🇭', name: 'Ghana', iso: 'GH' },
  { code: '+225', flag: '🇨🇮', name: 'Ivory Coast', iso: 'CI' },
  { code: '+221', flag: '🇸🇳', name: 'Senegal', iso: 'SN' },
  { code: '+255', flag: '🇹🇿', name: 'Tanzania', iso: 'TZ' },
  { code: '+256', flag: '🇺🇬', name: 'Uganda', iso: 'UG' },
  { code: '+263', flag: '🇿🇼', name: 'Zimbabwe', iso: 'ZW' },
  { code: '+260', flag: '🇿🇲', name: 'Zambia', iso: 'ZM' },
  { code: '+218', flag: '🇱🇾', name: 'Libya', iso: 'LY' },
  { code: '+213', flag: '🇩🇿', name: 'Algeria', iso: 'DZ' },
  { code: '+961', flag: '🇱🇧', name: 'Lebanon', iso: 'LB' }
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
    
    // Auto-formatting card number with spaces every 4 digits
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
    // Auto-formatting expiry MM/YY
    else if (name === 'expiry') {
      const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      if (v.length >= 2) {
        setCardInfo(prev => ({ ...prev, expiry: `${v.substring(0, 2)}/${v.substring(2, 4)}` }));
      } else {
        setCardInfo(prev => ({ ...prev, expiry: v }));
      }
    }
    // Limit CVV to 4 digits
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

  // Step 2 Validation (Shipping Info)
  const validateShipping = () => {
    const newErrors = {};
    if (!shipping.fullName.trim()) newErrors.fullName = 'Full Name is required';
    
    // Validate based on selected country code
    const digitsOnly = shipping.phone.replace(/\D/g, '');
    if (!shipping.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (shipping.countryCode === '+1') {
      // US/Canada is 10 digits
      if (digitsOnly.length !== 10) {
        newErrors.phone = 'US Phone number must be exactly 10 digits';
      }
    } else {
      // General international phone number length between 8 and 13 digits
      if (digitsOnly.length < 8 || digitsOnly.length > 13) {
        newErrors.phone = 'Phone number must be between 8 and 13 digits';
      }
    }
    
    if (!shipping.address.trim()) newErrors.address = 'Complete Address is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Step 3 Validation (Payment Select)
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
        // Expiry date future check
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
    if (e && e.preventDefault) e.preventDefault();
    if (!validatePayment()) return;

    setIsSubmitting(true);

    try {
      const fullPhone = `${shipping.countryCode} ${shipping.phone}`;
      const orderShipping = { ...shipping, phone: fullPhone };
      
      // Determine transaction ID or card last 4 digits to store
      let txId = '';
      if (paymentMethod === 'card') {
        const cleanNum = cardInfo.cardNumber.replace(/\s/g, '');
        txId = `Card ending in ${cleanNum.slice(-4)}`;
      } else if (paymentMethod === 'paypal') {
        txId = 'PayPal Express Session';
      } else {
        txId = 'COD Pending';
      }

      // Record order in local database context
      const recorded = recordOrder(
        orderShipping,
        { method: paymentMethod, transactionId: txId },
        cart,
        cartSubtotal
      );

      // Store local receipt for final success screen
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
                          style={{ width: '80px', height: '80px', objectFit: 'contain', backgroundColor: '#ffffff', padding: '4px', borderRadius: '12px', border: '1px solid var(--border-dim)' }} 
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

              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label className="form-label" htmlFor="phone">Phone Contact</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <select
                    name="countryCode"
                    id="countryCode"
                    className="form-input"
                    style={{ width: '110px', cursor: 'pointer', paddingRight: '5px' }}
                    value={shipping.countryCode}
                    onChange={(e) => setShipping(prev => ({ ...prev, countryCode: e.target.value }))}
                  >
                    {COUNTRY_CODES.map((c, index) => (
                      <option key={`${c.code}-${c.name}-${index}`} value={c.code}>
                        {c.iso} ({c.code}) - {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    inputMode="numeric"
                    id="phone"
                    name="phone"
                    className="form-input"
                    style={{ flexGrow: 1 }}
                    placeholder={shipping.countryCode === '+1' ? 'e.g. 2025550143' : 'Enter number'}
                    value={shipping.phone}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-group" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
                <label className="form-label" htmlFor="address">Complete Physical Address</label>
                <textarea
                  id="address"
                  name="address"
                  className="form-input"
                  style={{
                    minHeight: '120px',
                    maxHeight: '200px',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    lineHeight: '1.5',
                    padding: '0.9rem 1rem',
                    borderRadius: '10px',
                    background: '#ffffff',
                    border: '1px solid var(--border-dim)'
                  }}
                  placeholder="Street Address, Suite/Apt, City, State, ZIP Code"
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
                {/* Credit/Debit Card */}
                <div 
                  className={`payment-card ${paymentMethod === 'card' ? 'selected' : ''}`}
                  onClick={() => { setPaymentMethod('card'); setErrors({}); }}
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
                    <span style={{ display: 'block', fontWeight: 700 }}>Credit / Debit Card</span>
                    <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Secure billing with Visa, Mastercard, AMEX, or Discover.</span>
                  </div>
                </div>

                {/* PayPal Express */}
                <div 
                  className={`payment-card ${paymentMethod === 'paypal' ? 'selected' : ''}`}
                  onClick={() => { setPaymentMethod('paypal'); setErrors({}); }}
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
                    <span style={{ display: 'block', fontWeight: 700 }}>PayPal Express Curation</span>
                    <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Instant checkout with your PayPal digital wallet.</span>
                  </div>
                </div>

                {/* Cash on Delivery (COD) */}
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
                    <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Pay with physical cash to the transit courier agent.</span>
                  </div>
                </div>
              </div>

              {/* Credit Card Form fields */}
              {paymentMethod === 'card' && (
                <div className="credit-card-block" style={{ padding: '1.75rem', background: '#faf9f6', borderRadius: '16px', border: '1px solid var(--border-glass)', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, borderBottom: '1px solid var(--border-dim)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>Secure Card Curation</h3>
                  
                  <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                    <label className="form-label" htmlFor="cardholderName">Cardholder Name</label>
                    <input
                      type="text"
                      id="cardholderName"
                      name="cardholderName"
                      className="form-input"
                      placeholder="e.g. Alexander Vance"
                      value={cardInfo.cardholderName}
                      onChange={handleCardChange}
                      required
                    />
                    {errors.cardholderName && <span className="form-error">{errors.cardholderName}</span>}
                  </div>

                  <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                    <label className="form-label" htmlFor="cardNumber">Card Number</label>
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      className="form-input"
                      placeholder="4111 2222 3333 4444"
                      value={cardInfo.cardNumber}
                      onChange={handleCardChange}
                      required
                    />
                    {errors.cardNumber && <span className="form-error">{errors.cardNumber}</span>}
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                      <label className="form-label" htmlFor="expiry">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        id="expiry"
                        name="expiry"
                        className="form-input"
                        placeholder="12/28"
                        maxLength="5"
                        value={cardInfo.expiry}
                        onChange={handleCardChange}
                        required
                      />
                      {errors.expiry && <span className="form-error">{errors.expiry}</span>}
                    </div>

                    <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                      <label className="form-label" htmlFor="cvv">CVV</label>
                      <input
                        type="password"
                        id="cvv"
                        name="cvv"
                        className="form-input"
                        placeholder="•••"
                        maxLength="4"
                        value={cardInfo.cvv}
                        onChange={handleCardChange}
                        required
                      />
                      {errors.cvv && <span className="form-error">{errors.cvv}</span>}
                    </div>
                  </div>
                </div>
              )}

              {/* PayPal details block */}
              {paymentMethod === 'paypal' && (
                <div className="paypal-block" style={{ padding: '1.75rem', background: '#faf9f6', borderRadius: '16px', border: '1px solid var(--border-glass)', marginBottom: '1.5rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>💳</div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>PayPal Secure Gateway</h3>
                  <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>
                    You will be redirected securely to the PayPal portal to complete your transaction in one click after placing the order.
                  </p>
                </div>
              )}

              {/* COD Details block */}
              {paymentMethod === 'cod' && (
                <div className="cod-block" style={{ padding: '1.75rem', background: '#faf9f6', borderRadius: '16px', border: '1px solid var(--border-glass)', marginBottom: '1.5rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🚚</div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Cash on Delivery (COD)</h3>
                  <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>
                    Please ensure physical cash is ready when the luxury courier agent delivers your shipment package.
                  </p>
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
