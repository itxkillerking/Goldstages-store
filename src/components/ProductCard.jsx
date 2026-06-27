import React, { useRef, useState, useEffect } from 'react';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LoaderIcon from './LoaderIcon';

export default function ProductCard({ product, variant = 'lv', onOpenCart, onRequireAuth }) {
  const { addToCart, currentUser } = useCart();
  const imgRef = useRef(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // General Image and Color Variables
  const hasColors = product.colors && product.colors.length > 0;
  const hasImages = product.images && product.images.length > 0;
  
  const [selectedColor, setSelectedColor] = useState(hasColors ? product.colors[0] : null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Setup images array based on selected color or fallback to product.images or just product.image
  let currentImagesArray = [];
  if (selectedColor && selectedColor.images && selectedColor.images.length > 0) {
    currentImagesArray = selectedColor.images;
  } else if (hasImages) {
    currentImagesArray = product.images;
  } else {
    currentImagesArray = [product.image];
  }

  const currentImage = currentImagesArray[activeImageIndex] || product.image;

  useEffect(() => {
    if (hasColors) {
      setSelectedColor(product.colors[0]);
      setActiveImageIndex(0);
    }
  }, [product, hasColors]);

  // Sync wishlist status with localStorage
  useEffect(() => {
    const checkWishlist = () => {
      try {
        const stored = localStorage.getItem('goldstags_wishlist');
        const parsed = stored ? JSON.parse(stored) : [];
        setIsWishlisted(parsed.includes(product.id));
      } catch {}
    };
    checkWishlist();
    window.addEventListener('wishlist-updated', checkWishlist);
    return () => window.removeEventListener('wishlist-updated', checkWishlist);
  }, [product.id]);

  // Auto slide effect
  useEffect(() => {
    let intervalId;
    if (isHovering && currentImagesArray.length > 1 && variant === 'lv') {
      intervalId = setInterval(() => {
        setActiveImageIndex((prev) => (prev + 1) % currentImagesArray.length);
      }, 1500); // cycle every 1.5s
    }
    return () => clearInterval(intervalId);
  }, [isHovering, currentImagesArray.length, variant]);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!currentUser) {
      if (onRequireAuth) {
        onRequireAuth(product, 'wishlist');
      }
      return;
    }
    try {
      const stored = localStorage.getItem('goldstags_wishlist');
      let parsed = stored ? JSON.parse(stored) : [];
      if (parsed.includes(product.id)) {
        parsed = parsed.filter(id => id !== product.id);
      } else {
        parsed = [...parsed, product.id];
      }
      localStorage.setItem('goldstags_wishlist', JSON.stringify(parsed));
      setIsWishlisted(parsed.includes(product.id));
      window.dispatchEvent(new Event('wishlist-updated'));
    } catch {}
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdding) return;

    const cartProduct = selectedColor 
      ? {
          ...product,
          id: `${product.id}-${selectedColor.name}`,
          title: `${product.title} - ${selectedColor.name}`,
          image: selectedColor.images && selectedColor.images.length > 0 ? selectedColor.images[0] : product.image,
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
        if (onOpenCart) onOpenCart();
      }, 1050);
    } else {
      addToCart(cartProduct);
      setIsAdding(false);
      if (onOpenCart) onOpenCart();
    }
  };

  const handleCardClick = () => {
    window.location.hash = `#/product/${product.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % currentImagesArray.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + currentImagesArray.length) % currentImagesArray.length);
  };

  // HOMEPAGE VARIANT - Original Design
  if (variant === 'homepage') {
    return (
      <article className="product-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
        <div className="product-image-container" style={{ position: 'relative' }}>
          <img 
            ref={imgRef}
            src={currentImage} 
            alt={product.title} 
            className="product-image"
            loading="lazy"
          />
          {hasColors && currentImagesArray.length > 1 && (
            <div className="product-card-slides" style={{ position: 'absolute', bottom: '12px', left: '0', right: '0', display: 'flex', justifyContent: 'center', gap: '6px', zIndex: 10 }} onClick={e => e.stopPropagation()}>
              {currentImagesArray.map((img, idx) => (
                <button
                  key={idx}
                  style={{
                    width: activeImageIndex === idx ? '16px' : '6px',
                    height: '6px',
                    borderRadius: '3px',
                    backgroundColor: activeImageIndex === idx ? '#000000' : '#bbbbbb',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveImageIndex(idx);
                  }}
                  onMouseEnter={() => setActiveImageIndex(idx)}
                />
              ))}
            </div>
          )}
          <button 
            className={`lv-heart-btn ${isWishlisted ? 'active' : ''}`}
            onClick={handleWishlistToggle}
            aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
          >
            <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>
        {hasColors && (
          <div className="product-card-colors" style={{ display: 'flex', gap: '8px', padding: '8px 12px 0 12px', justifyContent: 'flex-start' }} onClick={e => e.stopPropagation()}>
            {product.colors.map((color) => (
              <button
                key={color.name}
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  backgroundColor: color.code,
                  border: selectedColor && selectedColor.name === color.name ? '1px solid #000' : '1px solid #ccc',
                  boxShadow: selectedColor && selectedColor.name === color.name ? '0 0 0 1.5px #fff, 0 0 0 2.5px #000' : 'none',
                  padding: 0,
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedColor(color);
                  setActiveImageIndex(0);
                }}
                title={color.name}
              />
            ))}
          </div>
        )}
        <div className="product-info-row">
          <span className="product-category">{product.category}</span>
          <h3 className="product-title">{product.title}</h3>
        </div>
        <div className="product-footer">
          <div className="product-price">
            <span className="product-price-symbol">$</span>
            {product.price}
          </div>
          <button 
            className="lv-btn-pill"
            onClick={handleAddToCart}
            disabled={isAdding}
            aria-label={`Add ${product.title} to cart`}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            {isAdding ? (
              <>
                <LoaderIcon size={16} color="#000000" />
                <span>Adding...</span>
              </>
            ) : 'Add to Bag'}
          </button>
        </div>
      </article>
    );
  }

  // LV VARIANT - New Minimalist Design
  return (
    <article 
      onClick={handleCardClick} 
      style={{ 
        cursor: 'pointer', 
        display: 'flex', 
        flexDirection: 'column', 
        width: '100%', 
        textDecoration: 'none', 
        color: 'inherit',
        backgroundColor: '#f6f5f3',
        transition: 'opacity 0.2s ease',
        position: 'relative'
      }}
      onMouseEnter={(e) => {
        setIsHovering(true);
      }}
      onMouseLeave={(e) => {
        setIsHovering(false);
      }}
    >
      <div 
        style={{ 
          position: 'relative', 
          backgroundColor: 'transparent', 
          width: '100%', 
          aspectRatio: '1 / 1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
          padding: '2rem'
        }}
      >
        <img 
          ref={imgRef}
          src={currentImage} 
          alt={product.title} 
          style={{ width: '85%', height: '85%', objectFit: 'contain', transition: 'opacity 0.3s ease' }}
          loading="lazy"
        />

        {/* Hover Navigation Arrows */}
        {isHovering && currentImagesArray.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#666666',
                padding: '5px'
              }}
            >
              <ChevronLeft size={24} strokeWidth={1} />
            </button>
            <button 
              onClick={nextImage}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#666666',
                padding: '5px'
              }}
            >
              <ChevronRight size={24} strokeWidth={1} />
            </button>
          </>
        )}

        {/* Wishlist Icon */}
        <button 
          onClick={handleWishlistToggle}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '5px',
            color: '#19110b',
            transition: 'transform 0.2s'
          }}
          aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
        >
          <Heart size={20} strokeWidth={1} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', padding: '0 1.5rem 2rem 1.5rem' }}>
        <span style={{ fontSize: '0.75rem', color: '#666666', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em' }}>New</span>
        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 400, fontFamily: 'var(--font-sans)', color: '#19110b' }}>
          {product.title}
        </h3>
        <div style={{ fontSize: '0.9rem', color: '#666666', fontFamily: 'var(--font-sans)' }}>
          ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
        
        {/* Colors Selection - LV Style */}
        {hasColors && (
          <div style={{ display: 'flex', gap: '6px', marginTop: '0.75rem' }} onClick={e => e.stopPropagation()}>
            {product.colors.map((color) => (
              <button
                key={color.name}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: color.code,
                  border: selectedColor && selectedColor.name === color.name ? '1px solid #19110b' : '1px solid #d9d9d9',
                  boxShadow: selectedColor && selectedColor.name === color.name ? '0 0 0 1px #f6f5f3 inset' : 'none',
                  padding: 0,
                  cursor: 'pointer'
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedColor(color);
                  setActiveImageIndex(0);
                }}
                onMouseEnter={() => {
                  setSelectedColor(color);
                  setActiveImageIndex(0);
                }}
                title={color.name}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
