import React, { useState, useEffect } from 'react';
import { ShoppingBag, ShieldCheck, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header({ currentRoute, activeCategory, setActiveCategory, onOpenAuth }) {
  const { cartTotalItems, currentUser } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [badgeClass, setBadgeClass] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle header shrink on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger jiggle animation on cart items count change
  useEffect(() => {
    if (cartTotalItems > 0) {
      setBadgeClass('cart-jiggle');
      const timer = setTimeout(() => setBadgeClass(''), 500);
      return () => clearTimeout(timer);
    }
  }, [cartTotalItems]);

  const navLinks = [
    { label: "Home", href: "#/" },
    { label: "Categories", href: "#/categories" },
    { label: "Knives", href: "#/category/Knives" },
    { label: "Jackets", href: "#/category/Jackets" },
    { label: "Men's Small Leather Goods", href: "#/category/Men's Small Leather Goods" },
    { label: "About Us", href: "#/about" }
  ];

  const handleLinkClick = (link) => {
    setIsMobileMenuOpen(false); // Auto close mobile dropdown
    window.location.hash = link.href;
    // Scroll to top on navigation to ensure clean page entry
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const isLinkActive = (link) => {
    const hash = currentRoute || '#/';
    if (link.href === '#/') {
      return hash === '#/' || hash.startsWith('#/category/') && activeCategory === 'All';
    }
    return hash === link.href;
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-menu-active' : ''}`}>
      <div className="container header-container" id="home">
        {/* Left: Logo */}
        <a 
          href="#/" 
          className="logo-link" 
          onClick={(e) => { 
            e.preventDefault(); 
            window.location.hash = '#/';
            setIsMobileMenuOpen(false); 
          }}
        >
          <ShieldCheck className="logo-icon" size={24} />
          <span className="logo-text">GOLDSTAGS</span>
        </a>

        {/* Center: Navigation Links (Desktop Only to prevent mobile overlap) */}
        <nav className="nav-filters desktop-only">
          {navLinks.map((link) => (
            <button
              key={link.label}
              className={`nav-btn ${isLinkActive(link) ? 'active' : ''}`}
              onClick={() => handleLinkClick(link)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right: User Cabinet & Cart Trigger Group */}
        <div className="header-actions-group">
          {currentUser ? (
            <button 
              id="profile-trigger-btn"
              className="profile-trigger-btn" 
              onClick={() => { window.location.hash = '#/profile'; setIsMobileMenuOpen(false); }}
              aria-label="Open Profile Cabinet"
            >
              <ShieldCheck size={18} className="logo-icon animate-pulse" style={{ color: 'hsl(var(--amber-gold))' }} />
              <span className="profile-btn-text">Cabinet</span>
            </button>
          ) : (
            <button 
              id="login-trigger-btn"
              className="profile-trigger-btn login-btn" 
              onClick={() => { onOpenAuth(); setIsMobileMenuOpen(false); }}
              aria-label="Sign In"
            >
              <ShieldCheck size={18} />
              <span className="profile-btn-text">Sign In</span>
            </button>
          )}

          <button 
            id="cart-trigger-btn"
            className={`cart-trigger ${badgeClass}`} 
            onClick={() => { window.location.hash = '#/cart'; setIsMobileMenuOpen(false); }}
            aria-label="Open Shopping Cart"
          >
            <ShoppingBag className="cart-icon" />
            {cartTotalItems > 0 && (
              <span className="cart-badge">{cartTotalItems}</span>
            )}
          </button>

          {/* Mobile hamburger toggle icon button */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown Overlay Card */}
      {isMobileMenuOpen && (
        <nav className="mobile-nav-panel">
          {navLinks.map((link) => (
            <button
              key={link.label}
              className={`mobile-nav-btn ${isLinkActive(link) ? 'active' : ''}`}
              onClick={() => handleLinkClick(link)}
            >
              <span>{link.label}</span>
              <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>→</span>
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
