import React from 'react';
import { ShieldCheck, Flame, Sparkles, Box, Hammer } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="about-page container" style={{ paddingTop: '130px', paddingBottom: '80px' }}>
      {/* Liquid background blobs */}
      <div className="liquid-bg-container" style={{ position: 'fixed', pointerEvents: 'none', zIndex: -1 }}>
        <div className="liquid-blob blob-1" style={{ background: 'radial-gradient(circle, rgba(185, 134, 32, 0.15) 0%, transparent 60%)' }}></div>
        <div className="liquid-blob blob-3" style={{ background: 'radial-gradient(circle, rgba(100, 180, 100, 0.08) 0%, transparent 60%)' }}></div>
      </div>

      {/* Brand Heading */}
      <div className="section-title-wrap" style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <span className="section-subtitle font-sans">Our Heritage & Craft</span>
        <h1 className="section-title" style={{ fontSize: '2.75rem' }}>The Goldstags Legacy</h1>
        <p style={{ maxWidth: '600px', margin: '1rem auto 0', color: 'hsl(var(--text-muted))' }}>
          Established to forge life-long partners in camp preparation, thermal protection, and everyday carry utility.
        </p>
      </div>

      {/* Main Two-Column Story Grid */}
      <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem', alignItems: 'start' }}>
        {/* Left Column: Brand Story */}
        <div className="about-story-block">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.25rem', color: 'hsl(var(--text-silk))', marginBottom: '1.25rem' }}>
            Resilience by Design
          </h2>
          <p className="about-text" style={{ fontSize: '1.05rem', color: 'hsl(var(--text-muted))', lineHeight: '1.7', marginBottom: '1.5rem' }}>
            Goldstags was established on a single core principle: providing high-performance tools, apparel, and accessories that stand undefeated in the face of active daily use and outdoor elements. Every blade we forge, every jacket we sew, and every leather wallet we cut is engineered with uncompromising materials.
          </p>
          <p className="about-text" style={{ fontSize: '1rem', color: 'hsl(var(--text-muted))', lineHeight: '1.7', marginBottom: '2.5rem' }}>
            We bridge the gap between premium luxury heritage design and raw performance utility. We don't believe in disposable goods; our products are meticulously inspected and curated to accompany you through wilderness expeditions, culinary creations, and global journeys for decades to come.
          </p>
          
          {/* Core Craftsmanship List */}
          <div className="about-features-list" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="about-feature-item" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div 
                style={{ 
                  background: 'rgba(185, 134, 32, 0.08)', 
                  border: '1px solid var(--border-glass)',
                  borderRadius: '50%', 
                  width: '44px', 
                  height: '44px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Flame style={{ color: 'hsl(var(--amber-gold))' }} size={20} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.1rem', color: 'hsl(var(--text-silk))', marginBottom: '0.35rem' }}>
                  Cryogenic Heat Treatment
                </strong>
                <p style={{ fontSize: '0.9rem', color: 'hsl(var(--text-muted))', margin: 0, lineHeight: '1.5' }}>
                  Our professional chef and hunting blades undergo liquid-nitrogen deep cryo-tempering to reach 60-62 HRC. This secures exceptional edge retention and high fracture resistance.
                </p>
              </div>
            </div>

            <div className="about-feature-item" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div 
                style={{ 
                  background: 'rgba(185, 134, 32, 0.08)', 
                  border: '1px solid var(--border-glass)',
                  borderRadius: '50%', 
                  width: '44px', 
                  height: '44px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <ShieldCheck style={{ color: 'hsl(var(--amber-gold))' }} size={20} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.1rem', color: 'hsl(var(--text-silk))', marginBottom: '0.35rem' }}>
                  Advanced All-Weather Outerwear
                </strong>
                <p style={{ fontSize: '0.9rem', color: 'hsl(var(--text-muted))', margin: 0, lineHeight: '1.5' }}>
                  Our technical jackets utilize heavy-duty windproof weaves and advanced hydro-repellent membranes that successfully lock out water while allowing internal sweat vapors to escape.
                </p>
              </div>
            </div>

            <div className="about-feature-item" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div 
                style={{ 
                  background: 'rgba(185, 134, 32, 0.08)', 
                  border: '1px solid var(--border-glass)',
                  borderRadius: '50%', 
                  width: '44px', 
                  height: '44px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Hammer style={{ color: 'hsl(var(--amber-gold))' }} size={20} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '1.1rem', color: 'hsl(var(--text-silk))', marginBottom: '0.35rem' }}>
                  Saddle-Stitched Leather Goods
                </strong>
                <p style={{ fontSize: '0.9rem', color: 'hsl(var(--text-muted))', margin: 0, lineHeight: '1.5' }}>
                  We select top-grade vegetable-tanned full-grain leathers, reinforced with RFID shielding, and hand-finish them with double-threaded saddle stitching to prevent seams from ever unraveling.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Accent Stats Card */}
        <div 
          className="about-visual-card glass-panel" 
          style={{ 
            padding: '3rem 2.5rem', 
            borderRadius: '24px', 
            border: '1px solid var(--border-glass)',
            boxShadow: 'var(--shadow-heavy)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}
        >
          <div className="craft-badge" style={{ alignSelf: 'flex-start' }}>
            <Sparkles size={16} className="craft-badge-icon animate-pulse" style={{ color: 'hsl(var(--amber-glow))' }} />
            <span>Signature Curation</span>
          </div>

          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'hsl(var(--text-silk))', margin: 0 }}>
            Forged & Tailored
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'hsl(var(--text-muted))', lineHeight: '1.6', margin: 0 }}>
            Goldstags stands against the modern disposable culture of mass production. Each tool in our catalog is hand-finished, rigorously vetted, and custom-packaged, ensuring absolute compliance with safety and elite performance.
          </p>

          <div 
            className="craft-stats-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '1.25rem',
              marginTop: '1.5rem'
            }}
          >
            <div 
              className="stat-pill-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem 1.25rem',
                border: '1px solid var(--border-dim)',
                borderRadius: '12px',
                background: 'rgba(20, 23, 31, 0.02)'
              }}
            >
              <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Cryo-Hardness</span>
              <span style={{ fontFamily: 'var(--font-serif)', color: 'hsl(var(--amber-gold))', fontSize: '1.2rem', fontWeight: 800 }}>62 HRC</span>
            </div>
            
            <div 
              className="stat-pill-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem 1.25rem',
                border: '1px solid var(--border-dim)',
                borderRadius: '12px',
                background: 'rgba(20, 23, 31, 0.02)'
              }}
            >
              <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Outerwear Shield</span>
              <span style={{ fontFamily: 'var(--font-serif)', color: 'hsl(var(--amber-gold))', fontSize: '1.2rem', fontWeight: 800 }}>10K WP</span>
            </div>
            
            <div 
              className="stat-pill-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem 1.25rem',
                border: '1px solid var(--border-dim)',
                borderRadius: '12px',
                background: 'rgba(20, 23, 31, 0.02)'
              }}
            >
              <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Leather Finish</span>
              <span style={{ fontFamily: 'var(--font-serif)', color: 'hsl(var(--amber-gold))', fontSize: '1.2rem', fontWeight: 800 }}>Vegetable</span>
            </div>

            <div 
              className="stat-pill-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem 1.25rem',
                border: '1px solid var(--border-dim)',
                borderRadius: '12px',
                background: 'rgba(20, 23, 31, 0.02)'
              }}
            >
              <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Quality Standard</span>
              <span style={{ fontFamily: 'var(--font-serif)', color: 'hsl(var(--amber-gold))', fontSize: '1.2rem', fontWeight: 800 }}>100% Vetted</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
