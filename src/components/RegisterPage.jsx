import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function RegisterPage({ onOpenAuth }) {
  const { registerUser } = useCart();
  
  const [formData, setFormData] = useState({
    email: '',
    title: '',
    emailConfirm: '',
    firstName: '',
    password: '',
    lastName: '',
    phoneCode: '+1',
    phone: '',
    dob: '',
    consentPolicy: true,
    marketingEmails: true,
    marketingTexts: false,
    targetedAds: true
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.emailConfirm || !formData.firstName || !formData.lastName || !formData.password || !formData.title) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }
    if (formData.email !== formData.emailConfirm) {
      setErrorMsg('Email addresses do not match.');
      return;
    }
    if (formData.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    
    setErrorMsg('');
    setLoading(true);
    
    try {
      await new Promise(r => setTimeout(r, 800));
      registerUser(formData.email, formData.password);
      window.location.hash = '#/profile';
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed');
      setLoading(false);
    }
  };

  return (
    <main className="register-page" style={{ paddingTop: '120px', paddingBottom: '80px', backgroundColor: '#ffffff' }}>
      <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Header Branding */}
        <div style={{ marginBottom: '3rem', borderBottom: '1px solid #eaeaea', paddingBottom: '1rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, letterSpacing: '0.1em', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600 }}>GOLD STAG</span>
            <span style={{ color: '#eaeaea' }}>|</span>
            <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, color: '#666666' }}>MYGS ACCOUNT CREATION</span>
          </h2>
        </div>

        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-sans)', fontWeight: 300, marginBottom: '2rem', color: '#000000' }}>
          Create Your Account
        </h1>

        <p style={{ fontSize: '1rem', color: '#000000', marginBottom: '1rem', fontFamily: 'var(--font-sans)' }}>

          Create your account to have access to a personalized experience.
        </p>
        <p style={{ fontSize: '1rem', color: '#000000', marginBottom: '3rem', fontFamily: 'var(--font-sans)' }}>
          Already have a MyGS account?{' '}
          <span 
            onClick={() => onOpenAuth ? onOpenAuth() : window.location.hash = '#/'}
            style={{ textDecoration: 'underline', cursor: 'pointer' }}
          >
            Log in here.
          </span>
        </p>

        {errorMsg && (
          <div style={{ color: '#9b1c1c', backgroundColor: '#fdf2f2', border: '1px solid #f8b4b4', padding: '1rem', marginBottom: '2rem' }}>
            {errorMsg}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <span style={{ fontSize: '12px', color: '#767676' }}>Required fields *</span>
        </div>

        <form onSubmit={handleRegister}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem 1.5rem', marginBottom: '2rem' }}>
            
            {/* Row 1 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '12px', color: '#000000' }}>Email*</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} required
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #767676', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '12px', color: '#000000' }}>Title *</label>
              <select name="title" value={formData.title} onChange={handleInputChange} required
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #767676', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box', backgroundColor: 'transparent' }}
              >
                <option value="" disabled>Select your title</option>
                <option value="Mr">Mr.</option>
                <option value="Mrs">Mrs.</option>
                <option value="Ms">Ms.</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            {/* Row 2 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '12px', color: '#000000' }}>Email Confirmation*</label>
              <input type="email" name="emailConfirm" value={formData.emailConfirm} onChange={handleInputChange} required
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #767676', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '12px', color: '#000000' }}>First Name*</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #767676', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
              />
            </div>

            {/* Row 3 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '12px', color: '#000000' }}>Password*</label>
              <div style={{ position: 'relative' }}>
                <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleInputChange} required
                  style={{ width: '100%', padding: '12px 48px 12px 16px', border: '1px solid #767676', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#767676' }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '12px', color: '#000000' }}>Last Name*</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #767676', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
              />
            </div>

            {/* Row 4 (Phone takes one column but spans 2 fields inside, DOB on right) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '12px', color: '#000000' }}>Phone Number</label>
              <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '0.5rem' }}>
                <select name="phoneCode" value={formData.phoneCode} onChange={handleInputChange}
                  style={{ width: '100%', padding: '12px', border: '1px solid #767676', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box', backgroundColor: 'transparent' }}
                >
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                  <option value="+91">+91</option>
                </select>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="XXX-XXX-XXXX"
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #767676', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '12px', color: '#000000' }}>Date of Birth</label>
              <input type="date" name="dob" value={formData.dob} onChange={handleInputChange}
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #767676', borderRadius: '2px', outline: 'none', fontSize: '14px', boxSizing: 'border-box', backgroundColor: 'transparent', color: formData.dob ? '#000' : '#767676' }}
              />
              <span style={{ fontSize: '11px', color: '#767676', marginTop: '4px', lineHeight: '1.4' }}>
                I confirm my date of birth is accurate. Entering an inaccurate birthdate may disrupt services offered to me by Gold Stag.
              </span>
            </div>
          </div>

          {/* Preferences Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" name="consentPolicy" checked={formData.consentPolicy} onChange={handleInputChange} 
                style={{ width: '16px', height: '16px', marginTop: '2px' }}
              />
              <span style={{ fontSize: '14px', color: '#000000' }}>
                I consent to receive Gold Stag marketing communications in accordance with our <span style={{ textDecoration: 'underline' }}>Privacy Policy</span>.
              </span>
            </label>

            <div style={{ fontSize: '14px', color: '#000000', margin: '1rem 0 0.5rem 0' }}>My Preferences:</div>

            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" name="marketingEmails" checked={formData.marketingEmails} onChange={handleInputChange} 
                style={{ width: '16px', height: '16px', marginTop: '2px' }}
              />
              <span style={{ fontSize: '14px', color: '#000000' }}>Marketing Emails</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" name="marketingTexts" checked={formData.marketingTexts} onChange={handleInputChange} 
                style={{ width: '16px', height: '16px', marginTop: '2px' }}
              />
              <span style={{ fontSize: '14px', color: '#767676', lineHeight: '1.5' }}>
                Marketing Texts<br/>
                By entering your phone number, you agree to receive automated recurring marketing text messages from Gold Stag at the number you provided. You confirm you own this number and are a US resident of 18+ years. Msg frequency varies and msg & data rates may apply. Consent is not a condition of purchase. Text STOP to cancel at any time. You further agree to opt out of the program if you cancel, change, or sell your mobile plan or number.
              </span>
            </label>

            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" name="targetedAds" checked={formData.targetedAds} onChange={handleInputChange} 
                style={{ width: '16px', height: '16px', marginTop: '2px' }}
              />
              <span style={{ fontSize: '14px', color: '#000000' }}>
                Targeted Advertising <span style={{ textDecoration: 'underline' }}>via Third-Party Partners</span>
              </span>
            </label>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
            <button 
              type="submit" 
              disabled={loading}
              style={{
                width: '100%',
                maxWidth: '400px',
                padding: '16px',
                backgroundColor: '#000000',
                color: '#ffffff',
                border: 'none',
                borderRadius: '24px',
                fontSize: '1rem',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)'
              }}
            >
              {loading ? 'Creating...' : 'Continue'}
            </button>
            <span style={{ fontSize: '12px', color: '#000000', maxWidth: '400px', width: '100%', textAlign: 'center', lineHeight: '1.4' }}>
              You will receive an activation code by email to validate your account creation.
            </span>
          </div>
        </form>

      </div>
    </main>
  );
}
