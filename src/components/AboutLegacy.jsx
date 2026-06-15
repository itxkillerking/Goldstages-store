import React from 'react';
import { ShieldCheck, Flame, Sparkles, X } from 'lucide-react';

export default function AboutLegacy({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay open" style={{ zIndex: 10002 }}>
      {/* Liquid background blobs */}
      <div className="liquid-bg-container">
        <div className="liquid-blob blob-1" style={{ background: 'radial-gradient(circle, rgba(185, 134, 32, 0.15) 0%, transparent 60%)' }}></div>
        <div className="liquid-blob blob-3" style={{ background: 'radial-gradient(circle, rgba(100, 180, 100, 0.08) 0%, transparent 60%)' }}></div>
      </div>

      <div className="liquid-glass-card" style={{ maxWidth: '850px', width: '100%', padding: '2.5rem', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
        <button 
          className="auth-modal-close" 
          onClick={onClose}
          aria-label="Close brand legacy modal"
          style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', zIndex: 10 }}
        >
          <X size={20} />
        </button>

        {/* Modal content starts here */}
        <div className="about-legacy-modal-content" style={{ marginTop: '0.5rem' }}>
          {/* Section Heading */}
          <div className="section-title-wrap" style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
            <span className="section-subtitle font-sans" style={{ display: 'block', fontSize: '0.85rem', color: 'hsl(var(--amber-gold))', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>Our Heritage & Craft</span>
            <h2 className="section-title" style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '2.25rem', color: 'hsl(var(--text-silk))' }}>The Goldstags Legacy</h2>
          </div>

          {/* Narrative Split */}
          <div className="about-grid">
            {/* Left Column: Brand Story */}
            <div className="about-story-block">
              <h3 className="about-block-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'hsl(var(--text-silk))', marginBottom: '0.75rem' }}>Resilience by Design</h3>
              <p className="about-text" style={{ fontSize: '0.92rem', color: 'hsl(var(--text-muted))', lineHeight: '1.6', marginBottom: '1rem' }}>
                Goldstags was established on a single principle: providing tools and apparel that stand undefeated in the face of rigorous daily utility and outdoor exposure. Every blade we forge and every jacket we assemble is built to serve as a lifelong partner in camp preparation and thermal shielding.
              </p>
              <p className="about-text" style={{ fontSize: '0.92rem', color: 'hsl(var(--text-muted))', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                Our products bridge the gap between premium heritage design and active performance. We utilize surgical high-carbon Damascus steel for outstanding razor edge preservation, and technical triple-layer weaves for our all-weather technical jackets.
              </p>
              
              <div className="about-features-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="about-feature-item" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Flame className="about-feature-icon" size={18} style={{ color: 'hsl(var(--amber-gold))', flexShrink: 0, marginTop: '0.15rem' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem', color: 'hsl(var(--text-silk))', marginBottom: '0.15rem' }}>Surgical Heat Treatment</strong>
                    <p style={{ fontSize: '0.82rem', color: 'hsl(var(--text-muted))', margin: 0, lineHeight: '1.4' }}>Knives are deep-cryo hardened to 60-62 HRC to secure optimal cutting strength and longevity.</p>
                  </div>
                </div>
                <div className="about-feature-item" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <ShieldCheck className="about-feature-icon" size={18} style={{ color: 'hsl(var(--amber-gold))', flexShrink: 0, marginTop: '0.15rem' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem', color: 'hsl(var(--text-silk))', marginBottom: '0.15rem' }}>Performance Outerwear Membrane</strong>
                    <p style={{ fontSize: '0.82rem', color: 'hsl(var(--text-muted))', margin: 0, lineHeight: '1.4' }}>Jackets feature hydro-repellent dynamic coatings while allowing micro-vapor sweat evacuation.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Craft Card */}
            <div className="about-visual-card">
              <div className="craft-badge" style={{ marginBottom: '0.5rem' }}>
                <Sparkles size={16} className="craft-badge-icon animate-pulse" style={{ color: 'hsl(var(--amber-glow))' }} />
                <span>Premium Pedigree</span>
              </div>

              <h4 className="craft-card-title" style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'hsl(var(--text-silk))' }}>Forged & Tailored</h4>
              <p className="craft-card-desc" style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))', lineHeight: '1.55', margin: 0 }}>
                We stand against the disposable culture of mass production. Each knife and technical coat in our catalog undergoes rigorous quality curation, ensuring absolute compliance with safety standards for high-risk tools and premium outdoor apparel.
              </p>

              <div className="craft-stats-grid">
                <div className="stat-pill">
                  <span className="stat-num">62HRC</span>
                  <span className="stat-label">Blade Strength</span>
                </div>
                <div className="stat-pill">
                  <span className="stat-num">10K</span>
                  <span className="stat-label">Hydro Repellent</span>
                </div>
                <div className="stat-pill">
                  <span className="stat-num">100%</span>
                  <span className="stat-label">Curation Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
