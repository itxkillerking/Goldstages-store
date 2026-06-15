import React from 'react';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

export default function Footer({ onOpenModal }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Brand details */}
        <div className="footer-brand">
          <a href="#home" className="logo-link" style={{ alignSelf: 'flex-start' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <ShieldCheck className="logo-icon" size={24} />
            <span className="logo-text">GOLDSTAGS</span>
          </a>
          <p className="footer-description">
            Goldstags Cutlery is a premium vendor of high-end hand-forged Damascus steel culinary tools and outdoor survival blades. We believe in ultimate craftsmanship, lifetime durability, and high-performance utility.
          </p>
        </div>

        {/* Legal links */}
        <div>
          <h4 className="footer-heading">Legal & Compliance</h4>
          <ul className="footer-links-list">
            <li>
              <button className="footer-modal-link" onClick={() => onOpenModal('terms')}>
                Terms & Conditions of Service
              </button>
            </li>
            <li>
              <button className="footer-modal-link" onClick={() => onOpenModal('privacy')}>
                Privacy & Data Protection Policy
              </button>
            </li>
            <li>
              <button className="footer-modal-link" onClick={() => onOpenModal('shipping')}>
                Courier Shipping Policy
              </button>
            </li>
            <li>
              <button className="footer-modal-link" onClick={() => onOpenModal('refund')}>
                Refund, Age & Liability Policy
              </button>
            </li>
          </ul>
        </div>

        {/* Native physical contact details */}
        <div>
          <h4 className="footer-heading">Business Headquarters</h4>
          <div className="footer-contact">
            <div className="contact-item">
              <MapPin className="contact-icon" />
              <span>
                408 blue BELL LN<br />
                WASHAKIE, WY 82401<br />
                Worland City, USA
              </span>
            </div>
            <div className="contact-item">
              <Phone className="contact-icon" />
              <span>+1 3074008241 (USA)</span>
            </div>
            <div className="contact-item">
              <Mail className="contact-icon" />
              <span>goldstags@yahoo.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-footer copyright / compliance disclosures */}
      <div className="container footer-bottom">
        <span className="footer-copyright">
          &copy; {currentYear} Goldstags Cutlery. All rights reserved.
        </span>
        <span className="footer-legal-notice">
          <strong>Compliance Disclosure:</strong> All blades sold on this SPA are designated strictly as culinary equipment and outdoor wilderness utility tools. We enforce a zero-tolerance policy against marketing items for tactical combat, defense, or weapon applications. Purchase requires legal adulthood verification (18+).
        </span>
      </div>
    </footer>
  );
}
