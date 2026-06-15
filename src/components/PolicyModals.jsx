import React from 'react';
import { X, Shield, Truck, RefreshCw, FileText } from 'lucide-react';

export default function PolicyModals({ isOpen, activeModal, onClose }) {
  if (!isOpen) return null;

  // Set titles and icons based on selection
  const modalConfig = {
    terms: {
      title: "Terms & Conditions of Service",
      icon: <FileText size={20} className="logo-icon" />
    },
    privacy: {
      title: "Privacy & Data Security Policy",
      icon: <Shield size={20} className="logo-icon" />
    },
    shipping: {
      title: "Secure Courier Shipping Policy",
      icon: <Truck size={20} className="logo-icon" />
    },
    refund: {
      title: "Refund, Age & Liability Policy",
      icon: <RefreshCw size={20} className="logo-icon" />
    }
  };

  const currentConfig = modalConfig[activeModal] || { title: "Policy Document", icon: null };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="modal-content-wrap" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h3 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {currentConfig.icon}
            {currentConfig.title}
          </h3>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {/* Dynamic Compliance Body content */}
        <div className="modal-body">
          {activeModal === 'terms' && (
            <>
              <div className="modal-compliance-badge">Standard Commercial Compliance</div>
              <h4>1. Agreement of Sale</h4>
              <p>
                By placing an order on our e-commerce Single-Page Application, you represent that you are at least 18 years of age and that all products ordered will be used in a lawful and utility-focused manner. All sales are subject to verification of identity and payment.
              </p>
              <h4>2. Permitted Use & Utility Limitation</h4>
              <p>
                All products offered by Goldstags Cutlery are designed and intended exclusively as professional culinary tools and outdoor survival/bushcraft utility items. We strictly prohibit the modification or advertisement of our products for tactical, offensive, or combat applications.
              </p>
              <h4>3. Online Transaction Security</h4>
              <p>
                Payments conducted manually through JazzCash or EasyPaisa require a matching 11-digit Transaction ID (TID) and screenshot proof of payment. Goldstags reserve the right to cross-verify all manual transactions with bank ledgers prior to order fulfillment.
              </p>
              <h4>4. Jurisdiction & Governing Law</h4>
              <p>
                These terms shall be governed by and construed in accordance with the commercial trade laws, without regard to conflict of law principles. Any dispute arising from cutlery acquisitions shall be settled in localized court chambers.
              </p>
            </>
          )}

          {activeModal === 'privacy' && (
            <>
              <div className="modal-compliance-badge">SSL SECURED & GDPR ALIGNED</div>
              <h4>1. Information Collection</h4>
              <p>
                We collect personal shipping details (Full Name, 11-digit Phone Number, Physical Address) solely to execute e-commerce fulfillment. Transaction details and screenshots uploaded for JazzCash/EasyPaisa manual processing are handled in temporary encrypted caches and are never distributed.
              </p>
              <h4>2. Cookies & Analytics</h4>
              <p>
                As a Single-Page Application (SPA), we leverage local component state and secure local storage to retain your cart structure. We do not place invasive behavioral tracking cookies or third-party marketing trackers on your browser.
              </p>
              <h4>3. Data Retention & Safeguards</h4>
              <p>
                Order data is transmitted directly into our secure verification log. Once manual verification of the TID and invoice is finalized, screenshot uploads are permanently wiped from standard application servers within 30 days to maximize customer data safety.
              </p>
              <h4>4. Data Subjects Rights</h4>
              <p>
                You hold the absolute right to request the deletion or correction of your shipping records at any stage by directly contacting our physical service desk natively displayed in the footer.
              </p>
            </>
          )}

          {activeModal === 'shipping' && (
            <>
              <div className="modal-compliance-badge">Adult Signature Required</div>
              <h4>1. Logistics Channels</h4>
              <p>
                All items are dispatched using premium secure courier partners. Due to the high-value craftsmanship of Damascus blades, we provide complimentary insured shipping across all national sectors.
              </p>
              <h4>2. Age Validation & Delivery Protocols</h4>
              <p>
                <strong>CRITICAL REQUIREMENT:</strong> The courier service will perform an on-site age validation at the moment of physical handoff. The recipient must demonstrate proof of legal age (18+). Parcels will not be left unattended at doorsteps.
              </p>
              <h4>3. Delivery Timelines</h4>
              <p>
                Orders paid via Cash on Delivery (COD) or manual mobile transactions (JazzCash/EasyPaisa) are processed within 24 hours of successful verification. Delivery transit spans 3 to 5 business days. A tracking reference will be dispatched to your registered phone number.
              </p>
              <h4>4. Parcel Damage & Returns</h4>
              <p>
                If the secure visual seal of a shipping container appears compromised or damaged upon delivery, please reject the package from the courier agent immediately and contact our service desk for instant dispatch of a replacement unit.
              </p>
            </>
          )}

          {activeModal === 'refund' && (
            <>
              <div className="modal-compliance-badge">HIGH-RISK CATEGORY COMPLIANT</div>
              <h4>1. Absolute Liability Waiver</h4>
              <p>
                <strong>IMPORTANT LEGAL NOTICE:</strong> By finalizing a transaction on this platform, the customer accepts full, unilateral, and undivided liability for the possession, ownership, and utilization of the cutlery. Goldstags Cutlery, its developers, and stakeholders shall not be held liable for any physical injury, property damage, or legal infractions arising from the ownership or use of our products.
              </p>
              <h4>2. Strict Age Restraints</h4>
              <p>
                Cutlery sales are strictly limited to adults of 18 years of age or older. By completing this checkout via JazzCash, EasyPaisa, or Cash on Delivery, you verify under legal oath that you satisfy this age constraint.
              </p>
              <h4>3. Refund & Replacement Window</h4>
              <p>
                We stand behind our craftsmanship. We provide a <strong>14-Day Full Satisfaction Guarantee</strong>. If your blade exhibits any manufacturing defects in its hand-forged steel structure or balance, return the item within 14 days for a replacement or full refund.
              </p>
              <h4>4. Return Logistics Conditions</h4>
              <p>
                To qualify for a refund, returned items must be sent back in their original protective luxury packaging. Items that show evidence of field abuse, sharpening modification, or combat misuse are strictly disqualified from refund policies.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
