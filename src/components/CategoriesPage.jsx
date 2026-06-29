import React from 'react';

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
    },
    {
      name: "FIFA Collection",
      label: "Limited Edition",
      title: "FIFA World Cup™ Showcase",
      description: "A curated tribute to global football heritage. Hand-crafted with custom textured details, championship motifs, and limited-edition design highlights.",
      image: "/mens-wallet/fifa-world-cup-wallet-7/WhatsApp Image 2026-06-26 at 12.05.39 AM.jpeg",
      href: "#/category/Men's Small Leather Goods"
    }
  ];

  return (
    <main className="categories-page container" style={{ paddingTop: '130px', paddingBottom: '80px' }}>
      {/* Section Header */}
      <div className="section-title-wrap" style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <span className="section-subtitle">Goldstags Portfolios</span>
        <h1 className="section-title text-uppercase" style={{ fontSize: '2.25rem', letterSpacing: '0.15em' }}>Curated Brand Categories</h1>
        <p style={{ maxWidth: '600px', margin: '1rem auto 0', color: '#666666', fontSize: '0.85rem', lineHeight: 1.6 }}>
          Explore our signature craftsmanship across specialized portfolios. Each product is engineered to deliver life-long utility and timeless design.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="categories-vertical-list" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        {categoriesList.map((cat, idx) => (
          <div 
            key={cat.name} 
            className="category-hero-tile responsive-grid-uneven"
            style={{
              alignItems: 'center',
              border: '1px solid #e5e5e5',
              overflow: 'hidden',
              background: '#ffffff',
              transition: 'all 0.3s ease'
            }}
          >
            {/* Image side */}
            <div 
              className="category-tile-image-wrap" 
              style={{ 
                height: '420px', 
                overflow: 'hidden',
                backgroundColor: '#f6f5f3',
                order: idx % 2 === 0 ? 0 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img loading="lazy" decoding="async" 
                src={cat.image} 
                alt={cat.title} 
                style={{
                  maxHeight: '90%',
                  maxWidth: '90%',
                  objectFit: 'contain',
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
                justifyContent: 'center',
                padding: '3rem'
              }}
            >
              <span 
                style={{ 
                  color: '#666666', 
                  fontSize: '0.75rem', 
                  fontWeight: 600, 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.2em',
                  marginBottom: '0.75rem',
                  display: 'block'
                }}
              >
                {cat.label}
              </span>
              <h2 
                style={{ 
                  fontFamily: 'var(--font-serif)', 
                  fontSize: '1.75rem', 
                  color: '#000000', 
                  lineHeight: '1.3',
                  marginBottom: '1.25rem',
                  fontWeight: 400
                }}
              >
                {cat.title}
              </h2>
              <p 
                style={{ 
                  color: '#666666', 
                  fontSize: '0.85rem', 
                  lineHeight: '1.6', 
                  marginBottom: '2rem' 
                }}
              >
                {cat.description}
              </p>
              
              <div>
                <button 
                  className="lv-btn-pill"
                  style={{ width: 'auto', display: 'inline-block', padding: '0.6rem 2rem' }}
                  onClick={() => {
                    window.location.hash = cat.href;
                  }}
                >
                  Discover Collection
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
