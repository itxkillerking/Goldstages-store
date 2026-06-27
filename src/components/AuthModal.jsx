import React, { useState, useEffect } from 'react';
import { X, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function AuthModal({ isOpen, onClose, onSuccess }) {
  const { loginUser, registerUser } = useCart();
  
  // Tab states: 'login', 'register'
  const [tab, setTab] = useState('login');
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Errors and feedback states
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Clear states when drawer closes or tabs change
  useEffect(() => {
    setErrorMsg('');
    setSuccessMsg('');
    setPassword('');
    setConfirmPassword('');
  }, [tab, isOpen]);

  // Handle Sign In submission
  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email and password credentials.');
      return;
    }
    setErrorMsg('');
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 600));
      loginUser(email, password);
      setSuccessMsg('Successfully signed in!');
      setTimeout(() => {
        if (onSuccess) onSuccess();
        onClose();
      }, 500);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to authenticate');
    } finally {
      setLoading(false);
    }
  };

  // Handle Registration submission
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) {
      setErrorMsg('Please complete all form credentials.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    
    setErrorMsg('');
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 600));
      registerUser(email, password);
      setSuccessMsg('Profile created successfully!');
      setTimeout(() => {
        if (onSuccess) onSuccess();
        onClose();
      }, 500);
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Background Dim Overlay */}
      <div 
        className={`auth-drawer-overlay ${isOpen ? 'show' : ''}`} 
        onClick={onClose}
      />

      {/* Slide-out Auth Sidebar Drawer */}
      <div className={`auth-drawer ${isOpen ? 'open' : ''}`}>
        
        {/* Header */}
        <div className="auth-drawer-header">
          <span className="auth-drawer-title">
            {tab === 'login' ? 'Identification' : 'Create an Account'}
          </span>
          <button 
            className="auth-drawer-close" 
            onClick={onClose}
            aria-label="Close authentication sidebar"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="auth-drawer-body">
          
          {/* Top Label */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '11px', color: '#767676', fontWeight: 300 }}>
              Required fields *
            </span>
          </div>

          {/* Feedback alerts */}
          {errorMsg && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1rem',
              backgroundColor: '#fdf2f2',
              border: '1px solid #f8b4b4',
              color: '#9b1c1c',
              fontSize: '0.8rem',
              borderRadius: '2px',
              marginBottom: '1rem'
            }}>
              <AlertCircle size={14} style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
          )}
          
          {successMsg && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1rem',
              backgroundColor: '#f3faf5',
              border: '1px solid #def7ec',
              color: '#03543f',
              fontSize: '0.8rem',
              borderRadius: '2px',
              marginBottom: '1rem'
            }}>
              <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
              <span>{successMsg}</span>
            </div>
          )}

          {tab === 'login' && (
            /* --- SIGN IN FORM --- */
            <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>

              {/* Login Field */}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '12px', fontWeight: 400, color: '#000000' }}>
                  Login*
                </label>
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Email Address"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    fontSize: '14px',
                    border: '1px solid #767676',
                    borderRadius: '2px',
                    outline: 'none',
                    color: '#000000',
                    fontFamily: 'var(--font-sans)',
                    boxSizing: 'border-box'
                  }}
                  className="auth-drawer-input"
                />
              </div>

              {/* Password Field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '12px', fontWeight: 400, color: '#000000' }}>
                  Password*
                </label>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Password"
                    style={{
                      width: '100%',
                      padding: '12px 48px 12px 16px',
                      fontSize: '14px',
                      border: '1px solid #767676',
                      borderRadius: '2px',
                      outline: 'none',
                      color: '#000000',
                      fontFamily: 'var(--font-sans)',
                      boxSizing: 'border-box'
                    }}
                    className="auth-drawer-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#767676',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0
                    }}
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                
                {/* Forgot password */}
                <div style={{ marginTop: '0.2rem' }}>
                  <span 
                    onClick={() => setErrorMsg('Password recovery has been sent to your login email address.')}
                    style={{ 
                      fontSize: '12px', 
                      color: '#000000', 
                      textDecoration: 'underline', 
                      cursor: 'pointer',
                      fontWeight: 300
                    }}
                  >
                    Forgot your password?
                  </span>
                </div>
              </div>

              {/* One-time Login text */}
              <div style={{ fontSize: '12px', color: '#000000', fontWeight: 300, lineHeight: '1.4' }}>
                Or use a one-time login link to sign in.{' '}
                <span 
                  onClick={() => {
                    if (!email) {
                      setErrorMsg('Please input your Login email address above first.');
                    } else {
                      setSuccessMsg(`One-time login link dispatched to ${email}.`);
                    }
                  }}
                  style={{ textDecoration: 'underline', cursor: 'pointer', fontWeight: 400 }}
                >
                  Email me the link.
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  backgroundColor: '#000000',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '24px',
                  padding: '14px 0',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  textAlign: 'center',
                  marginTop: '0.5rem',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                  transition: 'background-color 0.2s'
                }}
                className="contact-action-btn-primary"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>

              {/* Divider / Register Prompt */}
              <div style={{ borderTop: '1px solid #eaeaea', marginTop: '2rem', paddingTop: '2rem' }}>
                <h4 style={{ 
                  fontSize: '15px', 
                  fontFamily: 'var(--font-sans)', 
                  fontWeight: 400, 
                  margin: '0 0 0.5rem 0',
                  color: '#000000'
                }}>
                  I do not have an account.
                </h4>
                <p style={{ 
                  fontSize: '12px', 
                  color: '#666666', 
                  lineHeight: '1.5',
                  margin: '0 0 1.5rem 0',
                  fontWeight: 300
                }}>
                  Access your MyGS account to discover your wishlist and order history.
                </p>
                <button
                  type="button"
                  onClick={() => { onClose(); window.location.hash = '#/register'; }}
                  style={{
                    width: '100%',
                    backgroundColor: 'transparent',
                    color: '#000000',
                    border: '1px solid #000000',
                    borderRadius: '24px',
                    padding: '14px 0',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s'
                  }}
                  className="contact-action-btn"
                >
                  Create a Gold Stag Account
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </>
  );
}
