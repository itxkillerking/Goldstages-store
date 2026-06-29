import React, { useState, useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import PolicyModals from './components/PolicyModals';
import AuthModal from './components/AuthModal';

// Dedicated standalone pages
import ProductDetailsPage from './components/ProductDetailsPage';
import CategoriesPage from './components/CategoriesPage';
import AboutPage from './components/AboutPage';
import CartPage from './components/CartPage';
import ProfilePage from './components/ProfilePage';
import ContactPage from './components/ContactPage';
import FaqPage from './components/FaqPage';
import EmailUsPage from './components/EmailUsPage';
import DeliveryReturnsPage from './components/DeliveryReturnsPage';
import CareServicesPage from './components/CareServicesPage';
import WishlistPage from './components/WishlistPage';
import ContactDrawer from './components/ContactDrawer';
import RegisterPage from './components/RegisterPage';
import LoaderIcon from './components/LoaderIcon';

// Data and Icons
import { products } from './data/productsData';
import { X, Search, Heart, Trash2 } from 'lucide-react';

function AppContent() {
  const { currentUser, addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentRoute, setCurrentRoute] = useState('#/');
  const [isLoading, setIsLoading] = useState(false);
  
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [pendingProduct, setPendingProduct] = useState(null);
  const [pendingActionType, setPendingActionType] = useState('cart'); // 'cart' or 'wishlist'
  
  // Luxury Redesign Overlays States
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Wishlist state persisted in localStorage
  const [wishlist, setWishlist] = useState(() => {
    try {
      const stored = localStorage.getItem('goldstags_wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('goldstags_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Sync wishlist updates across components
  useEffect(() => {
    const handleWishlistUpdate = () => {
      try {
        const stored = localStorage.getItem('goldstags_wishlist');
        if (stored) setWishlist(JSON.parse(stored));
      } catch {}
    };
    window.addEventListener('wishlist-updated', handleWishlistUpdate);
    return () => window.removeEventListener('wishlist-updated', handleWishlistUpdate);
  }, []);

  const toggleWishlist = (productId) => {
    let updated;
    if (wishlist.includes(productId)) {
      updated = wishlist.filter(id => id !== productId);
    } else {
      updated = [...wishlist, productId];
    }
    setWishlist(updated);
    localStorage.setItem('goldstags_wishlist', JSON.stringify(updated));
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  // Compliance Modals State
  const [modalState, setModalState] = useState({
    isOpen: false,
    activeModal: 'terms' // terms, privacy, shipping, refund
  });

  // Lock body scroll when overlays are open
  useEffect(() => {
    if (isMenuOpen || isSearchOpen || isWishlistOpen || isContactOpen || isAuthOpen || modalState.isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen, isSearchOpen, isWishlistOpen, isContactOpen, isAuthOpen, modalState.isOpen]);

  // Listen to hashchange events for routing & loader
  useEffect(() => {
    const hash = window.location.hash || '#/';
    setCurrentRoute(hash);
    if (hash.startsWith('#/category/')) {
      const cat = decodeURIComponent(hash.replace('#/category/', ''));
      setActiveCategory(cat);
    } else if (hash === '#/') {
      setActiveCategory('All');
    }

    const handleHashChange = () => {
      const newHash = window.location.hash || '#/';
      
      // Auto close menus/overlays on navigation trigger
      setIsMenuOpen(false);
      setIsSearchOpen(false);
      setIsWishlistOpen(false);
      
      window.scrollTo(0, 0);
      
      setCurrentRoute(newHash);
      if (newHash.startsWith('#/category/')) {
        const cat = decodeURIComponent(newHash.replace('#/category/', ''));
        setActiveCategory(cat);
      } else if (newHash === '#/') {
        setActiveCategory('All');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleOpenModal = (modalName) => {
    setModalState({
      isOpen: true,
      activeModal: modalName
    });
  };

  const handleCloseModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  const handleRequireAuth = (product, actionType = 'cart') => {
    setPendingProduct(product);
    setPendingActionType(actionType);
    setIsAuthOpen(true);
  };

  const handleAuthSuccess = () => {
    if (pendingProduct) {
      if (pendingActionType === 'wishlist') {
        try {
          const stored = localStorage.getItem('goldstags_wishlist');
          let parsed = stored ? JSON.parse(stored) : [];
          if (!parsed.includes(pendingProduct.id)) {
            parsed = [...parsed, pendingProduct.id];
            localStorage.setItem('goldstags_wishlist', JSON.stringify(parsed));
            window.dispatchEvent(new Event('wishlist-updated'));
          }
        } catch (e) {}
        setPendingProduct(null);
        setTimeout(() => {
          window.location.hash = '#/mylv/wishlist';
        }, 300);
      } else {
        addToCart(pendingProduct);
        setPendingProduct(null);
        setTimeout(() => {
          window.location.hash = '#/cart';
        }, 300);
      }
    }
  };

  // Filter products for global search modal
  const filteredSearchProducts = searchQuery.trim() === ''
    ? []
    : products.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );

  // Trending searches list
  const trendingSearches = ["Damascus", "Expedition Parka", "Bifold Wallet", "Cleaver", "Windbreaker"];

  // 3 Custom Categories Grid Info
  const homeCategories = [
    {
      name: "Knives",
      image: "/images/chef-damascus.webp",
      href: "#/category/Knives",
      cta: "Shop Knives"
    },
    {
      name: "Jackets",
      image: "/jackets/WhatsApp Image 2026-05-25 at 7.48.03 PM.webp",
      href: "#/category/Jackets",
      cta: "Shop Jackets"
    },
    {
      name: "Men's Small Leather Goods",
      image: "/mens-wallet/wallet-2/IMG-20260613-WA0006.webp",
      href: "#/category/Men's Small Leather Goods",
      cta: "Shop Leather Goods"
    },
    {
      name: "Fifa World Cup Edition",
      image: "/mens-wallet/fifa-world-cup-wallet-7/WhatsApp Image 2026-06-26 at 12.05.39 AM.webp",
      href: "#/product/wl-007",
      cta: "Shop Limited Edition Wallet"
    }
  ];

  const renderView = () => {
    if (currentRoute === '#/' || currentRoute.startsWith('#/category/')) {
      return (
        <>
          {activeCategory === 'All' && (
            <>
              <Hero />
              {/* Louis Vuitton Inspired 3 Category Grid Section */}
              <section className="lv-category-section">
                <div className="lv-section-header">
                  <span className="lv-section-subtitle">Discover the Collections</span>
                  <h2 className="lv-section-title">Goldstags Products</h2>
                </div>
                <div className="lv-category-grid-container">
                  {homeCategories.map((cat) => (
                    <a href={cat.href} key={cat.name} className="lv-category-card">
                      <div className="lv-category-image-wrapper">
                        <img loading="lazy" decoding="async" src={cat.image} alt={cat.name} className="lv-category-image" />
                      </div>
                      <div className="lv-category-label-wrapper">
                        <span className="lv-category-name">{cat.name}</span>
                        <span className="lv-category-cta">{cat.cta}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </section>

              {/* Showcase Banner Section for Knives Early Access */}
              <section className="lv-ad-section" style={{ padding: '0 3rem 6rem 3rem', maxWidth: '1600px', margin: '0 auto', textAlign: 'center' }}>
                <div style={{ position: 'relative', overflow: 'hidden', width: '100%', marginBottom: '2.5rem', border: '1px solid #e5e5e5' }}>
                  <img loading="lazy" decoding="async" 
                    src="/knives/knvies-ad-image.webp" 
                    alt="Goldstags Knives Collection" 
                    style={{ width: '100%', height: 'auto', display: 'block' }} 
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem', marginBottom: '3rem' }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#666666' }}>
                    EARLY ACCESS
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 300, letterSpacing: '0.05em', color: '#000000', margin: '0' }}>
                    Knives Collection
                  </h3>
                </div>

                {/* 3 Selected Knives Products Grid */}
                <div className="product-grid" style={{ marginBottom: '3.5rem', textAlign: 'left' }}>
                  {products.filter(p => p.category === 'Knives').slice(3, 6).map(product => (
                    <ProductCard 
                      key={product.id}
                      product={product}
                      variant="homepage"
                      onOpenCart={() => window.location.hash = '#/cart'}
                      onRequireAuth={handleRequireAuth}
                    />
                  ))}
                </div>

                {/* Discover Collection Luxury Button */}
                <button 
                  className="lv-btn-pill" 
                  onClick={() => {
                    window.location.hash = '#/category/Knives';
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{ 
                    maxWidth: '280px', 
                    margin: '0 auto', 
                    display: 'block', 
                    textTransform: 'none', 
                    letterSpacing: '0.05em',
                    fontWeight: '400',
                    padding: '14px 44px',
                    fontSize: '14px',
                    borderRadius: '24px',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    backgroundColor: 'transparent',
                    border: '1px solid #000000',
                    color: '#000000'
                  }}
                >
                  Discover the Collection
                </button>
              </section>

              {/* Jackets Showcase Section - Homepage Single Clickable Banner */}
              <section className="lv-jackets-section" style={{ padding: '0 3rem 6rem 3rem', maxWidth: '1600px', margin: '0 auto', textAlign: 'center' }}>
                <a 
                  href="#/category/Jackets" 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  style={{ display: 'block', cursor: 'pointer', marginBottom: '2.5rem' }}
                >
                  <div style={{ position: 'relative', overflow: 'hidden', width: '100%', border: '1px solid #e5e5e5' }}>
                    <img loading="lazy" decoding="async" 
                      src="/jackets/jacket-ad-image-1.webp" 
                      alt="Goldstags Jackets Collection Banner" 
                      style={{ width: '100%', height: 'auto', display: 'block' }} 
                    />
                  </div>
                </a>

                {/* 3 Selected Jackets Products Grid */}
                <div className="product-grid" style={{ marginBottom: '3.5rem', textAlign: 'left' }}>
                  {[
                    { id: 'jkt-001', headline: "Premium Windbreaker" },
                    { id: 'jkt-002', headline: "Technical Alpine Shell" },
                    { id: 'jkt-003', headline: "Rugged Field Jacket" }
                  ].map(({ id, headline }) => {
                    const product = products.find(p => p.id === id);
                    if (!product) return null;
                    return (
                      <div key={product.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        {headline ? (
                          <div style={{ 
                            fontSize: '11px', 
                            fontWeight: 600, 
                            letterSpacing: '0.2em', 
                            textTransform: 'uppercase', 
                            color: '#b98620', 
                            textAlign: 'center',
                            minHeight: '16px'
                          }}>
                            {headline}
                          </div>
                        ) : (
                          <div style={{ minHeight: '16px' }}></div>
                        )}
                        <ProductCard 
                          product={product}
                          variant="homepage"
                          onOpenCart={() => window.location.hash = '#/cart'}
                          onRequireAuth={handleRequireAuth}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* View More Luxury Button */}
                <button 
                  className="lv-btn-pill" 
                  onClick={() => {
                    window.location.hash = '#/category/Jackets';
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{ 
                    maxWidth: '280px', 
                    margin: '0 auto', 
                    display: 'block', 
                    textTransform: 'none', 
                    letterSpacing: '0.05em',
                    fontWeight: '400',
                    padding: '14px 44px',
                    fontSize: '14px',
                    borderRadius: '24px',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    backgroundColor: 'transparent',
                    border: '1px solid #000000',
                    color: '#000000'
                  }}
                >
                  View More
                </button>
              </section>

              {/* Men's Wallet Showcase Section */}
              <section className="lv-wallets-section" style={{ padding: '0 3rem 6rem 3rem', maxWidth: '1600px', margin: '0 auto', textAlign: 'center' }}>
                <div className="lv-section-header" style={{ marginTop: '5rem', marginBottom: '2.5rem', textAlign: 'center' }}>
                  <span className="lv-section-subtitle">Discover the Collections</span>
                  <h2 className="lv-section-title">Men's Wallet</h2>
                </div>
                
                {/* Clickable Banner Image: wallet-ad-image */}
                <a 
                  href="#/category/Men's Small Leather Goods" 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  style={{ display: 'block', marginBottom: '2.5rem', cursor: 'pointer' }}
                >
                  <div style={{ position: 'relative', overflow: 'hidden', width: '100%', border: '1px solid #e5e5e5' }}>
                    <img loading="lazy" decoding="async" 
                      src="/mens-wallet/wallet-ad-image.webp" 
                      alt="Goldstags Men's Wallet Collection Banner" 
                      style={{ width: '100%', height: 'auto', display: 'block' }} 
                    />
                  </div>
                </a>

                {/* 3 Selected Wallet Products Grid */}
                <div className="product-grid" style={{ marginBottom: '3.5rem', textAlign: 'left' }}>
                  {[
                    { id: 'wl-001', headline: "men's leather wallet" },
                    { id: 'wl-007', headline: "Compact bifold wallet headline" },
                    { id: 'wl-008', headline: "passport oraganisers" }
                  ].map(({ id, headline }) => {
                    const product = products.find(p => p.id === id);
                    if (!product) return null;
                    return (
                      <div key={product.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        {headline ? (
                          <div style={{ 
                            fontSize: '11px', 
                            fontWeight: 600, 
                            letterSpacing: '0.2em', 
                            textTransform: 'uppercase', 
                            color: '#b98620', 
                            textAlign: 'center',
                            minHeight: '16px'
                          }}>
                            {headline}
                          </div>
                        ) : (
                          <div style={{ minHeight: '16px' }}></div>
                        )}
                        <ProductCard 
                          product={product}
                          variant="homepage"
                          onOpenCart={() => window.location.hash = '#/cart'}
                          onRequireAuth={handleRequireAuth}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* View More Luxury Button */}
                <button 
                  className="lv-btn-pill" 
                  onClick={() => {
                    window.location.hash = "#/category/Men's Small Leather Goods";
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{ 
                    maxWidth: '280px', 
                    margin: '0 auto', 
                    display: 'block', 
                    textTransform: 'none', 
                    letterSpacing: '0.05em',
                    fontWeight: '400',
                    padding: '14px 44px',
                    fontSize: '14px',
                    borderRadius: '24px',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    backgroundColor: 'transparent',
                    border: '1px solid #000000',
                    color: '#000000'
                  }}
                >
                  View More
                </button>
              </section>
            </>
          )}

          {/* Category Banner: Top image for Jackets Category Page (Solid navbar page marginTop offset) */}
          {activeCategory === 'Jackets' && (
            <div style={{ width: '100%', borderBottom: '1px solid #e5e5e5', marginTop: '80px' }}>
              <img loading="lazy" decoding="async" 
                src="/jackets/jacket-ad-image-2.webp" 
                alt="Goldstags Jackets Collection Banner" 
                style={{ width: '100%', height: 'auto', display: 'block' }} 
              />
            </div>
          )}

          {activeCategory !== 'All' && (
            <ProductGrid 
              activeCategory={activeCategory} 
              setActiveCategory={(cat) => {
                setActiveCategory(cat);
                window.location.hash = cat === 'All' ? '#/' : `#/category/${cat}`;
              }} 
              onOpenCart={() => window.location.hash = '#/cart'} 
              onRequireAuth={handleRequireAuth}
            />
          )}
        </>
      );
    }
    
    if (currentRoute.startsWith('#/product/')) {
      const productId = currentRoute.replace('#/product/', '');
      return (
        <ProductDetailsPage 
          productId={productId} 
          onOpenCart={() => window.location.hash = '#/cart'} 
          onRequireAuth={handleRequireAuth} 
        />
      );
    }

    if (currentRoute === '#/categories') {
      return <CategoriesPage />;
    }

    if (currentRoute === '#/about') {
      return <AboutPage />;
    }

    if (currentRoute === '#/contact') {
      return <ContactPage />;
    }

    if (currentRoute === '#/faq') {
      return <FaqPage />;
    }

    if (currentRoute === '#/email-us') {
      return <EmailUsPage />;
    }

    if (currentRoute === '#/delivery-and-returns') {
      return <DeliveryReturnsPage />;
    }

    if (currentRoute === '#/care-services') {
      return <CareServicesPage />;
    }

    if (currentRoute === '#/mylv/wishlist') {
      return <WishlistPage onOpenAuth={() => setIsAuthOpen(true)} />;
    }

    if (currentRoute === '#/cart') {
      return (
        <CartPage 
          onRequireAuth={handleRequireAuth} 
        />
      );
    }

    if (currentRoute === '#/profile') {
      return (
        <ProfilePage 
          onOpenAuth={() => setIsAuthOpen(true)} 
        />
      );
    }

    if (currentRoute === '#/register') {
      return <RegisterPage onOpenAuth={() => setIsAuthOpen(true)} />;
    }

    // Default Fallback
    return (
      <div style={{ padding: '8rem 2rem', textAlign: 'center' }} className="container">
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '1rem' }}>Page Not Found</h2>
        <p style={{ color: 'hsl(var(--text-muted))', marginBottom: '2rem' }}>The requested boutique coordinates could not be located.</p>
        <button className="btn-primary" onClick={() => window.location.hash = '#/'}>
          Return to Homepage
        </button>
      </div>
    );
  };

  return (
    <div className="site-layout">
      {/* Premium Loader Overlay */}
      {isLoading && (
        <div className="luxury-loader">
          <div className="loader-content">
            <LoaderIcon size={64} color="#000000" />
            <span className="loader-logo-text">GOLDSTAGS</span>
          </div>
        </div>
      )}

      {/* Sticky Top Header */}
      <Header 
        currentRoute={currentRoute}
        activeCategory={activeCategory} 
        setActiveCategory={setActiveCategory} 
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenMenu={() => setIsMenuOpen(true)}
        onCloseMenu={() => setIsMenuOpen(false)}
        isMenuOpen={isMenuOpen}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        wishlistCount={wishlist.length}
      />

      {/* Main Pages/Sections Render */}
      <main>
        {renderView()}
      </main>

      {/* Compliance Information Footer */}
      <Footer 
        onOpenModal={handleOpenModal} 
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Sliding Bespoke Client Service Contact Drawer */}
      <ContactDrawer 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />

      {/* Overlay Policy Documents Modals */}
      <PolicyModals 
        isOpen={modalState.isOpen} 
        activeModal={modalState.activeModal} 
        onClose={handleCloseModal} 
      />

      {/* Frosted Liquid Glass Auth Modal */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onSuccess={handleAuthSuccess}
      />

      {/* Sliding Left Drawer Menu */}
      <div className={`lv-drawer-overlay ${isMenuOpen ? 'show' : ''}`} onClick={() => setIsMenuOpen(false)}></div>
      <div className={`lv-drawer ${isMenuOpen ? 'open' : ''}`}>
        <div className="lv-drawer-header">
          <span className="lv-drawer-title">Menu</span>
          <button className="lv-drawer-close" onClick={() => setIsMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <div className="lv-drawer-body" style={{ position: 'relative' }}>
          <ul className="lv-menu-list">
            <li>
              <a href="#/" className="lv-menu-item-link" onClick={() => setIsMenuOpen(false)}>Home</a>
            </li>
            <li onMouseEnter={() => setHoveredCategory('Knives')} onMouseLeave={() => setHoveredCategory(null)}>
              <a href="#/category/Knives" className="lv-menu-item-link" onClick={() => setIsMenuOpen(false)}>Knives</a>
            </li>
            <li onMouseEnter={() => setHoveredCategory('Jackets')} onMouseLeave={() => setHoveredCategory(null)}>
              <a href="#/category/Jackets" className="lv-menu-item-link" onClick={() => setIsMenuOpen(false)}>Jackets</a>
            </li>
            <li onMouseEnter={() => setHoveredCategory("Men's Small Leather Goods")} onMouseLeave={() => setHoveredCategory(null)}>
              <a href="#/category/Men's Small Leather Goods" className="lv-menu-item-link" onClick={() => setIsMenuOpen(false)}>Men's Small Leather Goods</a>
            </li>
            <li onMouseEnter={() => setHoveredCategory(null)}>
              <a href="#/categories" className="lv-menu-item-link" onClick={() => setIsMenuOpen(false)}>All Categories</a>
            </li>
            <li onMouseEnter={() => setHoveredCategory(null)}>
              <a href="#/about" className="lv-menu-item-link" onClick={() => setIsMenuOpen(false)}>About Goldstags</a>
            </li>
            {currentUser && (
              <li onMouseEnter={() => setHoveredCategory(null)}>
                <a href="#/profile" className="lv-menu-item-link" onClick={() => setIsMenuOpen(false)}>My Account</a>
              </li>
            )}
            {/* ── Mobile-only: items hidden from navbar ── */}
            <li style={{ borderTop: '1px solid rgba(0,0,0,0.08)', marginTop: '0.75rem', paddingTop: '0.75rem' }}>
              <a href="#/mylv/wishlist" className="lv-menu-item-link" onClick={() => setIsMenuOpen(false)}>
                Wishlist {wishlist.length > 0 && <span style={{ fontSize: '0.75rem', background: '#b98620', color: '#fff', borderRadius: '50%', padding: '1px 6px', marginLeft: '6px' }}>{wishlist.length}</span>}
              </a>
            </li>
            <li>
              <button
                className="lv-menu-item-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', padding: 0, font: 'inherit' }}
                onClick={() => { setIsMenuOpen(false); setIsContactOpen(true); }}
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>
        <div className="lv-drawer-footer">
          <p>Goldstags Premium Curation</p>
          <p>Need assistance? Contact our services at +1 (307) 400-8241</p>
        </div>
      </div>

      {/* Subpanel for Category Hover Previews */}
      {isMenuOpen && hoveredCategory && ['Knives', 'Jackets', "Men's Small Leather Goods"].includes(hoveredCategory) && window.innerWidth > 768 && (
        <div 
          className="lv-menu-subpanel" 
          style={{
            position: 'fixed',
            left: '444px',
            top: '24px',
            width: '380px',
            height: 'calc(100% - 48px)',
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            padding: '3rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            zIndex: 100000,
            boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
            overflowY: 'auto',
            animation: 'bubble-expand 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
            transformOrigin: 'left center'
          }}
          onMouseEnter={() => setHoveredCategory(hoveredCategory)}
          onMouseLeave={() => setHoveredCategory(null)}
        >
          <style>{`
            @keyframes bubble-expand {
              0% { transform: scale(0.8) translateX(-20px); opacity: 0; }
              100% { transform: scale(1) translateX(0); opacity: 1; }
            }
          `}</style>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #e5e5e5' }}>
            <h4 style={{ margin: 0, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#666666', fontFamily: 'var(--font-sans)' }}>
              Featured in {hoveredCategory}
            </h4>
            <a 
              href={`#/category/${hoveredCategory}`} 
              onClick={() => setIsMenuOpen(false)}
              style={{ fontSize: '0.75rem', color: '#000000', textDecoration: 'underline' }}
            >
              View All
            </a>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {products.filter(p => p.category === hoveredCategory).slice(0, 3).map(p => (
              <a 
                key={p.id}
                href={`#/product/${p.id}`}
                onClick={() => setIsMenuOpen(false)}
                style={{ display: 'flex', gap: '1.25rem', textDecoration: 'none', color: 'inherit', alignItems: 'center', transition: 'opacity 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'}
                onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
              >
                <div style={{ width: '80px', height: '80px', backgroundColor: '#f6f5f3', flexShrink: 0, padding: '5px' }}>
                  <img loading="lazy" decoding="async" src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div>
                  <h5 style={{ margin: '0 0 0.4rem', fontSize: '0.95rem', fontWeight: 500, fontFamily: 'var(--font-sans)', lineHeight: 1.3, color: '#19110b' }}>{p.title}</h5>
                  <span style={{ fontSize: '0.85rem', color: '#666666' }}>${p.price.toLocaleString()}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Full Screen Search Overlay */}
      <div className={`lv-search-modal ${isSearchOpen ? 'open' : ''}`}>
        <div className="lv-search-header">
          <button className="lv-search-close-btn" onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}>
            Close <X size={16} style={{ marginLeft: '4px' }} />
          </button>
        </div>
        <div className="lv-search-body">
          <div className="lv-search-input-wrapper">
            <input 
              type="text" 
              className="lv-search-input" 
              placeholder="Search Goldstags..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <Search className="lv-search-icon" size={24} />
          </div>
          
          {searchQuery.trim() === '' ? (
            <div>
              <h3 className="lv-trending-searches-title">Trending Searches</h3>
              <ul className="lv-trending-list">
                {trendingSearches.map((term) => (
                  <li key={term} className="lv-trending-tag" onClick={() => setSearchQuery(term)}>
                    {term}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="lv-suggested-results">
              <h3 className="lv-trending-searches-title">Matching Items ({filteredSearchProducts.length})</h3>
              {filteredSearchProducts.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: '#666666', marginTop: '1rem' }}>No results match your search parameters.</p>
              ) : (
                <div className="lv-suggested-grid">
                  {filteredSearchProducts.slice(0, 4).map((p) => (
                    <div 
                      key={p.id} 
                      className="lv-suggested-card"
                      onClick={() => {
                        window.location.hash = `#/product/${p.id}`;
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                    >
                      <img loading="lazy" decoding="async" src={p.image} alt={p.title} className="lv-suggested-img" />
                      <div className="lv-suggested-title">{p.title}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Sliding Wishlist Drawer */}
      <div className={`wishlist-modal-overlay ${isWishlistOpen ? 'show' : ''}`} onClick={() => setIsWishlistOpen(false)}></div>
      <div className={`wishlist-drawer ${isWishlistOpen ? 'open' : ''}`}>
        <div className="wishlist-drawer-header">
          <span className="lv-drawer-title">Wishlist ({wishlist.length})</span>
          <button className="wishlist-drawer-close" onClick={() => setIsWishlistOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <div className="lv-drawer-body">
          {wishlist.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: '#666666' }}>
              <Heart size={32} style={{ opacity: 0.3, marginBottom: '1rem' }} />
              <p style={{ fontSize: '0.85rem' }}>Your wishlist is currently empty.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {wishlist.map((id) => {
                const item = products.find(p => p.id === id);
                if (!item) return null;
                return (
                  <div key={item.id} className="wishlist-item-card">
                    <img loading="lazy" decoding="async" src={item.image} alt={item.title} className="wishlist-item-img" />
                    <div className="wishlist-item-info">
                      <div className="wishlist-item-title">{item.title}</div>
                      <div className="wishlist-item-price">${item.price}</div>
                      <div>
                        <button className="wishlist-item-remove-btn" onClick={() => toggleWishlist(item.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                    <button 
                      className="lv-btn-pill" 
                      style={{ width: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.7rem' }}
                      onClick={() => {
                        addToCart(item);
                        setIsWishlistOpen(false);
                        window.location.hash = '#/cart';
                      }}
                    >
                      Buy
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="lv-drawer-footer">
          <p>Create a MyLV account to save your wishlist items permanently across devices.</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
