import React, { useRef, useState } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onOpenCart, onRequireAuth }) {
  const { addToCart, currentUser } = useCart();
  const imgRef = useRef(null);
  const [isAdding, setIsAdding] = useState(false);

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
      // 1. Get bounding rects of image and cart bag button
      const imgRect = imgElement.getBoundingClientRect();
      const cartRect = cartButton.getBoundingClientRect();

      // 2. Create the floating balloon element
      const floatingBalloon = document.createElement('img');
      floatingBalloon.src = product.image;
      floatingBalloon.className = 'balloon-fly';
      
      // Position exactly over the card image
      floatingBalloon.style.left = `${imgRect.left}px`;
      floatingBalloon.style.top = `${imgRect.top}px`;
      floatingBalloon.style.width = `${imgRect.width}px`;
      floatingBalloon.style.height = `${imgRect.height}px`;
      
      // Calculate delta values to translate
      const startCenterX = imgRect.left + imgRect.width / 2;
      const startCenterY = imgRect.top + imgRect.height / 2;
      const endCenterX = cartRect.left + cartRect.width / 2;
      const endCenterY = cartRect.top + cartRect.height / 2;
      
      const deltaX = endCenterX - startCenterX;
      const deltaY = endCenterY - startCenterY;

      // 3. Inject custom CSS variables for keyframes
      floatingBalloon.style.setProperty('--fly-x', `${deltaX}px`);
      floatingBalloon.style.setProperty('--fly-y', `${deltaY}px`);

      // Append to body
      document.body.appendChild(floatingBalloon);

      // 4. After animation finishes (1100ms matches css), complete addition
      setTimeout(() => {
        floatingBalloon.remove();
        addToCart(product);
        setIsAdding(false);
        // Open the Cart Drawer
        onOpenCart();
      }, 1050);
    } else {
      // Fallback if elements not fully rendered
      addToCart(product);
      setIsAdding(false);
      onOpenCart();
    }
  };

  return (
    <article className="product-card">
      <div 
        className="product-image-container"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          window.location.hash = `#/product/${product.id}`;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <img 
          ref={imgRef}
          src={product.image} 
          alt={product.title} 
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="product-info-row">
        <span className="product-category">{product.category}</span>
        <h3 
          className="product-title"
          style={{ cursor: 'pointer', transition: 'var(--transition-fast)' }}
          onClick={() => {
            window.location.hash = `#/product/${product.id}`;
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {product.title}
        </h3>
        <p className="product-description">{product.description}</p>
      </div>

      <div className="product-footer" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
        <div className="product-price">
          <span className="product-price-symbol">$</span>
          {product.price}
        </div>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button 
            className="btn-secondary"
            style={{ padding: '0.55rem 0.85rem', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, borderRadius: '6px' }}
            onClick={() => {
              window.location.hash = `#/product/${product.id}`;
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Details
          </button>
          <button 
            className="btn-add-cart"
            onClick={handleAddToCart}
            disabled={isAdding}
            aria-label={`Add ${product.title} to cart`}
            style={{ padding: '0.55rem 0.85rem', fontSize: '0.75rem', borderRadius: '6px' }}
          >
            <ShoppingCart size={13} style={{ marginRight: '3px', verticalAlign: 'middle' }} />
            {isAdding ? '...' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}
