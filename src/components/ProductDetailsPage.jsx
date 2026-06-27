import React, { useState, useRef, useEffect } from 'react';
import { Star, ArrowLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/productsData';
import ProductCard from './ProductCard';

export default function ProductDetailsPage({ productId, onOpenCart, onRequireAuth }) {
  const { addToCart, currentUser } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const imgRef = useRef(null);

  const product = products.find(p => p.id === productId);

  // Wallet Category variables
  const isWallet = product ? product.category === "Men's Small Leather Goods" : false;
  const [selectedColor, setSelectedColor] = useState(isWallet && product.colors ? product.colors[0] : null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    if (product && product.category === "Men's Small Leather Goods" && product.colors) {
      setSelectedColor(product.colors[0]);
      setActiveImageIndex(0);
    } else {
      setSelectedColor(null);
      setActiveImageIndex(0);
    }
  }, [productId, product]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist or has been removed.</p>
        <button className="lv-btn-pill" style={{ marginTop: '2rem', maxWidth: '200px', display: 'inline-block' }} onClick={() => window.location.hash = '#/'}>
          Back to Home
        </button>
      </div>
    );
  }

  const isFifaProduct = 
    product.title.toLowerCase().includes('fifa world cup') || 
    product.id === 'wl-007' || 
    product.id === 'wl-008';

  const getFifaStyle = (title) => {
    const lower = title.toLowerCase();
    if (lower.includes('bifold')) return 'Bifold Wallet';
    if (lower.includes('long')) return 'Long Wallet';
    if (lower.includes('pocket organiser') || lower.includes('pocket organizer') || lower.includes('organiser')) return 'Pocket Organizer';
    return 'Bifold Wallet';
  };

  const currentImage = isWallet && selectedColor && selectedColor.images[activeImageIndex]
    ? selectedColor.images[activeImageIndex]
    : product.image;

  // Get similar products for recommendation
  const recommendations = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    if (isAdding) return;

    const cartProduct = isWallet && selectedColor 
      ? {
          ...product,
          id: `${product.id}-${selectedColor.name}`,
          title: `${product.title} - ${selectedColor.name}`,
          image: selectedColor.images[0],
          selectedColorName: selectedColor.name
        }
      : product;

    if (!currentUser) {
      if (onRequireAuth) {
        onRequireAuth(cartProduct, 'cart');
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
      floatingBalloon.src = currentImage;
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
        addToCart(cartProduct);
        setIsAdding(false);
        window.location.hash = '#/cart';
      }, 1050);
    } else {
      addToCart(cartProduct);
      setIsAdding(false);
      window.location.hash = '#/cart';
    }
  };

  const rating = 4.8;
  const reviewCount = 28 + (product.price % 7);

  return (
    <main className="product-details-page container" style={{ paddingTop: '130px', paddingBottom: '80px' }}>
      {/* Back Button */}
      <button 
        className="btn-back"
        onClick={() => {
          window.location.hash = `#/category/${product.category}`;
        }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'none',
          border: 'none',
          color: '#666666',
          fontWeight: 500,
          cursor: 'pointer',
          marginBottom: '2rem',
          fontSize: '0.8rem',
          textTransform: 'uppercase',
          letterSpacing: '0.1em'
        }}
      >
        <ArrowLeft size={14} />
        <span>Back to {product.category}</span>
      </button>

      {/* Main Product Layout */}
      <div className="details-grid">
        {/* Left Column: Product Showcase */}
        <div className="details-visual">
          <div className="details-image-container" style={{ borderRadius: 0, border: '1px solid #e5e5e5', background: '#f6f5f3' }}>
            <img 
              ref={imgRef}
              src={currentImage} 
              alt={product.title} 
              className="details-main-image"
              style={{ objectFit: 'contain', maxHeight: '80%' }}
            />
          </div>

          {/* Thumbnails below for different-side views */}
          {isWallet && selectedColor && selectedColor.images && selectedColor.images.length > 1 && (
            <div className="details-thumbnails" style={{ display: 'flex', gap: '10px', marginTop: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {selectedColor.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  style={{
                    width: '60px',
                    height: '60px',
                    padding: '2px',
                    border: activeImageIndex === idx ? '1.5px solid #000' : '1px solid #e5e5e5',
                    background: '#ffffff',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <img src={img} alt={`Side view ${idx + 1}`} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Specifications and Details */}
        <div className="details-info" style={{ paddingLeft: '2rem' }}>
          <span className="details-category" style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#666666' }}>{product.category}</span>
          <h1 className="details-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 400, color: '#000000', margin: '0.5rem 0 1.5rem 0', letterSpacing: '0.05em' }}>{product.title}</h1>

          {/* Ratings Panel */}
          <div className="details-rating-wrap" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <div className="stars-row" style={{ display: 'flex', gap: '0.1rem' }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  size={14} 
                  fill={s <= Math.floor(rating) ? '#000000' : 'none'} 
                  color="#000000" 
                />
              ))}
            </div>
            <span className="rating-text" style={{ fontSize: '0.8rem', color: '#666666' }}>
              {rating} ({reviewCount} reviews)
            </span>
          </div>

          <div className="details-price" style={{ fontSize: '1.5rem', fontWeight: 500, color: '#000000', marginBottom: '1rem' }}>
            <span className="price-symbol" style={{ marginRight: '2px' }}>$</span>
            {product.price}
          </div>

          {/* Color Options for wallets */}
          {isWallet && product.colors && product.colors.length > 1 && (
            <div style={{ marginBottom: '2rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem', color: '#666666' }}>
                Color: {selectedColor?.name}
              </span>
              <div style={{ display: 'flex', gap: '12px' }}>
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: color.code,
                      border: selectedColor.name === color.name ? '1px solid #000' : '1px solid #ccc',
                      boxShadow: selectedColor.name === color.name ? '0 0 0 2px #fff, 0 0 0 3.5px #000' : 'none',
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'transform 0.2s'
                    }}
                    onClick={() => {
                      setSelectedColor(color);
                      setActiveImageIndex(0);
                    }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          )}

          <p className="details-desc" style={{ fontSize: '0.85rem', color: '#666666', lineHeight: 1.6, marginBottom: '2.5rem' }}>{product.description}</p>

          {/* Brand Spec Table */}
          <div className="details-specs" style={{ marginBottom: '2.5rem' }}>
            <h3 className="specs-heading" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 600, marginBottom: '1rem', borderBottom: '1px solid #e5e5e5', paddingBottom: '0.5rem' }}>Product specifications</h3>
            <div className="specs-table" style={{ fontSize: '0.8rem' }}>
              <div className="spec-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f6f5f3' }}>
                <span className="spec-label" style={{ color: '#666666' }}>Collection</span>
                <span className="spec-val" style={{ color: '#000000', fontWeight: 500 }}>Goldstags Curation</span>
              </div>
              <div className="spec-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f6f5f3' }}>
                <span className="spec-label" style={{ color: '#666666' }}>Origin</span>
                <span className="spec-val" style={{ color: '#000000', fontWeight: 500 }}>Handcrafted</span>
              </div>
              <div className="spec-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f6f5f3' }}>
                <span className="spec-label" style={{ color: '#666666' }}>Material</span>
                <span className="spec-val" style={{ color: '#000000', fontWeight: 500 }}>
                  {product.category === 'Knives' && 'Damascus / High-Carbon Steel'}
                  {product.category === 'Jackets' && 'Hydro-repellent Breathable Membrane'}
                  {product.category.includes('Leather') && 'Vegetable-Tanned Full-Grain Leather'}
                </span>
              </div>
            </div>
          </div>

          {/* Action Area */}
          <div className="details-actions" style={{ marginBottom: '3rem' }}>
            <button 
              className="lv-btn-pill" 
              style={{ width: '100%', padding: '1rem' }}
              onClick={handleAddToCart}
              disabled={isAdding}
            >
              {isAdding ? 'Adding to Bag...' : 'Place in Bag'}
            </button>
          </div>

          {/* Trust Badges */}
          <div className="trust-badges-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', borderTop: '1px solid #e5e5e5', paddingTop: '2rem' }}>
            <div className="trust-badge" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', textAlign: 'center' }}>
              <ShieldCheck size={18} style={{ color: '#000000' }} />
              <span style={{ fontSize: '0.7rem', color: '#666666', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Lifetime Warranty</span>
            </div>
            <div className="trust-badge" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', textAlign: 'center' }}>
              <Truck size={18} style={{ color: '#000000' }} />
              <span style={{ fontSize: '0.7rem', color: '#666666', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Complimentary Delivery</span>
            </div>
            <div className="trust-badge" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', textAlign: 'center' }}>
              <RefreshCw size={18} style={{ color: '#000000' }} />
              <span style={{ fontSize: '0.7rem', color: '#666666', textTransform: 'uppercase', letterSpacing: '0.05em' }}>30-Day returns</span>
            </div>
          </div>
        </div>
      </div>

      {isFifaProduct && (
        <section className="fifa-details-section" style={{
          marginTop: '5rem',
          borderTop: '1px solid #e5e5e5',
          paddingTop: '4rem',
          fontFamily: 'var(--font-sans)',
          color: '#333333'
        }}>
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#b98620',
              display: 'block',
              marginBottom: '0.8rem'
            }}>
              Gold Stag × FIFA World Cup 2026™
            </span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.2rem',
              fontWeight: 300,
              letterSpacing: '0.05em',
              color: '#000000',
              textTransform: 'uppercase',
              margin: '0 auto',
              maxWidth: '800px',
              lineHeight: '1.3'
            }}>
              Limited Edition Collection
            </h2>
          </div>

          {/* Two-Column Grid: Description & Features */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '4rem',
            marginBottom: '4rem'
          }}>
            {/* Left Column: Story & Style */}
            <div>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.4rem',
                fontWeight: 400,
                color: '#000000',
                marginBottom: '1.5rem'
              }}>
                Crafted for Champions
              </h3>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: '#444444', marginBottom: '1.5rem' }}>
                Celebrate the world's biggest football tournament with the exclusive Gold Stag FIFA World Cup 2026™ Limited Edition Collection. Inspired by the passion, pride, and unforgettable moments of football, this collection is designed for fans who appreciate both luxury craftsmanship and the beautiful game.
              </p>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: '#444444', marginBottom: '2.5rem' }}>
                Expertly handcrafted from premium full-grain pebbled leather, every piece features a football pitch inspired design with a striking championship trophy centerpiece. From everyday essentials to collector-worthy accessories, each item is created to deliver timeless style, exceptional durability, and premium functionality.
              </p>

              {/* Dynamic Product Style Display */}
              <div style={{
                background: '#f8f9fa',
                border: '1px solid #e5e5e5',
                padding: '1.5rem 2rem',
                borderRadius: '8px',
                marginBottom: '2rem'
              }}>
                <span style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#666666',
                  display: 'block',
                  marginBottom: '0.5rem'
                }}>
                  Selected Product Style
                </span>
                <div style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  color: '#000000',
                  fontWeight: 400
                }}>
                  {getFifaStyle(product.title)}
                </div>
              </div>

              <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: '#666666' }}>
                Whether you choose a Bifold Wallet, Long Wallet, or Pocket Organizer, you're carrying more than leather. You're carrying the spirit of champions.
              </p>
            </div>

            {/* Right Column: Collection Features */}
            <div style={{
              background: '#fcfbf9',
              border: '1px solid #f0edf8',
              padding: '2.5rem',
              borderRadius: '12px'
            }}>
              <h3 style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#000000',
                marginBottom: '1.5rem',
                borderBottom: '1px solid #e5e5e5',
                paddingBottom: '0.5rem'
              }}>
                Collection Features
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {[
                  "Premium full-grain pebbled leather",
                  "Exclusive FIFA World Cup 2026 inspired artwork",
                  "Elegant football field exterior design",
                  "Luxury gold-finished trophy centerpiece",
                  "Handcrafted with reinforced stitching",
                  "Premium soft leather interior",
                  "Signature Gold Stag logo embossed inside",
                  "Slim, lightweight, and functional design",
                  "Built for everyday use with lasting durability"
                ].map((feat, idx) => (
                  <li key={idx} style={{ fontSize: '0.85rem', color: '#444444', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span style={{ color: '#b98620' }}>•</span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section: Limited Edition Details & Starting Price */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            background: '#fdfdfd',
            border: '1px solid #eaeaea',
            borderRadius: '12px',
            padding: '3rem',
            marginBottom: '4rem'
          }}>
            <div>
              <h3 style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#000000',
                marginBottom: '1rem'
              }}>
                Limited Edition
              </h3>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: '#555555', margin: 0 }}>
                Produced in limited quantities to celebrate the FIFA World Cup 2026™. Every piece is presented in a premium Gold Stag magnetic gift box and includes a luxury dust bag, authenticity certificate, and warranty card, making it a perfect keepsake for football fans and collectors.
              </p>
            </div>

            <div style={{ borderLeft: '1px solid #eaeaea', paddingLeft: '3rem' }}>
              <h3 style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#000000',
                marginBottom: '0.5rem'
              }}>
                Price
              </h3>
              <div style={{ fontSize: '1.8rem', fontWeight: 500, color: '#000000', marginBottom: '1rem' }}>
                Starting From $149 USD
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#666666', display: 'block', marginBottom: '0.5rem' }}>
                Launch Offer Includes:
              </span>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
                {["Free Worldwide Shipping", "Premium Magnetic Gift Box", "Luxury Dust Bag", "Certificate of Authenticity", "Warranty Card"].map((offer, idx) => (
                  <li key={idx} style={{ color: '#2e7d32', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>✔</span>
                    {offer}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section: Founders Edition & Terms */}
          <div style={{
            background: '#f8f6f2',
            border: '1px solid #eae5db',
            borderRadius: '12px',
            padding: '3rem',
            marginBottom: '4rem'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem' }}>
              <div>
                <h3 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.4rem',
                  color: '#000000',
                  fontWeight: 400,
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  🏆 FOUNDERS EDITION | FIRST 500 CUSTOMERS
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#555555', marginBottom: '2rem' }}>
                  The first 500 verified customers will receive our exclusive Lifetime Craft Promise.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#000000', marginBottom: '0.4rem' }}>
                      ✅ Lifetime Repair Warranty
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#555555', margin: 0, lineHeight: '1.5' }}>
                      If your Gold Stag product experiences any manufacturing, stitching, leather, or structural defect under normal use, we will repair it free of charge for life.
                    </p>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#000000', marginBottom: '0.4rem' }}>
                      ✅ One-Time Free Replacement Warranty
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#555555', margin: 0, lineHeight: '1.5' }}>
                      If our inspection determines that your product cannot be repaired due to a manufacturing defect, we will replace it once at no additional cost.
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ borderLeft: '1px solid #e2dbce', paddingLeft: '4rem' }}>
                <h3 style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#000000',
                  marginBottom: '1.2rem'
                }}>
                  Terms & Conditions
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.8rem', color: '#666666', lineHeight: '1.5' }}>
                  {[
                    "Valid for the first 500 verified purchases only.",
                    "Original proof of purchase is required.",
                    "Customers are responsible for shipping the product to the nearest Gold Stag service center or headquarters.",
                    "Warranty covers manufacturing defects, stitching failures, leather defects, and structural issues only.",
                    "Normal wear, scratches, accidental damage, misuse, theft, fire, water damage, and intentional damage are not covered.",
                    "Repairs are typically completed within 10 to 15 business days after inspection.",
                    "Replacement is subject to product availability or an equivalent model."
                  ].map((term, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <span style={{ color: '#b98620' }}>•</span>
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section: Why Gold Stag / Manifesto */}
          <div style={{
            textAlign: 'center',
            background: '#ffffff',
            border: '1px solid #e5e5e5',
            borderRadius: '12px',
            padding: '4rem 2rem'
          }}>
            <h3 style={{
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#b98620',
              marginBottom: '1.5rem'
            }}>
              Why Gold Stag?
            </h3>
            <p style={{
              fontSize: '1.1rem',
              fontFamily: 'var(--font-serif)',
              color: '#000000',
              maxWidth: '800px',
              margin: '0 auto 2rem auto',
              lineHeight: '1.6',
              fontWeight: 300
            }}>
              Luxury is defined by craftsmanship, quality, and the confidence to stand behind every product we create. Every Gold Stag piece is handcrafted, individually inspected, and built to accompany you through every journey, every achievement, and every victory.
            </p>
            
            <div style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              color: '#000000',
              fontWeight: 600,
              letterSpacing: '0.05em',
              marginBottom: '0.5rem'
            }}>
              Gold Stag
            </div>
            <div style={{
              fontSize: '0.9rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#b98620',
              marginBottom: '1.5rem'
            }}>
              Crafted for Champions. Built for Life.
            </div>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: '#666666',
              textTransform: 'uppercase'
            }}>
              FIFA World Cup 2026™ Limited Edition Collection
            </div>
          </div>
        </section>
      )}

      {isWallet && !isFifaProduct && (
        <section className="obsidian-details-section" style={{
          marginTop: '5rem',
          borderTop: '1px solid #e5e5e5',
          paddingTop: '4rem',
          fontFamily: 'var(--font-sans)',
          color: '#333333'
        }}>
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#b98620',
              display: 'block',
              marginBottom: '0.8rem'
            }}>
              GOLD STAG — {product.title}
            </span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.2rem',
              fontWeight: 300,
              letterSpacing: '0.05em',
              color: '#000000',
              textTransform: 'uppercase',
              margin: '0 auto',
              maxWidth: '800px',
              lineHeight: '1.3'
            }}>
              Where Power Meets Precision
            </h2>
          </div>

          {/* Two-Column Grid: Description & Features */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '4rem',
            marginBottom: '4rem'
          }}>
            {/* Left Column: Story */}
            <div>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.4rem',
                fontWeight: 400,
                color: '#000000',
                marginBottom: '1.5rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Product Description
              </h3>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: '#444444', marginBottom: '1.5rem' }}>
                Introducing the Gold Stag Obsidian Bifold — a masterpiece in luxury leather craftsmanship, designed for those who command attention without saying a word. Forged from the finest full-grain pebbled leather, every detail of this wallet speaks to an uncompromising standard of excellence.
              </p>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: '#444444', marginBottom: '1.5rem' }}>
                The exterior bears our signature GS monogram emboss, interwoven with the iconic four-pointed star motif — a pattern as bold as it is refined. At its heart, our legendary stag emblem stands proud, a symbol of strength, prestige, and timeless style.
              </p>
              <p style={{ fontSize: '1rem', fontWeight: 600, color: '#000000', fontStyle: 'italic' }}>
                This is not just a wallet. It is a statement.
              </p>
            </div>

            {/* Right Column: Design Features */}
            <div style={{
              background: '#fcfbf9',
              border: '1px solid #f0edf8',
              padding: '2.5rem',
              borderRadius: '12px'
            }}>
              <h3 style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#000000',
                marginBottom: '1.5rem',
                borderBottom: '1px solid #e5e5e5',
                paddingBottom: '0.5rem'
              }}>
                Design Features
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {[
                  "Premium full-grain pebbled leather — built to age beautifully",
                  "All-black stealth aesthetic — understated luxury at its finest",
                  "GS monogram embossing — our house signature, pressed with precision",
                  "Central stag emblem — hand-detailed, deeply embossed centerpiece",
                  "Four-pointed star motif — a mark of Gold Stag’s iconic heritage",
                  "Slim bifold profile — crafted to sit perfectly in any pocket"
                ].map((feat, idx) => (
                  <li key={idx} style={{ fontSize: '0.85rem', color: '#444444', display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <span style={{ color: '#b98620', marginTop: '2px' }}>•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Two-Column Grid: Interior & Dimensions */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '4rem',
            marginBottom: '4rem'
          }}>
            {/* Left Column: Interior Specs */}
            <div style={{
              background: '#fcfbf9',
              border: '1px solid #f0edf8',
              padding: '2.5rem',
              borderRadius: '12px'
            }}>
              <h3 style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#000000',
                marginBottom: '1.5rem',
                borderBottom: '1px solid #e5e5e5',
                paddingBottom: '0.5rem'
              }}>
                Interior Specifications
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {[
                  "4 card slots — holds all your essentials with ease",
                  "Full-length cash compartment — generous and accessible",
                  "Diagonal multi-purpose pocket — for receipts, cards, or IDs",
                  "Gold Stag logo emboss inside — a luxury touch, even in private"
                ].map((feat, idx) => (
                  <li key={idx} style={{ fontSize: '0.85rem', color: '#444444', display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <span style={{ color: '#b98620', marginTop: '2px' }}>•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Dimensions */}
            <div>
              <h3 style={{
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#000000',
                marginBottom: '1.5rem',
                borderBottom: '1px solid #e5e5e5',
                paddingBottom: '0.5rem'
              }}>
                Dimensions
              </h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <tbody>
                  {[
                    { label: "Width", val: "4.5 in / 11.4 cm" },
                    { label: "Height", val: "3.75 in / 9.5 cm" },
                    { label: "Depth (closed)", val: "0.4 in / 1.0 cm" },
                    { label: "Weight", val: "2.8 oz / 80g" }
                  ].map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #eaeaea' }}>
                      <td style={{ padding: '0.8rem 0', fontWeight: 'bold', color: '#333333' }}>{row.label}</td>
                      <td style={{ padding: '0.8rem 0', textAlign: 'right', color: '#555555' }}>{row.val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section: Price & Details */}
          <div style={{
            background: '#ffffff',
            border: '1px solid #eaeaea',
            borderRadius: '12px',
            padding: '3rem',
            marginBottom: '4rem',
            textAlign: 'center'
          }}>
            <h3 style={{
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#666666',
              marginBottom: '0.5rem'
            }}>
              Price
            </h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 500, color: '#000000', marginBottom: '0.5rem' }}>
              ${product.price} USD
            </div>
            <span style={{ fontSize: '0.9rem', color: '#b98620', letterSpacing: '0.05em', fontWeight: 500 }}>
              Free shipping on all U.S. orders
            </span>
          </div>

          {/* Section: Founders Edition & Terms */}
          <div style={{
            background: '#f8f6f2',
            border: '1px solid #eae5db',
            borderRadius: '12px',
            padding: '3rem',
            marginBottom: '4rem'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem' }}>
              <div>
                <h3 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.4rem',
                  color: '#000000',
                  fontWeight: 400,
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  🏆 FOUNDERS EDITION — FIRST 500 CUSTOMERS
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#555555', marginBottom: '2rem' }}>
                  Be among the first 500 to own the Gold Stag {product.title} and receive our exclusive Lifetime Craft Promise:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#000000', marginBottom: '0.4rem' }}>
                      ✅ LIFETIME REPAIR GUARANTEE
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#555555', margin: 0, lineHeight: '1.5' }}>
                      Any stitching, leather wear, or structural issue — we fix it. For life. No questions asked.
                    </p>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#000000', marginBottom: '0.4rem' }}>
                      ✅ ONE-TIME REPLACEMENT GUARANTEE
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#555555', margin: 0, lineHeight: '1.5' }}>
                      If your wallet is ever beyond repair, we replace it. Once. Free of charge.
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ borderLeft: '1px solid #e2dbce', paddingLeft: '4rem' }}>
                <h3 style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#000000',
                  marginBottom: '1.2rem'
                }}>
                  📋 TERMS & CONDITIONS APPLY
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.8rem', color: '#666666', lineHeight: '1.5' }}>
                  {[
                    "Offer valid for the first 500 verified purchases only",
                    "Replacement covers manufacturing defects and structural failure",
                    "Does not cover loss, theft, or intentional damage",
                    "Original proof of purchase required",
                    "Transferable to one (1) person with registration",
                    "Repair service turnaround: 10–15 business days",
                    "Replacement subject to availability of current or equivalent model"
                  ].map((term, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <span style={{ color: '#b98620' }}>•</span>
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section: Why Gold Stag / Manifesto */}
          <div style={{
            textAlign: 'center',
            background: '#ffffff',
            border: '1px solid #e5e5e5',
            borderRadius: '12px',
            padding: '4rem 2rem'
          }}>
            <h3 style={{
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#b98620',
              marginBottom: '1.5rem'
            }}>
              Why Gold Stag?
            </h3>
            <p style={{
              fontSize: '1.18rem',
              fontFamily: 'var(--font-serif)',
              color: '#000000',
              maxWidth: '800px',
              margin: '0 auto 2.5rem auto',
              lineHeight: '1.6',
              fontWeight: 300,
              fontStyle: 'italic'
            }}>
              “Luxury is not about price. It is about the promise.”
            </p>
            <p style={{
              fontSize: '1.05rem',
              fontFamily: 'var(--font-serif)',
              color: '#333333',
              maxWidth: '800px',
              margin: '0 auto 2.5rem auto',
              lineHeight: '1.6',
              fontWeight: 300
            }}>
              At Gold Stag, we believe a wallet should outlast trends, outlast seasons, and outlast the ordinary. Every Obsidian Bifold is inspected by hand before it reaches you — because your standards deserve nothing less.
            </p>
            
            <div style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              color: '#000000',
              fontWeight: 600,
              letterSpacing: '0.05em',
              marginBottom: '0.5rem'
            }}>
              Gold Stag
            </div>
            <div style={{
              fontSize: '0.9rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#b98620'
            }}>
              Built for the Few. Worn by the Bold.
            </div>
          </div>
        </section>
      )}

      {/* Recommended Section */}
      {recommendations.length > 0 && (
        <section className="recommendations-section" style={{ marginTop: '6rem', borderTop: '1px solid #e5e5e5', paddingTop: '5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 400 }}>
            Recommended Companions
          </h2>
          <div className="product-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            {recommendations.map((p) => (
              <ProductCard 
                key={p.id} 
                product={p}
                onOpenCart={onOpenCart}
                onRequireAuth={onRequireAuth}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
