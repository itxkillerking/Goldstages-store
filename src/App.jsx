import React, { useState, useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import PolicyModals from './components/PolicyModals';
import AuthModal from './components/AuthModal';

// Dedicated standalone pages
import ProductDetailsPage from './components/ProductDetailsPage';
import CategoriesPage from './components/CategoriesPage';
import AboutPage from './components/AboutPage';
import CartPage from './components/CartPage';
import ProfilePage from './components/ProfilePage';

function AppContent() {
  const { currentUser, addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentRoute, setCurrentRoute] = useState('#/');
  const [isLoading, setIsLoading] = useState(true);
  
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [pendingProduct, setPendingProduct] = useState(null);
  
  // Compliance Modals State
  const [modalState, setModalState] = useState({
    isOpen: false,
    activeModal: 'terms' // terms, privacy, shipping, refund
  });

  // Listen to hashchange events for routing & loader
  useEffect(() => {
    // Initial mount setup
    const hash = window.location.hash || '#/';
    setCurrentRoute(hash);
    if (hash.startsWith('#/category/')) {
      const cat = decodeURIComponent(hash.replace('#/category/', ''));
      setActiveCategory(cat);
    } else if (hash === '#/') {
      setActiveCategory('All');
    }
    
    // Initial loading timer
    const mountTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    let transitionTimer;

    const handleHashChange = () => {
      setIsLoading(true);
      const newHash = window.location.hash || '#/';
      
      // Scroll to top immediately on navigation trigger
      window.scrollTo(0, 0);
      
      // Sync state
      setCurrentRoute(newHash);
      if (newHash.startsWith('#/category/')) {
        const cat = decodeURIComponent(newHash.replace('#/category/', ''));
        setActiveCategory(cat);
      } else if (newHash === '#/') {
        setActiveCategory('All');
      }

      transitionTimer = setTimeout(() => {
        setIsLoading(false);
        // Double-check scroll position once loader hides and DOM is ready
        window.scrollTo(0, 0);
      }, 550);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      clearTimeout(mountTimer);
      if (transitionTimer) clearTimeout(transitionTimer);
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

  // Intercept cart action when unauthenticated
  const handleRequireAuth = (product) => {
    setPendingProduct(product);
    setIsAuthOpen(true);
  };

  // Success handler for authentication modal
  const handleAuthSuccess = () => {
    if (pendingProduct) {
      addToCart(pendingProduct);
      setPendingProduct(null);
      // Auto redirect to cart page after successful sign in for fluid UX
      setTimeout(() => {
        window.location.hash = '#/cart';
      }, 300);
    }
  };

  // Dynamic content router view selection
  const renderView = () => {
    if (currentRoute === '#/' || currentRoute.startsWith('#/category/')) {
      return (
        <>
          {activeCategory === 'All' && <Hero />}
          <ProductGrid 
            activeCategory={activeCategory} 
            setActiveCategory={(cat) => {
              setActiveCategory(cat);
              window.location.hash = cat === 'All' ? '#/' : `#/category/${cat}`;
            }} 
            onOpenCart={() => window.location.hash = '#/cart'} 
            onRequireAuth={handleRequireAuth}
          />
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
            <div className="modern-emblem-wrap">
              <svg className="modern-brand-emblem" viewBox="0 0 100 100">
                {/* Outer Diamond */}
                <polygon className="outer-diamond" points="50,10 85,50 50,90 15,50" fill="none" stroke="hsl(var(--amber-gold))" strokeWidth="2.5" />
                {/* Inner Diamond */}
                <polygon className="inner-diamond" points="50,22 74,50 50,78 26,50" fill="none" stroke="hsl(var(--amber-gold))" strokeWidth="1.5" opacity="0.6" />
                {/* Core monogram cross lines */}
                <line x1="50" y1="10" x2="50" y2="90" stroke="hsl(var(--amber-gold))" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
                <line x1="15" y1="50" x2="85" y2="50" stroke="hsl(var(--amber-gold))" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
                {/* Center Solid Accent */}
                <polygon className="center-core" points="50,42 56,50 50,58 44,50" fill="hsl(var(--amber-gold))" />
              </svg>
            </div>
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
      />

      {/* Main Pages/Sections Render */}
      <main>
        {renderView()}
      </main>

      {/* Compliance Information Footer */}
      <Footer onOpenModal={handleOpenModal} />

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
