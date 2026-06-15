import React, { useState, useRef } from 'react';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/productsData';

export default function ProductDetailsPage({ productId, onOpenCart, onRequireAuth }) {
  const { addToCart, currentUser } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const imgRef = useRef(null);

  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist or has been removed.</p>
        <button className="btn-secondary" style={{ marginTop: '2rem' }} onClick={() => window.location.hash = '#/'}>
          Back to Home
        </button>
      </div>
    );
  }

  // Get similar products for recommendation
  const recommendations = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    if (isAdding) return;
    if (!currentUser) {
      if (onRequireAuth) {
        onRequireAuth(product);
      }
      return;
    }
    setIsAdding(true);

    const imgElement = imgRef.current;
    const cartButton = document.getElementById('cart-trigger-btn');

    if (imgElement && cartButton) {
      const imgRect = imgElement.getBoundingClientRect();
      const cartRect = cartButton.getBoundingClientRect();

      const floatingBalloon = document.createElement('img');
      floatingBalloon.src = product.image;
      floatingBalloon.className = 'balloon-fly';
      
      floatingBalloon.style.left = `${imgRect.left}px`;
      floatingBalloon.style.top = `${imgRect.top}px`;
      floatingBalloon.style.width = `${imgRect.width}px`;
      floatingBalloon.style.height = `${imgRect.height}px`;
      
      const startCenterX = imgRect.left + imgRect.width / 2;
      const startCenterY = imgRect.top + imgRect.height / 2;
      const endCenterX = cartRect.left + cartRect.width / 2;
      const endCenterY = cartRect.top + cartRect.height / 2;
      
      const deltaX = endCenterX - startCenterX;
      const deltaY = endCenterY - startCenterY;

      floatingBalloon.style.setProperty('--fly-x', `${deltaX}px`);
      floatingBalloon.style.setProperty('--fly-y', `${deltaY}px`);

      document.body.appendChild(floatingBalloon);

      setTimeout(() => {
        floatingBalloon.remove();
        addToCart(product);
        setIsAdding(false);
        // We can route to cart page or just let it stay on details
        window.location.hash = '#/cart';
      }, 1050);
    } else {
      addToCart(product);
      setIsAdding(false);
      window.location.hash = '#/cart';
    }
  };

  // Generate simulated reviews rating
  const rating = 4.8;
  const reviewCount = 28 + (product.price % 7);

  return (
    <main className="product-details-page container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      {/* Back Button */}
      <button 
        className="btn-back"
        onClick={() => {
          // If we have a category filter, go back to it
          window.location.hash = `#/category/${product.category}`;
        }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'none',
          border: 'none',
          color: 'hsl(var(--text-muted))',
          fontWeight: 600,
          cursor: 'pointer',
          marginBottom: '2rem',
          fontSize: '0.9rem',
          transition: 'var(--transition-fast)'
        }}
      >
        <ArrowLeft size={16} />
        <span>Back to {product.category}</span>
      </button>

      {/* Main Product Layout */}
      <div className="details-grid">
        {/* Left Column: Product Showcase */}
        <div className="details-visual">
          <div className="details-image-container">
            <img 
              ref={imgRef}
              src={product.image} 
              alt={product.title} 
              className="details-main-image"
            />
          </div>
        </div>

        {/* Right Column: Specifications and Details */}
        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1 className="details-title">{product.title}</h1>

          {/* Ratings Panel */}
          <div className="details-rating-wrap">
            <div className="stars-row">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  size={16} 
                  fill={s <= Math.floor(rating) ? 'hsl(var(--amber-gold))' : 'none'} 
                  color="hsl(var(--amber-gold))" 
                />
              ))}
            </div>
            <span className="rating-text">
              {rating} ({reviewCount} Customer Reviews)
            </span>
          </div>

          <div className="details-price">
            <span className="price-symbol">$</span>
            {product.price}
          </div>

          <p className="details-desc">{product.description}</p>

          {/* Brand Spec Table */}
          <div className="details-specs">
            <h3 className="specs-heading">Specifications</h3>
            <div className="specs-table">
              <div className="spec-row">
                <span className="spec-label">Collection</span>
                <span className="spec-val">Vanguard Curation</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Origin</span>
                <span className="spec-val">Handcrafted</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Material</span>
                <span className="spec-val">
                  {product.category === 'Knives' && 'Damascus / High-Carbon Steel'}
                  {product.category === 'Jackets' && 'Hydro-repellent Breathable Membrane'}
                  {product.category.includes('Leather') && 'Vegetable-Tanned Full-Grain Leather'}
                </span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Curation Level</span>
                <span className="spec-val">100% Quality Verified</span>
              </div>
            </div>
          </div>

          {/* Action Area */}
          <div className="details-actions">
            <button 
              className="btn-primary" 
              style={{ width: '100%', justifyContent: 'center', padding: '1.25rem' }}
              onClick={handleAddToCart}
              disabled={isAdding}
            >
              <ShoppingCart size={18} />
              {isAdding ? 'Adding to Cart...' : 'Add to Shopping Cart'}
            </button>
          </div>

          {/* Trust Badges */}
          <div className="trust-badges-grid">
            <div className="trust-badge">
              <ShieldCheck size={20} className="trust-icon" />
              <span>Lifetime Warranty</span>
            </div>
            <div className="trust-badge">
              <Truck size={20} className="trust-icon" />
              <span>Complimentary Delivery</span>
            </div>
            <div className="trust-badge">
              <RefreshCw size={20} className="trust-icon" />
              <span>30-Day Exchange Guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      {recommendations.length > 0 && (
        <section className="recommendations-section" style={{ marginTop: '5rem', borderTop: '1px solid var(--border-dim)', paddingTop: '4rem' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '2.5rem', textAlign: 'center' }}>
            Recommended Companions
          </h2>
          <div className="product-grid">
            {recommendations.map((p) => (
              <article 
                key={p.id} 
                className="product-card" 
                onClick={() => {
                  window.location.hash = `#/product/${p.id}`;
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="product-image-container">
                  <img src={p.image} alt={p.title} className="product-image" loading="lazy" />
                </div>
                <div className="product-info-row">
                  <span className="product-category">{p.category}</span>
                  <h3 className="product-title">{p.title}</h3>
                  <p className="product-description">{p.description}</p>
                </div>
                <div className="product-footer" style={{ borderTop: 'none', paddingTop: 0 }}>
                  <div className="product-price">${p.price}</div>
                  <span style={{ fontSize: '0.85rem', color: 'hsl(var(--amber-gold))', fontWeight: 700 }}>View Details →</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
