import React from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/productsData';

export default function ProductGrid({ activeCategory, setActiveCategory, onOpenCart, onRequireAuth }) {
  const categories = ["All", "Knives", "Jackets", "Men's Small Leather Goods"];

  // Filter products based on active category selection
  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter(product => product.category === activeCategory);

  return (
    <section className="products-section" id="product-collection">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrap">
          <span className="section-subtitle font-sans">
            {activeCategory === "All" && "Our Full Showcase"}
            {activeCategory === "Knives" && "Precision Cutlery"}
            {activeCategory === "Jackets" && "Premium Performance Apparel"}
            {activeCategory === "Men's Small Leather Goods" && "Vanguard Leather Goods"}
          </span>
          <h2 className="section-title">
            {activeCategory === "All" && "Goldstags Masterpieces"}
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
