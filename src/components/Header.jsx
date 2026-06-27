import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, Search, Heart, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header({ 
  currentRoute, 
  activeCategory, 
  setActiveCategory, 
  onOpenAuth, 
  onOpenMenu, 
  onCloseMenu,
  isMenuOpen,
  onOpenSearch, 
  onOpenWishlist,
  onOpenContact,
  wishlistCount 
}) {
  const { cartTotalItems, currentUser } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [badgeClass, setBadgeClass] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (cartTotalItems > 0) {
      setBadgeClass('cart-jiggle');
      const timer = setTimeout(() => setBadgeClass(''), 500);
      return () => clearTimeout(timer);
    }
  }, [cartTotalItems]);

  const handleLogoClick = (e) => {
    e.preventDefault();
    setActiveCategory('All');
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMenuClick = () => {
    if (isMobile && isMenuOpen) {
      onCloseMenu();
    } else {
      onOpenMenu();
    }
  };

  // Transparent only on homepage when at top
  const isTransparentPage = currentRoute === '#/' && activeCategory === 'All';
  const isTransparent = isTransparentPage && !scrolled && !isHovered;

  // On mobile: show X when menu is open, Menu icon otherwise
  const MenuIcon = isMobile && isMenuOpen ? X : Menu;

  return (
    <header
      className={`site-header ${scrolled ? 'scrolled' : ''} ${isTransparent ? 'transparent' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="header-container">

        {/* ── LEFT: Menu + Search ── */}
        <div className="nav-left">
          <button
            className="nav-icon-btn"
            onClick={handleMenuClick}
            aria-label={isMobile && isMenuOpen ? 'Close menu' : 'Open menu'}
            style={{ transition: 'transform 0.3s ease' }}
          >
            <MenuIcon size={20} />
          </button>
          <button className="nav-icon-btn" onClick={onOpenSearch} aria-label="Search">
            <Search size={20} />
          </button>
          {/* Desktop-only: Contact Us text */}
          <button
            className="nav-icon-btn nav-text-btn desktop-only"
            onClick={onOpenContact}
            aria-label="Contact Us"
          >
            Contact Us
          </button>
        </div>

        {/* ── CENTER: Logo ── */}
        <div className="nav-center">
          <a href="#/" onClick={handleLogoClick} className="nav-logo-link">
            <span className="nav-logo-text">GOLDSTAGS</span>
          </a>
        </div>

        {/* ── RIGHT: Wishlist (desktop) + Profile + Cart ── */}
        <div className="nav-right">
          {/* Wishlist – desktop only */}
          <a
            href="#/mylv/wishlist"
            className="nav-icon-btn desktop-only"
            aria-label="Wishlist"
            style={{ position: 'relative', display: 'flex', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="nav-badge">{wishlistCount}</span>
            )}
          </a>

          {/* Profile */}
          {currentUser ? (
            <a href="#/profile" className="nav-icon-btn" aria-label="My Account">
              <User size={20} />
            </a>
          ) : (
            <button className="nav-icon-btn" onClick={onOpenAuth} aria-label="Sign In">
              <User size={20} />
            </button>
          )}

          {/* Cart */}
          <button
            id="cart-trigger-btn"
            className={`nav-icon-btn nav-cart-btn ${badgeClass}`}
            onClick={() => { window.location.hash = '#/cart'; }}
            aria-label="Shopping cart"
            style={{ position: 'relative' }}
          >
            <ShoppingBag size={20} />
            {cartTotalItems > 0 && (
              <span className="nav-badge">{cartTotalItems}</span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
