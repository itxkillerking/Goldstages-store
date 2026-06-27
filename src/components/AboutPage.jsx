import React from 'react';
import { ShieldCheck, Flame, Sparkles, Hammer } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="about-page container" style={{ paddingTop: '130px', paddingBottom: '80px', backgroundColor: '#ffffff' }}>
      {/* Brand Heading */}
      <div className="section-title-wrap" style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <span className="section-subtitle">Our Heritage & Craft</span>
        <h1 className="section-title text-uppercase" style={{ fontSize: '2.25rem', letterSpacing: '0.15em', fontWeight: 400 }}>The Goldstags Legacy</h1>
        <p style={{ maxWidth: '600px', margin: '1rem auto 0', color: '#666666', fontSize: '0.85rem', lineHeight: 1.6 }}>
          Established to forge life-long partners in camp preparation, thermal protection, and everyday carry utility.
        </p>
      </div>

      {/* Main Two-Column Story Grid */}
      <div className="about-grid responsive-grid-uneven" style={{ alignItems: 'start' }}>
        {/* Left Column: Brand Story */}
        <div className="about-story-block">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: '#000000', marginBottom: '1.5rem', fontWeight: 400 }}>
            Resilience by Design
          </h2>
          <p className="about-text" style={{ fontSize: '0.9rem', color: '#666666', lineHeight: '1.7', marginBottom: '1.5rem' }}>
            Goldstags was established on a single core principle: providing high-performance tools, apparel, and accessories that stand undefeated in the face of active daily use and outdoor elements. Every blade we forge, every jacket we sew, and every leather wallet we cut is engineered with uncompromising materials.
          </p>
          <p className="about-text" style={{ fontSize: '0.9rem', color: '#666666', lineHeight: '1.7', marginBottom: '2.5rem' }}>
            We bridge the gap between premium luxury heritage design and raw performance utility. We don't believe in disposable goods; our products are meticulously inspected and curated to accompany you through wilderness expeditions, culinary creations, and global journeys for decades to come.
          </p>
          
          {/* Core Craftsmanship List */}
          <div className="about-features-list" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="about-feature-item" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div 
                style={{ 
                  background: '#f6f5f3', 
                  border: '1px solid #e5e5e5',
                  borderRadius: '50%', 
                  width: '44px', 
                  height: '44px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Flame style={{ color: '#000000' }} size={20} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem', color: '#000000', marginBottom: '0.35rem', fontWeight: 600 }}>
                  Cryogenic Heat Treatment
                </strong>
                <p style={{ fontSize: '0.85rem', color: '#666666', margin: 0, lineHeight: '1.5' }}>
                  Our professional chef and hunting blades undergo liquid-nitrogen deep cryo-tempering to reach 60-62 HRC. This secures exceptional edge retention and high fracture resistance.
                </p>
              </div>
            </div>

            <div className="about-feature-item" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div 
                style={{ 
                  background: '#f6f5f3', 
                  border: '1px solid #e5e5e5',
                  borderRadius: '50%', 
                  width: '44px', 
                  height: '44px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <ShieldCheck style={{ color: '#000000' }} size={20} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem', color: '#000000', marginBottom: '0.35rem', fontWeight: 600 }}>
                  Advanced All-Weather Outerwear
                </strong>
                <p style={{ fontSize: '0.85rem', color: '#666666', margin: 0, lineHeight: '1.5' }}>
                  Our technical jackets utilize heavy-duty windproof weaves and advanced hydro-repellent membranes that successfully lock out water while allowing internal sweat vapors to escape.
                </p>
              </div>
            </div>

            <div className="about-feature-item" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <div 
                style={{ 
                  background: '#f6f5f3', 
                  border: '1px solid #e5e5e5',
                  borderRadius: '50%', 
                  width: '44px', 
                  height: '44px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Hammer style={{ color: '#000000' }} size={20} />
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem', color: '#000000', marginBottom: '0.35rem', fontWeight: 600 }}>
                  Saddle-Stitched Leather Goods
                </strong>
                <p style={{ fontSize: '0.85rem', color: '#666666', margin: 0, lineHeight: '1.5' }}>
                  We select top-grade vegetable-tanned full-grain leathers, reinforced with RFID shielding, and hand-finish them with double-threaded saddle stitching to prevent seams from ever unraveling.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Accent Stats Card */}
        <div 
          className="about-visual-card" 
          style={{ 
            padding: '3rem 2.5rem', 
            border: '1px solid #e5e5e5',
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}
        >
          <div className="craft-badge" style={{ alignSelf: 'flex-start', background: '#f6f5f3', border: '1px solid #e5e5e5', borderRadius: 0, padding: '0.4rem 0.8rem', fontSize: '0.75rem', fontWeight: 500 }}>
            <Sparkles size={12} className="craft-badge-icon" style={{ color: '#000000', marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }} />
            <span style={{ display: 'inline-block', verticalAlign: 'middle' }}>Signature Curation</span>
          </div>

          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: '#000000', margin: 0, fontWeight: 400 }}>
            Forged & Tailored
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#666666', lineHeight: '1.6', margin: 0 }}>
            Goldstags stands against the modern disposable culture of mass production. Each tool in our catalog is hand-finished, rigorously vetted, and custom-packaged, ensuring absolute compliance with safety and elite performance.
          </p>

          <div 
            className="craft-stats-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '1rem',
              marginTop: '1.5rem'
            }}
          >
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                border: '1px solid #e5e5e5',
                background: '#f6f5f3'
              }}
            >
              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#000000' }}>Cryo-Hardness</span>
              <span style={{ fontFamily: 'var(--font-serif)', color: '#000000', fontSize: '1.1rem', fontWeight: 400 }}>62 HRC</span>
            </div>
            
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                border: '1px solid #e5e5e5',
                background: '#f6f5f3'
              }}
            >
              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#000000' }}>Outerwear Shield</span>
              <span style={{ fontFamily: 'var(--font-serif)', color: '#000000', fontSize: '1.1rem', fontWeight: 400 }}>10K WP</span>
            </div>
            
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                border: '1px solid #e5e5e5',
                background: '#f6f5f3'
              }}
            >
              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#000000' }}>Leather Finish</span>
              <span style={{ fontFamily: 'var(--font-serif)', color: '#000000', fontSize: '1.1rem', fontWeight: 400 }}>Vegetable</span>
            </div>

            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                border: '1px solid #e5e5e5',
                background: '#f6f5f3'
              }}
            >
              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#000000' }}>Quality Standard</span>
              <span style={{ fontFamily: 'var(--font-serif)', color: '#000000', fontSize: '1.1rem', fontWeight: 400 }}>100% Vetted</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
