import React from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/productsData';

export default function ProductGrid({ activeCategory, setActiveCategory, onOpenCart, onRequireAuth }) {
  const categories = ["All", "Knives", "Jackets", "Men's Small Leather Goods"];

  // Filter products based on active category selection
  const filteredProducts = activeCategory === "All"
    ? products.filter(product => product.category === "Men's Small Leather Goods")
    : products.filter(product => product.category === activeCategory);

  return (
    <section className="products-section" id="product-collection">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrap">
          <span className="section-subtitle font-sans">
            {activeCategory === "All" && "Discover the Collections"}
            {activeCategory === "Knives" && "Precision Cutlery"}
            {activeCategory === "Jackets" && "Premium Performance Apparel"}
            {activeCategory === "Men's Small Leather Goods" && "Vanguard Leather Goods"}
          </span>
          <h2 className="section-title">
            {activeCategory === "All" && "Men's Wallet"}
            {activeCategory === "Knives" && "High-Carbon & Damascus Blades"}
            {activeCategory === "Jackets" && "All-Weather Technical Jackets"}
            {activeCategory === "Men's Small Leather Goods" && "Handcrafted Small Accessories"}
          </h2>
        </div>

        {/* Responsive Mobile Category Filter Pills */}
        <div className="mobile-filters-bar">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-chip ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Special Limited Edition Callout for Wallet Category */}
        {activeCategory === "Men's Small Leather Goods" && (
          <div 
            className="fifa-bubble-banner"
            style={{
              background: '#ffffff',
              padding: '3rem 2rem',
              borderRadius: '12px',
              textAlign: 'center',
              marginBottom: '3.5rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              fontFamily: "var(--font-sans)"
            }}
          >
            <div style={{
              position: 'absolute',
              top: '-40px',
              right: '-40px',
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(185, 134, 32, 0.06) 0%, transparent 70%)',
              pointerEvents: 'none'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '-40px',
              left: '-40px',
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(185, 134, 32, 0.06) 0%, transparent 70%)',
              pointerEvents: 'none'
            }}></div>
            
            <div className="fifa-bubble-content">
              <span style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: '#b98620',
                display: 'block',
                marginBottom: '0.8rem'
              }}>
                Limited Release Curation
              </span>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2.2rem',
                fontWeight: 300,
                letterSpacing: '0.05em',
                lineHeight: '1.35',
                margin: '0 0 1rem 0',
                textTransform: 'uppercase',
                color: '#000000'
              }}>
                FIFA World Cup™ Products <br/>
                <span style={{ fontSize: '1.4rem', color: '#666666', fontWeight: 200, display: 'block', marginTop: '0.4rem' }}>Limited Edition</span>
              </h3>
              <p style={{
                fontSize: '0.9rem',
                color: '#555555',
                maxWidth: '620px',
                margin: '0 auto',
                lineHeight: '1.6',
                fontWeight: 300
              }}>
                A curated tribute to global football heritage. Hand-crafted with custom textured details, championship motifs, and limited-edition design highlights.
              </p>
            </div>
          </div>
        )}

        {/* Dynamic Products Grid */}
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <p>No products found in this category.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenCart={onOpenCart}
                onRequireAuth={onRequireAuth}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
