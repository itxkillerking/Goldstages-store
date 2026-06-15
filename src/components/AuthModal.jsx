import React, { useState, useEffect } from 'react';
import { X, Mail, Lock, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function AuthModal({ isOpen, onClose, onSuccess }) {
  const { loginUser, registerUser } = useCart();
  
  // Tab states: 'login', 'register'
  const [tab, setTab] = useState('login');
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Errors and feedback states
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Clear states when modal closes or tabs change
  useEffect(() => {
    setErrorMsg('');
    setSuccessMsg('');
    setPassword('');
    setConfirmPassword('');
  }, [tab, isOpen]);

  if (!isOpen) return null;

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
      // Small simulated delay for database fetch
      await new Promise(r => setTimeout(r, 600));
      loginUser(email, password);
      setSuccessMsg('Successfully signed in!');
      setTimeout(() => {
        onSuccess();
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
        onSuccess();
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
      {/* Modal Wrapper */}
      <div className="modal-overlay open" style={{ zIndex: 10002 }}>
        {/* Floating liquid gradient blobs in background behind card */}
        <div className="liquid-bg-container">
          <div className="liquid-blob blob-1"></div>
          <div className="liquid-blob blob-2"></div>
          <div className="liquid-blob blob-3"></div>
        </div>

        {/* The Liquid Glassmorphic Auth Card */}
        <div className="liquid-glass-card">
          <button 
            className="auth-modal-close" 
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

          {/* Form Header */}
          <div className="auth-card-header">
            <div className="auth-logo-badge">
              <ShieldCheck size={26} className="logo-badge-icon" />
            </div>
            <h3 className="auth-card-title">
              {tab === 'login' && 'Identify Premium'}
              {tab === 'register' && 'Forge Credentials'}
            </h3>
            <p className="auth-card-subtitle">
              {tab === 'login' && 'Sign in to append custom items to your shopping cart.'}
              {tab === 'register' && 'Register to track curation orders and store history.'}
            </p>
          </div>

          {/* Display Messages */}
          {errorMsg && (
            <div className="auth-error-block">
              <AlertCircle size={15} style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="auth-success-block">
              <CheckCircle2 size={15} style={{ flexShrink: 0 }} />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Tab Screen Content */}
          <div className="auth-card-body">
            
            {/* 1. LOGIN SCREEN */}
            {tab === 'login' && (
              <form onSubmit={handleSignIn}>
                <div className="form-group">
                  <label className="form-label" htmlFor="auth-email">EMAIL ADDRESS</label>
                  <div className="auth-input-wrapper">
                    <Mail size={16} className="auth-input-icon" />
                    <input
                      type="email"
                      id="auth-email"
                      className="form-input auth-field"
                      placeholder="e.g. alex@goldstags.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="auth-pass">PASSWORD</label>
                  <div className="auth-input-wrapper">
                    <Lock size={16} className="auth-input-icon" />
                    <input
                      type="password"
                      id="auth-pass"
                      className="form-input auth-field"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn-checkout-action" 
                  disabled={loading}
                  style={{ marginTop: '1.25rem' }}
                >
                  {loading ? 'Authenticating...' : 'Authenticate Account'}
                </button>

                <div className="auth-footer-toggle">
                  <span>First time procuring?</span>
                  <button type="button" className="auth-link-btn font-bold" onClick={() => setTab('register')}>
                    Create Credentials
                  </button>
                </div>
              </form>
            )}

            {/* 2. REGISTER SCREEN */}
            {tab === 'register' && (
              <form onSubmit={handleRegister}>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-email">EMAIL ADDRESS</label>
                  <div className="auth-input-wrapper">
                    <Mail size={16} className="auth-input-icon" />
                    <input
                      type="email"
                      id="reg-email"
                      className="form-input auth-field"
                      placeholder="e.g. hunter@goldstags.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-pass">PASSWORD</label>
                  <div className="auth-input-wrapper">
                    <Lock size={16} className="auth-input-icon" />
                    <input
                      type="password"
                      id="reg-pass"
                      className="form-input auth-field"
                      placeholder="Min 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-confirm">CONFIRM PASSWORD</label>
                  <div className="auth-input-wrapper">
                    <Lock size={16} className="auth-input-icon" />
                    <input
                      type="password"
                      id="reg-confirm"
                      className="form-input auth-field"
                      placeholder="Re-type password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn-checkout-action" 
                  disabled={loading}
                  style={{ marginTop: '1.25rem' }}
                >
                  {loading ? 'Compiling Credentials...' : 'Forge Account'}
                </button>

                <div className="auth-footer-toggle">
                  <span>Already have credentials?</span>
                  <button type="button" className="auth-link-btn font-bold" onClick={() => setTab('login')}>
                    Sign In
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      </div>
    </>
  );
}
