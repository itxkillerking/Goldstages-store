import React, { useRef, useState, useEffect } from 'react';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LoaderIcon from './LoaderIcon';

export default function ProductCard({ product, variant, onOpenCart, onRequireAuth }) {
  const { addToCart, currentUser } = useCart();
  const imgRef = useRef(null);
  const scrollContainerRef = useRef(null);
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

  useEffect(() => {
    if (hasColors) {
      setSelectedColor(product.colors[0]);
      setActiveImageIndex(0);
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      }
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

    addToCart(cartProduct);
    setIsAdding(false);
    if (onOpenCart) onOpenCart();
  };

  const handleCardClick = () => {
    window.location.hash = `#/product/${product.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToNextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (scrollContainerRef.current) {
      const nextIndex = (activeImageIndex + 1) % currentImagesArray.length;
      const scrollAmount = scrollContainerRef.current.clientWidth * nextIndex;
      scrollContainerRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
      setActiveImageIndex(nextIndex);
    }
  };

  const scrollToPrevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (scrollContainerRef.current) {
      const prevIndex = (activeImageIndex - 1 + currentImagesArray.length) % currentImagesArray.length;
      const scrollAmount = scrollContainerRef.current.clientWidth * prevIndex;
      scrollContainerRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
      setActiveImageIndex(prevIndex);
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const scrollLeft = scrollContainerRef.current.scrollLeft;
      const width = scrollContainerRef.current.clientWidth;
      const newIndex = Math.round(scrollLeft / width);
      if (newIndex !== activeImageIndex) {
        setActiveImageIndex(newIndex);
      }
    }
  };

  return (
    <article 
      onClick={handleCardClick} 
      className="lv-unified-product-card"
      style={{ 
        cursor: 'pointer', 
        display: 'flex', 
        flexDirection: 'column', 
        width: '100%', 
        textDecoration: 'none', 
        color: 'inherit',
        backgroundColor: 'transparent',
        transition: 'opacity 0.2s ease',
        position: 'relative'
      }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div 
        style={{ 
          position: 'relative', 
          backgroundColor: '#f6f5f3', 
          width: '100%', 
          aspectRatio: '1 / 1',
          overflow: 'hidden',
          marginBottom: '1rem'
        }}
      >
        {/* Scrollable Image Container */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="hide-scrollbar"
          style={{
            display: 'flex',
            overflowX: currentImagesArray.length > 1 ? 'auto' : 'hidden',
            scrollSnapType: 'x mandatory',
            width: '100%',
            height: '100%',
            scrollBehavior: 'smooth',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {currentImagesArray.map((imgSrc, idx) => (
            <div 
              key={idx} 
              style={{ 
                flex: '0 0 100%', 
                scrollSnapAlign: 'start', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                padding: '2rem'
              }}
            >
              <img 
                src={imgSrc} 
                alt={`${product.title} - View ${idx + 1}`} 
                style={{ width: '90%', height: '90%', objectFit: 'contain', transition: 'opacity 0.3s ease' }}
              />
            </div>
          ))}
        </div>

        {/* Hover Navigation Arrows (Desktop) */}
        {isHovering && currentImagesArray.length > 1 && (
          <>
            <button 
              onClick={scrollToPrevImage}
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.7)',
                borderRadius: '50%',
                border: 'none',
                cursor: 'pointer',
                color: '#19110b',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
              }}
            >
              <ChevronLeft size={20} strokeWidth={1.5} />
            </button>
            <button 
              onClick={scrollToNextImage}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(255, 255, 255, 0.7)',
                borderRadius: '50%',
                border: 'none',
                cursor: 'pointer',
                color: '#19110b',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
              }}
            >
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          </>
        )}

        {/* Wishlist Icon */}
        <button 
          onClick={handleWishlistToggle}
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '5px',
            color: '#19110b',
            transition: 'transform 0.2s',
            zIndex: 10
          }}
          aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
        >
          <Heart size={22} strokeWidth={1.5} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Scroll Progress Dots */}
        {currentImagesArray.length > 1 && (
          <div style={{ position: 'absolute', bottom: '12px', left: '0', right: '0', display: 'flex', justifyContent: 'center', gap: '6px', pointerEvents: 'none' }}>
            {currentImagesArray.map((_, idx) => (
              <div
                key={idx}
                style={{
                  width: activeImageIndex === idx ? '16px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  backgroundColor: activeImageIndex === idx ? '#19110b' : 'rgba(0,0,0,0.2)',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Info Section - Left Aligned to match reference */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '0 0.25rem' }}>
        <span style={{ fontSize: '0.75rem', color: '#666666', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          {product.category}
        </span>
        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 400, fontFamily: 'var(--font-sans)', color: '#19110b', lineHeight: '1.4' }}>
          {product.title}
        </h3>
        
        {/* Colors Selection - LV Style (Bottom left aligned with price) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.25rem' }}>
          <div style={{ fontSize: '0.95rem', color: '#19110b', fontFamily: 'var(--font-sans)' }}>
            ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>

          {hasColors && (
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }} onClick={e => e.stopPropagation()}>
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    backgroundColor: color.code,
                    border: selectedColor && selectedColor.name === color.name ? '1px solid #19110b' : '1px solid #d9d9d9',
                    boxShadow: selectedColor && selectedColor.name === color.name ? '0 0 0 1.5px #ffffff inset' : 'none',
                    padding: 0,
                    cursor: 'pointer'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedColor(color);
                    setActiveImageIndex(0);
                    if (scrollContainerRef.current) scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                  }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 0 && <span style={{ fontSize: '0.75rem', color: '#666666', marginLeft: '2px' }}>+ {product.colors.length}</span>}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
