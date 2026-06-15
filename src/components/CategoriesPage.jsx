import React from 'react';
import { ChevronRight, Shield } from 'lucide-react';

export default function CategoriesPage() {
  const categoriesList = [
    {
      name: "Knives",
      label: "Blades & Cutlery",
      title: "High-Carbon & Damascus Steel Blades",
      description: "Explore culinary santokus, hand-forged cleavers, and heavy-duty field knives crafted for durability, razor-edge retention, and beautiful design patterns.",
      image: "/images/chef-damascus.png",
      href: "#/category/Knives"
    },
    {
      name: "Jackets",
      label: "Technical Active Apparel",
      title: "All-Weather Technical Performance Jackets",
      description: "Discover expedition coats, windbreakers, and technical active shells engineered with hydro-repellent membranes, thermal lining, and adaptive storm protection.",
      image: "/jackets/WhatsApp Image 2026-05-25 at 7.48.03 PM.jpeg",
      href: "#/category/Jackets"
    },
    {
      name: "Men's Small Leather Goods",
      label: "Leather Curation",
      title: "Handcrafted Small Leather Accessories",
      description: "Browse premium wallets, passport sleeves, and travel credentials handcrafted from vegetable-tanned full-grain leather featuring double saddle-stitching.",
      image: "/mens-wallet/IMG-20260613-WA0006.jpg",
      href: "#/category/Men's Small Leather Goods"
    }
  ];

  return (
    <main className="categories-page container" style={{ paddingTop: '130px', paddingBottom: '80px' }}>
      {/* Section Header */}
      <div className="section-title-wrap" style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <span className="section-subtitle font-sans">Goldstags Portfolios</span>
        <h1 className="section-title" style={{ fontSize: '2.5rem' }}>Curated Brand Categories</h1>
        <p style={{ maxWidth: '600px', margin: '1rem auto 0', color: 'hsl(var(--text-muted))' }}>
          Explore our signature craftsmanship across specialized portfolios. Each product is engineered to deliver life-long utility and timeless design.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="categories-vertical-list" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {categoriesList.map((cat, idx) => (
          <div 
            key={cat.name} 
            className="category-hero-tile"
            style={{
              display: 'grid',
              gridTemplateColumns: idx % 2 === 0 ? '1.1fr 0.9fr' : '0.9fr 1.1fr',
              alignItems: 'center',
              border: '1px solid var(--border-dim)',
              borderRadius: '24px',
              overflow: 'hidden',
              background: '#ffffff',
              boxShadow: 'var(--shadow-heavy)',
              transition: 'var(--transition-smooth)'
            }}
          >
            {/* Image side */}
            <div 
              className="category-tile-image-wrap" 
              style={{ 
                height: '400px', 
                overflow: 'hidden',
                order: idx % 2 === 0 ? 0 : 1
              }}
            >
              <img 
                src={cat.image} 
                alt={cat.title} 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.8s ease'
                }}
                className="category-bg-image"
              />
            </div>

            {/* Text side */}
            <div 
              className="category-tile-content" 
              style={{ 
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}
            >
              <span 
                style={{ 
                  color: 'hsl(var(--amber-gold))', 
                  fontSize: '0.85rem', 
                  fontWeight: 700, 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.15em',
                  marginBottom: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Shield size={14} />
                {cat.label}
              </span>
              <h2 
                style={{ 
                  fontFamily: 'var(--font-serif)', 
                  fontSize: '2rem', 
                  color: 'hsl(var(--text-silk))', 
                  lineHeight: '1.2',
                  marginBottom: '1.25rem' 
                }}
              >
                {cat.title}
              </h2>
              <p 
                style={{ 
                  color: 'hsl(var(--text-muted))', 
                  fontSize: '0.95rem', 
                  lineHeight: '1.6', 
                  marginBottom: '2rem' 
                }}
              >
                {cat.description}
              </p>
              
              <div>
                <button 
                  className="btn-primary"
                  onClick={() => {
                    window.location.hash = cat.href;
                  }}
                >
                  Discover Collection
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
