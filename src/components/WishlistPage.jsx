import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/productsData';

export default function WishlistPage({ onOpenAuth }) {
  const { currentUser, addToCart } = useCart();
  const [wishlist, setWishlist] = useState([]);

  // Load wishlist from localStorage
  const loadWishlist = () => {
    try {
      const stored = localStorage.getItem('goldstags_wishlist');
      setWishlist(stored ? JSON.parse(stored) : []);
    } catch {
      setWishlist([]);
    }
  };

  useEffect(() => {
    loadWishlist();
    // Listen for updates from other components
    const handleWishlistUpdate = () => {
      loadWishlist();
    };
    window.addEventListener('wishlist-updated', handleWishlistUpdate);
    return () => window.removeEventListener('wishlist-updated', handleWishlistUpdate);
  }, []);

  // Remove product from wishlist
  const removeFromWishlist = (productId) => {
    try {
      const stored = localStorage.getItem('goldstags_wishlist');
      const list = stored ? JSON.parse(stored) : [];
      const updated = list.filter(id => id !== productId);
      localStorage.setItem('goldstags_wishlist', JSON.stringify(updated));
      setWishlist(updated);
      window.dispatchEvent(new Event('wishlist-updated'));
    } catch (e) {
      console.error(e);
    }
  };

  // Get products that are in the wishlist
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  // 1. Not Logged In State (Design Reference empty state)
  if (!currentUser) {
    return (
      <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', marginTop: '80px', fontFamily: 'var(--font-sans)', color: '#000000' }}>
        
        {/* Header Title */}
        <div style={{ 
          borderBottom: '1px solid #eaeaea', 
          padding: '2.5rem 0',
          textAlign: 'center'
        }}>
          <span style={{ 
            fontSize: '11px', 
            fontWeight: 600, 
            letterSpacing: '0.2em', 
            textTransform: 'uppercase',
            color: '#666666'
          }}>
            GOLD STAG | MYLV ACCOUNT
          </span>
        </div>

        {/* Empty Centered Box */}
        <div style={{ 
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6rem 2rem',
          maxWidth: '600px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h1 style={{ 
            fontFamily: 'var(--font-sans)', 
            fontSize: '1.8rem', 
            fontWeight: 300, 
            marginBottom: '1rem',
            color: '#000000'
          }}>
            Your wishlist is empty.
          </h1>
          <p style={{ 
            fontSize: '0.9rem', 
            lineHeight: '1.6',
            color: '#666666',
            fontWeight: 300,
            marginBottom: '0.4rem'
          }}>
            Save products and looks to your wishlist and share them.
          </p>
          <p style={{ 
            fontSize: '0.9rem', 
            color: '#666666',
            fontWeight: 300,
            marginBottom: '2rem'
          }}>
            Need inspiration?
          </p>

          <button 
            onClick={onOpenAuth}
            style={{ 
              backgroundColor: '#000000',
              color: '#ffffff',
              border: 'none',
              borderRadius: '24px',
              padding: '14px 50px',
              fontSize: '0.85rem',
              fontWeight: 500,
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
              transition: 'background-color 0.2s'
            }}
            className="contact-action-btn-primary"
          >
            Sign In
          </button>
        </div>

      </div>
    );
  }

  // 2. Logged In State
  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', marginTop: '80px', fontFamily: 'var(--font-sans)', color: '#000000' }}>
      
      {/* Header Title */}
      <div style={{ 
        borderBottom: '1px solid #eaeaea', 
        padding: '2.5rem 0',
        textAlign: 'center'
      }}>
        <span style={{ 
          fontSize: '11px', 
          fontWeight: 600, 
          letterSpacing: '0.2em', 
          textTransform: 'uppercase',
          color: '#666666'
        }}>
          GOLD STAG | MYLV WISHLIST
        </span>
        <h2 style={{ 
          fontFamily: 'var(--font-serif)', 
          fontSize: '2rem', 
          fontWeight: 300, 
          margin: '0.5rem 0 0 0'
        }}>
          Your Wishlist
        </h2>
      </div>

      {wishlistedProducts.length === 0 ? (
        /* Empty wishlist for signed in user */
        <div style={{ 
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6rem 2rem',
          maxWidth: '600px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h1 style={{ 
            fontFamily: 'var(--font-sans)', 
            fontSize: '1.8rem', 
            fontWeight: 300, 
            marginBottom: '1rem',
            color: '#000000'
          }}>
            Your wishlist is empty.
          </h1>
          <p style={{ 
            fontSize: '0.9rem', 
            lineHeight: '1.6',
            color: '#666666',
            fontWeight: 300,
            marginBottom: '2rem'
          }}>
            Save products and looks to your wishlist and share them.
          </p>

          <a 
            href="#/"
            style={{ 
              backgroundColor: '#000000',
              color: '#ffffff',
              border: 'none',
              borderRadius: '24px',
              padding: '14px 40px',
              fontSize: '0.85rem',
              fontWeight: 500,
              textDecoration: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
              transition: 'background-color 0.2s'
            }}
            className="contact-action-btn-primary"
          >
            Discover Our Collections
          </a>
        </div>
      ) : (
        /* Active Wishlist items Grid */
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '3rem 2rem' 
          }} className="wishlist-grid">
            
            {wishlistedProducts.map((product) => {
              // Extract primary display image
              const primaryImg = product.colors && product.colors.length > 0 && product.images && product.images[product.colors[0]] && product.images[product.colors[0]].length > 0
                ? product.images[product.colors[0]][0] 
                : product.image;

              return (
                <div 
                  key={product.id} 
                  style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    position: 'relative',
                    backgroundColor: '#ffffff',
                    border: '1px solid #eaeaea',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}
                >
                  {/* Remove/Wishlist Toggle Button */}
                  <button 
                    onClick={() => removeFromWishlist(product.id)}
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255,255,255,0.9)',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 10,
                      boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
                      transition: 'all 0.2s'
                    }}
                    className="wishlist-remove-btn"
                    title="Remove from wishlist"
                  >
                    <Heart size={16} fill="#000000" stroke="#000000" />
                  </button>

                  {/* Product Image Link */}
                  <a 
                    href={`#/product/${product.id}`}
                    style={{ 
                      display: 'block', 
                      backgroundColor: '#f6f6f6',
                      padding: '2rem 1.5rem',
                      textAlign: 'center'
                    }}
                  >
                    <img loading="lazy" decoding="async" 
                      src={primaryImg} 
                      alt={product.title} 
                      style={{ 
                        maxHeight: '200px', 
                        maxWidth: '100%', 
                        objectFit: 'contain',
                        display: 'inline-block' 
                      }} 
                    />
                  </a>

                  {/* Info details */}
                  <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <span style={{ 
                      fontSize: '10px', 
                      fontWeight: 600, 
                      letterSpacing: '0.1em', 
                      color: '#888888',
                      textTransform: 'uppercase',
                      marginBottom: '0.25rem'
                    }}>
                      GOLD STAG
                    </span>
                    <h3 style={{ 
                      fontSize: '0.95rem', 
                      fontWeight: 500, 
                      color: '#000000', 
                      margin: '0 0 0.5rem 0' 
                    }}>
                      {product.title}
                    </h3>
                    <div style={{ 
                      fontSize: '0.9rem', 
                      fontWeight: 400, 
                      color: '#000000',
                      marginBottom: '1.5rem'
                    }}>
                      ${product.price} USD
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: 'auto' }}>
                      <button 
                        onClick={() => addToCart(product)}
                        style={{
                          width: '100%',
                          backgroundColor: '#000000',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '20px',
                          padding: '10px 16px',
                          fontSize: '0.8rem',
                          fontWeight: 500,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.5rem',
                          transition: 'background-color 0.2s'
                        }}
                        className="contact-action-btn-primary"
                      >
                        <ShoppingBag size={14} />
                        Add to Shopping Bag
                      </button>

                      <a 
                        href={`#/product/${product.id}`}
                        style={{
                          display: 'block',
                          textAlign: 'center',
                          border: '1px solid #eaeaea',
                          borderRadius: '20px',
                          padding: '8px 16px',
                          fontSize: '0.8rem',
                          color: '#000000',
                          textDecoration: 'none',
                          fontWeight: 400,
                          cursor: 'pointer',
                          transition: 'background-color 0.2s'
                        }}
                        className="contact-action-btn"
                      >
                        View Details
                      </a>
                    </div>
                  </div>

                </div>
              );
            })}

          </div>
        </div>
      )}

    </div>
  );
}
