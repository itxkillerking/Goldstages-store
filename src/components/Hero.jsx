import React from 'react';

export default function Hero() {
  const handleExploreClick = (e) => {
    e.preventDefault();
    window.location.hash = "#/category/Men's Small Leather Goods";
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      className="lv-hero-responsive animate-fade-in"
      style={{ width: '100%', backgroundColor: '#000000', position: 'relative' }}
    >
      {/* Full-width hero image */}
      <img
        src="/hero-section-image/fifa-world-cup-pic.webp"
        alt="Goldstags FIFA World Cup Limited Edition Wallet"
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        width="1920"
        height="800"
        style={{ width: '100%', height: 'auto', display: 'block', aspectRatio: '2.4 / 1' }}
      />

      {/* Explore Collection CTA — glass/transparent style, bottom-right */}
      <div style={{
        position: 'absolute',
        bottom: '8%',
        right: '3%',
        display: 'flex',
        alignItems: 'center',
      }}>
        <button
          onClick={handleExploreClick}
          style={{
            background: 'rgba(0, 0, 0, 0.25)',
            color: '#ffffff',
            border: '1.5px solid rgba(232, 200, 74, 0.85)',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans, sans-serif)',
            fontWeight: 600,
            fontSize: 'clamp(0.55rem, 2vw, 0.8rem)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            padding: 'clamp(0.4rem, 1.4vw, 0.65rem) clamp(0.75rem, 2.5vw, 1.4rem)',
            borderRadius: '2px',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            boxShadow: '0 2px 12px rgba(0,0,0,0.3), inset 0 0 12px rgba(232,200,74,0.08)',
            transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(185,134,32,0.35)';
            e.currentTarget.style.borderColor = '#e8c84a';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(0,0,0,0.25)';
            e.currentTarget.style.borderColor = 'rgba(232,200,74,0.85)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          Explore Collection →
        </button>
      </div>
    </section>
  );
}
