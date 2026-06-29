import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { products } from '../data/productsData';

const NAV_TABS = [
  'Overview',
  'My Profile',
  'My Orders',
  'My Wishlist',
  'My Appointments',
  'My Care Services',
  'My Certificates',
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1));
const YEARS = Array.from({ length: 100 }, (_, i) => String(new Date().getFullYear() - i));

// Mock Purchase History for premium realism
const MOCK_PURCHASE_HISTORY = [
  {
    id: 'GS-PH-982734',
    date: 'Nov 14, 2025',
    location: 'Gold Stags Maison Champs-Élysées, Paris',
    items: [
      {
        id: 'p1',
        title: 'Gold Stags Heritage Keepall 45 Leather',
        price: 2850,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=300'
      }
    ],
    total: 2850,
    status: 'Delivered',
    paymentMethod: 'Visa ending in 8824',
    receiptId: 'GS-RCP-928471'
  },
  {
    id: 'GS-PH-104928',
    date: 'May 22, 2025',
    location: 'Gold Stags London Bond Street',
    items: [
      {
        id: 'p2',
        title: 'Gold Stags Monogram Pebbled Leather Belt',
        price: 650,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1624222247344-550fb8ecfbd4?auto=format&fit=crop&q=80&w=300'
      }
    ],
    total: 650,
    status: 'Delivered',
    paymentMethod: 'Mastercard ending in 0492',
    receiptId: 'GS-RCP-104928'
  }
];

const inputStyle = {
  width: '100%',
  border: 'none',
  borderBottom: '1px solid #d5d5d5',
  padding: '10px 0',
  fontSize: '0.95rem',
  color: '#000000',
  backgroundColor: 'transparent',
  fontFamily: 'var(--font-sans)',
  outline: 'none',
  transition: 'border-color 0.2s',
};

const labelStyle = {
  fontSize: '11px',
  color: '#767676',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  display: 'block',
  marginTop: '1.25rem',
  fontFamily: 'var(--font-sans)',
  fontWeight: 500,
};

export default function ProfilePage({ onOpenAuth }) {
  const { currentUser, logoutUser, getUserOrders, updateUserProfile } = useCart();
  const [activeTab, setActiveTab] = useState('Overview');
  const tabScrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = tabScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };

  const scrollTabs = (dir) => {
    const el = tabScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 200, behavior: 'smooth' });
    setTimeout(updateScrollButtons, 320);
  };
  const [wishlistIds, setWishlistIds] = useState([]);
  const [ordersSubTab, setOrdersSubTab] = useState('online');

  // Profile Form States
  const [profileForm, setProfileForm] = useState({
    title: 'Mr',
    firstName: '',
    lastName: '',
    phone: '',
    country: 'United States',
    address: '',
    addressAdditional: '',
    zipCode: '',
    city: '',
    dobMonth: '',
    dobDay: '',
    dobYear: '',
    marketingEmail: true,
    marketingSms: false,
  });

  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  // Certificates States
  const [certificates, setCertificates] = useState(() => {
    try {
      if (currentUser) {
        const stored = localStorage.getItem(`goldstags_certificates_${currentUser.email}`);
        return stored ? JSON.parse(stored) : [];
      }
      return [];
    } catch {
      return [];
    }
  });

  const [isAddingCertificate, setIsAddingCertificate] = useState(false);
  const [certForm, setCertForm] = useState({ type: 'Authenticity', productName: '', certNumber: '' });
  const [certError, setCertError] = useState('');
  const [certSuccess, setCertSuccess] = useState('');

  // Sync profile details when currentUser is available
  useEffect(() => {
    if (currentUser) {
      setProfileForm({
        title: currentUser.title || 'Mr',
        firstName: currentUser.firstName || '',
        lastName: currentUser.lastName || '',
        phone: currentUser.phone || '',
        country: currentUser.country || 'United States',
        address: currentUser.address || '',
        addressAdditional: currentUser.addressAdditional || '',
        zipCode: currentUser.zipCode || '',
        city: currentUser.city || '',
        dobMonth: currentUser.dobMonth || '',
        dobDay: currentUser.dobDay || '',
        dobYear: currentUser.dobYear || '',
        marketingEmail: currentUser.marketingEmail !== false,
        marketingSms: currentUser.marketingSms === true,
      });

      // Load certificates specific to current user
      try {
        const stored = localStorage.getItem(`goldstags_certificates_${currentUser.email}`);
        setCertificates(stored ? JSON.parse(stored) : []);
      } catch {
        setCertificates([]);
      }
    }
  }, [currentUser]);

  // Sync certificates to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`goldstags_certificates_${currentUser.email}`, JSON.stringify(certificates));
    }
  }, [certificates, currentUser]);

  // Load wishlist from local storage
  const loadWishlistIds = () => {
    try {
      const stored = localStorage.getItem('goldstags_wishlist');
      setWishlistIds(stored ? JSON.parse(stored) : []);
    } catch {
      setWishlistIds([]);
    }
  };

  useEffect(() => {
    loadWishlistIds();
    const handleWishlistUpdate = () => {
      loadWishlistIds();
    };
    window.addEventListener('wishlist-updated', handleWishlistUpdate);
    return () => window.removeEventListener('wishlist-updated', handleWishlistUpdate);
  }, []);

  const handleProfileSave = (e) => {
    if (e) e.preventDefault();
    setErrorMessage('');
    setSaveSuccess(false);

    if (!profileForm.firstName.trim()) {
      setErrorMessage('First Name is required.');
      window.scrollTo({ top: 300, behavior: 'smooth' });
      return;
    }
    if (!profileForm.lastName.trim()) {
      setErrorMessage('Last Name is required.');
      window.scrollTo({ top: 300, behavior: 'smooth' });
      return;
    }

    try {
      updateUserProfile(profileForm);
      setSaveSuccess(true);
      window.scrollTo({ top: 300, behavior: 'smooth' });
      setTimeout(() => {
        setSaveSuccess(false);
      }, 4000);
    } catch (err) {
      setErrorMessage('Failed to save profile. Please try again.');
    }
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (passwordForm.currentPassword !== currentUser.password) {
      setPasswordError('Current password is incorrect.');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    updateUserProfile({ password: passwordForm.newPassword });
    setPasswordSuccess('Password changed successfully.');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => {
      setIsChangingPassword(false);
      setPasswordSuccess('');
    }, 2000);
  };

  const handleAddCertificate = (e) => {
    e.preventDefault();
    setCertError('');
    setCertSuccess('');

    if (!certForm.productName.trim()) {
      setCertError('Product description is required.');
      return;
    }
    if (!certForm.certNumber.trim()) {
      setCertError('Serial code or voucher number is required.');
      return;
    }

    const newCert = {
      id: `GS-CERT-${Math.floor(100000 + Math.random() * 900000)}`,
      type: certForm.type,
      productName: certForm.productName.trim(),
      certNumber: certForm.certNumber.trim().toUpperCase(),
      dateAdded: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    };

    setCertificates([newCert, ...certificates]);
    setCertSuccess('Certificate registered successfully.');
    setCertForm({ type: 'Authenticity', productName: '', certNumber: '' });
    setTimeout(() => {
      setIsAddingCertificate(false);
      setCertSuccess('');
    }, 2000);
  };

  const handleBookAppointment = () => {
    window.location.hash = '#/email-us';
  };

  const generatePDF = (title, headerInfo, tableHeaders, tableRows, totals) => {
    let stream = ``;
    
    // Draw Top Gold Line
    stream += `0.7 0.5 0.1 RG\n`; // Gold color stroke
    stream += `2 w\n`; // Line width 2
    stream += `50 730 m 562 730 l S\n`;
    
    // Title
    stream += `BT\n/F2 18 Tf\n0 0 0 rg\n50 745 Td\n(${title}) Tj\nET\n`;
    
    // Header Info (metadata like Order ID, Date, Client Email)
    stream += `BT\n/F1 9 Tf\n0.2 0.2 0.2 rg\n50 700 Td\n`;
    headerInfo.forEach(line => {
      stream += `(${line.replace(/[()]/g, '')}) Tj\n0 -15 Td\n`;
    });
    stream += `ET\n`;
    
    // Table Headers
    // Draw thin gray line above table
    stream += `0.8 0.8 0.8 RG\n`;
    stream += `1 w\n`;
    stream += `50 580 m 562 580 l S\n`;
    
    stream += `BT\n/F2 9 Tf\n0 0 0 rg\n`;
    // Print table headers with custom X positioning using absolute Td offsets
    // Column offsets: Item(50), Qty(320), Price(60), Total(60)
    stream += `50 565 Td\n(${tableHeaders[0]}) Tj\n`;
    stream += `270 0 Td\n(${tableHeaders[1]}) Tj\n`;
    stream += `50 0 Td\n(${tableHeaders[2]}) Tj\n`;
    stream += `60 0 Td\n(${tableHeaders[3]}) Tj\n`;
    stream += `ET\n`;
    
    // Draw thin line below table headers
    stream += `50 555 m 562 555 l S\n`;
    
    // Table Rows
    let currentY = 535;
    tableRows.forEach(row => {
      stream += `BT\n/F1 9 Tf\n`;
      const desc = row[0].substring(0, 42).replace(/[()]/g, '');
      stream += `50 ${currentY} Td\n(${desc}) Tj\n`;
      stream += `270 0 Td\n(${row[1]}) Tj\n`;
      stream += `50 0 Td\n(${row[2]}) Tj\n`;
      stream += `60 0 Td\n(${row[3]}) Tj\n`;
      stream += `ET\n`;
      currentY -= 20;
    });
    
    // Draw line below items
    stream += `50 ${currentY + 10} m 562 ${currentY + 10} l S\n`;
    
    // Totals section (aligned to right)
    currentY -= 5;
    totals.forEach(totalRow => {
      stream += `BT\n/F2 9 Tf\n370 ${currentY} Td\n(${totalRow[0]}) Tj\n`;
      stream += `100 0 Td\n(${totalRow[1]}) Tj\n`;
      stream += `ET\n`;
      currentY -= 15;
    });
    
    // Footer notes
    stream += `BT\n/F1 8 Tf\n0.4 0.4 0.4 rg\n50 80 Td\n(This is an officially authenticated document generated by Gold Stags Client Services.) Tj\n`;
    stream += `0 -12 Td\n(For support or verification queries, contact us at appointments@goldstags.com or +1 [307] 400-8241.) Tj\n`;
    stream += `ET\n`;
    
    const doc = `%PDF-1.4
1 0 obj
<<
  /Type /Catalog
  /Pages 2 0 R
>>
endobj
2 0 obj
<<
  /Type /Pages
  /Kids [ 3 0 R ]
  /Count 1
>>
endobj
3 0 obj
<<
  /Type /Page
  /Parent 2 0 R
  /Resources <<
    /Font <<
      /F1 <<
        /Type /Font
        /Subtype /Type1
        /BaseFont /Helvetica
      >>
      /F2 <<
        /Type /Font
        /Subtype /Type1
        /BaseFont /Helvetica-Bold
      >>
    >>
  >>
  /MediaBox [ 0 0 612 792 ]
  /Contents 4 0 R
>>
endobj
4 0 obj
<< /Length ${stream.length} >>
stream
${stream}
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000074 00000 n 
0000000149 00000 n 
0000000305 00000 n 
trailer
<<
  /Size 5
  /Root 1 0 R
>>
startxref
450
%%EOF`;
    return doc;
  };

  const downloadInvoicePDF = (order) => {
    const headerInfo = [
      `Invoice Ref: INV-${order.id}`,
      `Date Issued: ${order.date}`,
      `Client Account: ${currentUser.email}`,
      `Curation boutique: Gold Stags Valet Curation`,
      `Shipping: ${order.shipping?.fullName || currentUser.email}, ${order.shipping?.address || 'Gold Stags Boutique'}`
    ];
    const tableHeaders = ["Item Description", "Qty", "Unit Price", "Total"];
    const tableRows = order.items.map(item => [
      item.title,
      `${item.quantity}`,
      `$${item.price}`,
      `$${item.price * item.quantity}`
    ]);
    const totals = [
      ["Subtotal:", `$${order.total}`],
      ["Grand Total:", `$${order.total} USD`]
    ];
    
    const pdfContent = generatePDF('GOLD STAGS OFFICIAL INVOICE', headerInfo, tableHeaders, tableRows, totals);
    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `GoldStags_Invoice_${order.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadPurchaseReceiptPDF = (purchase) => {
    const headerInfo = [
      `Receipt Ref: REC-${purchase.id}`,
      `Date Issued: ${purchase.date}`,
      `Store: ${purchase.location}`,
      `Payment: ${purchase.paymentMethod}`,
      `Client Account: ${currentUser.email}`
    ];
    const tableHeaders = ["Item Description", "Qty", "Price", "Total"];
    const tableRows = purchase.items.map(item => [
      item.title,
      `${item.quantity || 1}`,
      `$${item.price}`,
      `$${item.price * (item.quantity || 1)}`
    ]);
    const totals = [
      ["Total Paid:", `$${purchase.total} USD`]
    ];

    const pdfContent = generatePDF('GOLD STAGS PURCHASE RECEIPT', headerInfo, tableHeaders, tableRows, totals);
    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `GoldStags_Receipt_${purchase.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadCertificatePDF = (cert) => {
    const headerInfo = [
      `Registry Ref: ${cert.id}`,
      `Date Registered: ${cert.dateAdded}`,
      `Client Account: ${currentUser.email}`,
      `Registry Status: Officially Certified & Sealed`
    ];
    const tableHeaders = ["Registered Asset", "Type", "Status", "Registry Serial"];
    const tableRows = [
      [cert.productName, cert.type === 'Gift Card' ? 'Gift Voucher' : 'Product Certification', 'Active & Authentic', cert.certNumber]
    ];
    const totals = [
      ["Registry Status:", "VALID"]
    ];

    const pdfContent = generatePDF('GOLD STAGS OFFICIAL CERTIFICATE', headerInfo, tableHeaders, tableRows, totals);
    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `GoldStags_Certificate_${cert.certNumber}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleLogout = () => {
    logoutUser();
    window.location.hash = '#/';
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ─── Logged-Out Gate ───────────────────────────────────────────
  if (!currentUser) {
    return (
      <main style={{ paddingTop: '120px', paddingBottom: '80px', backgroundColor: '#f6f5f3', minHeight: '100vh' }}>
        <div style={{ maxWidth: '500px', margin: '0 auto', padding: '4rem 2rem', textAlign: 'center', backgroundColor: '#ffffff', border: '1px solid #e5e5e5' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            backgroundColor: '#000000', color: '#ffffff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.5rem', fontSize: '1.25rem', fontFamily: 'var(--font-serif)', letterSpacing: '0.05em'
          }}>
            GS
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 400, marginBottom: '1rem', color: '#000000' }}>
            Sign In to your MyGS Account
          </h2>
          <p style={{ color: '#666666', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '2rem', fontFamily: 'var(--font-sans)' }}>
            Access your orders, wishlist, and personalized Gold Stag client services.
          </p>
          <button
            onClick={onOpenAuth}
            style={{
              width: '100%', maxWidth: '320px',
              padding: '14px', backgroundColor: '#000000',
              color: '#ffffff', border: 'none', borderRadius: '24px',
              fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em'
            }}
          >
            Access Sign-In Portal
          </button>
        </div>
      </main>
    );
  }

  const orders = getUserOrders();

  // Build user initials for avatar (First character and Last character of username or first/last names)
  let initials = '';
  if (currentUser.firstName && currentUser.lastName) {
    initials = (currentUser.firstName[0] + currentUser.lastName[currentUser.lastName.length - 1]).toUpperCase();
  } else {
    const username = currentUser.email.split('@')[0];
    if (username.length > 0) {
      initials = (username[0] + username[username.length - 1]).toUpperCase();
    } else {
      initials = 'GS';
    }
  }

  // Helper to find actual product image
  const getProductImage = (item) => {
    const matching = products.find(p => p.id === item.id);
    if (matching) {
      return matching.colors && matching.colors[0] 
        ? matching.images[matching.colors[0]][0] 
        : matching.image;
    }
    return item.image || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=300';
  };

  // ─── Render active tab content ─────────────────────────────────
  const renderContent = () => {
    switch (activeTab) {
      case 'My Profile':
        return (
          <div style={{ padding: '2rem 0' }}>
            {saveSuccess && (
              <div style={{
                backgroundColor: '#107c41', color: '#ffffff', padding: '1rem 2rem',
                borderRadius: '4px', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', fontFamily: 'var(--font-sans)', fontSize: '0.9rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)', animation: 'fadeIn 0.3s'
              }}>
                <span>✓ Profile saved successfully.</span>
                <button 
                  onClick={() => setSaveSuccess(false)}
                  style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', fontSize: '1.1rem' }}
                >
                  ✕
                </button>
              </div>
            )}

            {errorMessage && (
              <div style={{
                backgroundColor: '#a80000', color: '#ffffff', padding: '1rem 2rem',
                borderRadius: '4px', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', fontFamily: 'var(--font-sans)', fontSize: '0.9rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)', animation: 'fadeIn 0.3s'
              }}>
                <span>⚠ {errorMessage}</span>
                <button 
                  onClick={() => setErrorMessage('')}
                  style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', fontSize: '1.1rem' }}
                >
                  ✕
                </button>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3rem' }}>
              
              {/* Left Column: Edit Form */}
              <div>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 300, marginBottom: '2rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                  Personal Information
                </h2>

                <form onSubmit={handleProfileSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  
                  {/* Title Selection */}
                  <div>
                    <label style={labelStyle}>Title *</label>
                    <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.95rem' }}>
                        <input 
                          type="radio" 
                          name="title" 
                          value="Mr" 
                          checked={profileForm.title === 'Mr'} 
                          onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                          style={{ accentColor: '#000000' }}
                        />
                        Mr
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.95rem' }}>
                        <input 
                          type="radio" 
                          name="title" 
                          value="Ms" 
                          checked={profileForm.title === 'Ms'} 
                          onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                          style={{ accentColor: '#000000' }}
                        />
                        Ms
                      </label>
                    </div>
                  </div>

                  {/* Name fields */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label style={labelStyle}>First Name *</label>
                      <input 
                        type="text" 
                        style={inputStyle} 
                        value={profileForm.firstName} 
                        onChange={(e) => setProfileForm({ ...profileForm, firstName: e.target.value })}
                        placeholder="First Name"
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Last Name *</label>
                      <input 
                        type="text" 
                        style={inputStyle} 
                        value={profileForm.lastName} 
                        onChange={(e) => setProfileForm({ ...profileForm, lastName: e.target.value })}
                        placeholder="Last Name"
                      />
                    </div>
                  </div>

                  {/* Phone and Country */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label style={labelStyle}>Phone Number</label>
                      <input 
                        type="tel" 
                        style={inputStyle} 
                        value={profileForm.phone} 
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Country/Region *</label>
                      <select 
                        style={inputStyle}
                        value={profileForm.country}
                        onChange={(e) => setProfileForm({ ...profileForm, country: e.target.value })}
                      >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="France">France</option>
                        <option value="Germany">Germany</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Saudi Arabia">Saudi Arabia</option>
                      </select>
                    </div>
                  </div>

                  {/* Address Section */}
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 300, marginTop: '2.5rem', marginBottom: '1rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                      Address Details
                    </h3>
                    
                    <label style={labelStyle}>Address *</label>
                    <input 
                      type="text" 
                      style={inputStyle} 
                      value={profileForm.address} 
                      onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                      placeholder="Street name and number"
                    />

                    <label style={labelStyle}>Additional Info</label>
                    <input 
                      type="text" 
                      style={inputStyle} 
                      value={profileForm.addressAdditional} 
                      onChange={(e) => setProfileForm({ ...profileForm, addressAdditional: e.target.value })}
                      placeholder="Apartment, suite, unit, building, floor, etc."
                    />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>
                      <div>
                        <label style={labelStyle}>Zip Code *</label>
                        <input 
                          type="text" 
                          style={inputStyle} 
                          value={profileForm.zipCode} 
                          onChange={(e) => setProfileForm({ ...profileForm, zipCode: e.target.value })}
                          placeholder="10001"
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>City *</label>
                        <input 
                          type="text" 
                          style={inputStyle} 
                          value={profileForm.city} 
                          onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                          placeholder="New York"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 300, marginTop: '2.5rem', marginBottom: '0.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                      Date of Birth
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: '1rem' }}>
                      <div>
                        <label style={labelStyle}>Month</label>
                        <select 
                          style={inputStyle}
                          value={profileForm.dobMonth}
                          onChange={(e) => setProfileForm({ ...profileForm, dobMonth: e.target.value })}
                        >
                          <option value="">Month</option>
                          {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Day</label>
                        <select 
                          style={inputStyle}
                          value={profileForm.dobDay}
                          onChange={(e) => setProfileForm({ ...profileForm, dobDay: e.target.value })}
                        >
                          <option value="">Day</option>
                          {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Year</label>
                        <select 
                          style={inputStyle}
                          value={profileForm.dobYear}
                          onChange={(e) => setProfileForm({ ...profileForm, dobYear: e.target.value })}
                        >
                          <option value="">Year</option>
                          {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    onClick={handleProfileSave}
                    style={{
                      alignSelf: 'flex-start', marginTop: '2.5rem',
                      padding: '14px 48px', backgroundColor: '#000000',
                      color: '#ffffff', border: 'none', borderRadius: '24px',
                      fontSize: '0.9rem', fontWeight: 500, cursor: 'pointer',
                      fontFamily: 'var(--font-sans)', letterSpacing: '0.05em'
                    }}
                  >
                    Save Changes
                  </button>

                </form>
              </div>

              {/* Right Column: marketing & Login Info */}
              <div>
                
                {/* Marketing Preferences */}
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '2rem', marginBottom: '2rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 300, marginBottom: '1.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                    Preferences
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#666666', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                    Subscribe to receive tailored updates and communications regarding products, news, and exclusive client events.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                      <input 
                        type="checkbox"
                        checked={profileForm.marketingEmail}
                        onChange={(e) => setProfileForm({ ...profileForm, marketingEmail: e.target.checked })}
                        style={{ width: '18px', height: '18px', accentColor: '#000000' }}
                      />
                      Subscribe via Email
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                      <input 
                        type="checkbox"
                        checked={profileForm.marketingSms}
                        onChange={(e) => setProfileForm({ ...profileForm, marketingSms: e.target.checked })}
                        style={{ width: '18px', height: '18px', accentColor: '#000000' }}
                      />
                      Subscribe via SMS/Mobile
                    </label>
                  </div>
                </div>

                {/* Login Information */}
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 300, marginBottom: '1.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                    Login Credentials
                  </h3>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={labelStyle}>Email Address</span>
                    <div style={{ padding: '10px 0', borderBottom: '1px solid #e5e5e5', color: '#767676', fontSize: '0.95rem' }}>
                      {currentUser.email}
                    </div>
                  </div>

                  {!isChangingPassword ? (
                    <button
                      onClick={() => setIsChangingPassword(true)}
                      style={{
                        width: '100%', padding: '12px', backgroundColor: 'transparent',
                        color: '#000000', border: '1px solid #000000', borderRadius: '24px',
                        fontSize: '0.85rem', fontWeight: 500, cursor: 'pointer',
                        fontFamily: 'var(--font-sans)', transition: 'background-color 0.2s'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f6f5f3'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      Change Password
                    </button>
                  ) : (
                    <form onSubmit={handlePasswordChange} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', animation: 'fadeIn 0.2s' }}>
                      {passwordError && <div style={{ color: '#cc0000', fontSize: '0.8rem' }}>{passwordError}</div>}
                      {passwordSuccess && <div style={{ color: 'green', fontSize: '0.8rem' }}>{passwordSuccess}</div>}
                      
                      <div>
                        <input 
                          type="password"
                          required
                          placeholder="Current Password"
                          style={inputStyle}
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                        />
                      </div>
                      <div>
                        <input 
                          type="password"
                          required
                          placeholder="New Password (min 6 chars)"
                          style={inputStyle}
                          value={passwordForm.newPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                        />
                      </div>
                      <div>
                        <input 
                          type="password"
                          required
                          placeholder="Confirm New Password"
                          style={inputStyle}
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                        />
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          type="submit"
                          style={{
                            flex: 1, padding: '10px', backgroundColor: '#000000',
                            color: '#ffffff', border: 'none', borderRadius: '20px',
                            fontSize: '0.8rem', cursor: 'pointer'
                          }}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsChangingPassword(false);
                            setPasswordError('');
                          }}
                          style={{
                            flex: 1, padding: '10px', backgroundColor: 'transparent',
                            color: '#000000', border: '1px solid #767676', borderRadius: '20px',
                            fontSize: '0.8rem', cursor: 'pointer'
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>

              </div>

            </div>
          </div>
        );

      case 'My Orders':
        return (
          <div style={{ padding: '2rem 0' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 300, marginBottom: '1.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
              My Orders & Purchase History
            </h2>

            {/* Sub-navigation Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #e5e5e5', marginBottom: '2rem', gap: '2rem' }}>
              <button
                onClick={() => setOrdersSubTab('online')}
                style={{
                  background: 'none', border: 'none', padding: '12px 0', fontSize: '0.95rem',
                  fontFamily: 'var(--font-sans)', cursor: 'pointer', color: ordersSubTab === 'online' ? '#000000' : '#767676',
                  fontWeight: ordersSubTab === 'online' ? 500 : 400, borderBottom: ordersSubTab === 'online' ? '2px solid #000000' : '2px solid transparent'
                }}
              >
                Online Orders ({orders.length})
              </button>
              <button
                onClick={() => setOrdersSubTab('history')}
                style={{
                  background: 'none', border: 'none', padding: '12px 0', fontSize: '0.95rem',
                  fontFamily: 'var(--font-sans)', cursor: 'pointer', color: ordersSubTab === 'history' ? '#000000' : '#767676',
                  fontWeight: ordersSubTab === 'history' ? 500 : 400, borderBottom: ordersSubTab === 'history' ? '2px solid #000000' : '2px solid transparent'
                }}
              >
                Purchase History ({MOCK_PURCHASE_HISTORY.length})
              </button>
            </div>

            {/* Sub-tab 1: Online Orders */}
            {ordersSubTab === 'online' && (
              <div>
                {orders.length === 0 ? (
                  <div style={{ padding: '3rem 0', textAlign: 'center' }}>
                    <p style={{ color: '#767676', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                      You have no current active orders.
                    </p>
                    <button
                      onClick={() => window.location.hash = '#/'}
                      style={{ padding: '14px 36px', backgroundColor: '#000000', color: '#ffffff', border: 'none', borderRadius: '24px', fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {orders.map(order => {
                      let progressPercent = '15%';
                      let activeStep = 1;
                      if (order.status === 'Curation') { progressPercent = '15%'; activeStep = 1; }
                      else if (order.status === 'Shipped') { progressPercent = '60%'; activeStep = 2; }
                      else if (order.status === 'Delivered') { progressPercent = '100%'; activeStep = 3; }

                      return (
                        <div key={order.id} style={{ border: '1px solid #e5e5e5', backgroundColor: '#ffffff', padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                          
                          {/* Order Header */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid #f2f2f2', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
                            <div>
                              <div style={{ fontSize: '0.8rem', color: '#767676', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Order ID</div>
                              <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#000' }}>{order.id}</div>
                            </div>
                            <div>
                              <div style={{ fontSize: '0.8rem', color: '#767676', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Date Placed</div>
                              <div style={{ fontSize: '0.95rem', color: '#333' }}>{order.date}</div>
                            </div>
                            <div>
                              <div style={{ fontSize: '0.8rem', color: '#767676', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</div>
                              <span style={{
                                fontSize: '0.75rem', border: '1px solid #000', padding: '0.3rem 0.8rem',
                                textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', display: 'inline-block'
                              }}>
                                {order.status}
                              </span>
                            </div>
                          </div>

                          {/* Step Progress Tracker */}
                          <div style={{ margin: '2rem 0', fontFamily: 'var(--font-sans)' }}>
                            <div style={{ position: 'relative', height: '4px', backgroundColor: '#e5e5e5', borderRadius: '2px', margin: '0 2rem' }}>
                              <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: progressPercent, backgroundColor: '#000000', transition: 'width 0.4s ease' }} />
                              
                              {/* Step 1 */}
                              <div style={{
                                position: 'absolute', left: '0%', top: '50%', transform: 'translate(-50%, -50%)',
                                width: '16px', height: '16px', borderRadius: '50%', backgroundColor: activeStep >= 1 ? '#000000' : '#ffffff', border: '2px solid #000000'
                              }} />
                              
                              {/* Step 2 */}
                              <div style={{
                                position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
                                width: '16px', height: '16px', borderRadius: '50%', backgroundColor: activeStep >= 2 ? '#000000' : '#ffffff', border: '2px solid #000000'
                              }} />
                              
                              {/* Step 3 */}
                              <div style={{
                                position: 'absolute', left: '100%', top: '50%', transform: 'translate(-50%, -50%)',
                                width: '16px', height: '16px', borderRadius: '50%', backgroundColor: activeStep >= 3 ? '#000000' : '#ffffff', border: '2px solid #000000'
                              }} />
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#767676', marginTop: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              <span style={{ fontWeight: activeStep >= 1 ? 600 : 400, color: activeStep >= 1 ? '#000000' : '#767676' }}>Order Placed</span>
                              <span style={{ fontWeight: activeStep >= 2 ? 600 : 400, color: activeStep >= 2 ? '#000000' : '#767676', textAlign: 'center' }}>In Transit</span>
                              <span style={{ fontWeight: activeStep >= 3 ? 600 : 400, color: activeStep >= 3 ? '#000000' : '#767676', textAlign: 'right' }}>Delivered</span>
                            </div>
                          </div>

                          {/* Order Items with thumbnails */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', margin: '2rem 0' }}>
                            {order.items.map(item => (
                              <div key={item.id} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{
                                  width: '80px', height: '80px', backgroundColor: '#f6f6f6',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  padding: '0.5rem', border: '1px solid #f0f0f0'
                                }}>
                                  <img loading="lazy" decoding="async" 
                                    src={getProductImage(item)} 
                                    alt={item.title} 
                                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                  />
                                </div>
                                <div style={{ flexGrow: 1 }}>
                                  <h4 style={{ fontSize: '0.95rem', fontWeight: 500, margin: '0 0 0.25rem 0', color: '#000000' }}>{item.title}</h4>
                                  <span style={{ fontSize: '0.85rem', color: '#666666' }}>Quantity: {item.quantity}</span>
                                </div>
                                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#000000' }}>
                                  ${item.price * item.quantity} USD
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Footer Details: Shipping and Receipt */}
                          <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                            borderTop: '1px solid #f2f2f2', paddingTop: '1.25rem', flexWrap: 'wrap', gap: '1rem'
                          }}>
                            <div>
                              <div style={{ fontSize: '0.8rem', color: '#767676', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Shipping Destination</div>
                              <div style={{ fontSize: '0.85rem', color: '#333', lineHeight: 1.4 }}>
                                {order.shipping?.fullName || currentUser.email}<br />
                                {order.shipping?.address || 'Gold Stags Valet Curation'}<br />
                                {order.shipping?.city}, {order.shipping?.zipCode}
                              </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '0.9rem', color: '#767676', marginRight: '0.5rem' }}>Total Amount:</span>
                              <span style={{ fontSize: '1.25rem', fontWeight: 600, color: '#000000' }}>${order.total} USD</span>
                              
                              <div style={{ marginTop: '1rem' }}>
                                <button
                                  onClick={() => downloadInvoicePDF(order)}
                                  style={{
                                    padding: '8px 20px', border: '1px solid #000000', borderRadius: '16px',
                                    backgroundColor: 'transparent', color: '#000000', fontSize: '0.8rem',
                                    fontWeight: 500, cursor: 'pointer', fontFamily: 'var(--font-sans)', transition: 'background-color 0.2s'
                                  }}
                                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f6f5f3'}
                                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                  Download PDF Invoice
                                </button>
                              </div>
                            </div>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Sub-tab 2: Purchase History */}
            {ordersSubTab === 'history' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {MOCK_PURCHASE_HISTORY.map(purchase => (
                  <div key={purchase.id} style={{ border: '1px solid #e5e5e5', backgroundColor: '#ffffff', padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                    
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid #f2f2f2', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
                      <div>
                        <div style={{ fontSize: '0.8rem', color: '#767676', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Receipt ID</div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#000' }}>{purchase.id}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.8rem', color: '#767676', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location/Store</div>
                        <div style={{ fontSize: '0.95rem', color: '#333' }}>{purchase.location}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.8rem', color: '#767676', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Transaction Date</div>
                        <div style={{ fontSize: '0.95rem', color: '#333' }}>{purchase.date}</div>
                      </div>
                    </div>

                    {/* Products */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', margin: '1.5rem 0' }}>
                      {purchase.items.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                          <div style={{
                            width: '80px', height: '80px', backgroundColor: '#f6f6f6',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            padding: '0.5rem', border: '1px solid #f0f0f0'
                          }}>
                            <img loading="lazy" decoding="async" 
                              src={item.image} 
                              alt={item.title} 
                              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                            />
                          </div>
                          <div style={{ flexGrow: 1 }}>
                            <h4 style={{ fontSize: '0.95rem', fontWeight: 500, margin: '0 0 0.25rem 0', color: '#000000' }}>{item.title}</h4>
                            <span style={{ fontSize: '0.85rem', color: '#666666' }}>In-Store Signature Collection</span>
                          </div>
                          <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#000000' }}>
                            ${item.price} USD
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Footer details */}
                    <div style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                      borderTop: '1px solid #f2f2f2', paddingTop: '1.25rem', flexWrap: 'wrap', gap: '1rem'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.8rem', color: '#767676', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Payment Method</div>
                        <div style={{ fontSize: '0.85rem', color: '#333' }}>{purchase.paymentMethod}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '0.9rem', color: '#767676', marginRight: '0.5rem' }}>Amount Paid:</span>
                        <span style={{ fontSize: '1.25rem', fontWeight: 600, color: '#000000' }}>${purchase.total} USD</span>
                        
                        <div style={{ marginTop: '1rem' }}>
                          <button
                            onClick={() => downloadPurchaseReceiptPDF(purchase)}
                            style={{
                              padding: '8px 20px', border: '1px solid #000000', borderRadius: '16px',
                              backgroundColor: 'transparent', color: '#000000', fontSize: '0.8rem',
                              fontWeight: 500, cursor: 'pointer', fontFamily: 'var(--font-sans)', transition: 'background-color 0.2s'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f6f5f3'}
                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          >
                            Download Receipt Copy
                          </button>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'My Wishlist': {
        const wishlistedProducts = products.filter(p => wishlistIds.includes(p.id));
        return (
          <div style={{ padding: '3rem 0' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 400, marginBottom: '2rem', borderBottom: '1px solid #e5e5e5', paddingBottom: '1rem', fontFamily: 'var(--font-sans)' }}>
              My Wishlist
            </h2>
            {wishlistedProducts.length === 0 ? (
              <p style={{ color: '#767676', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Your wishlist is empty.</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                {wishlistedProducts.map(product => {
                  const primaryImg = (() => {
                    try {
                      if (
                        product.colors?.length > 0 &&
                        product.images &&
                        !Array.isArray(product.images) &&
                        product.images[product.colors[0]]?.[0]
                      ) {
                        return product.images[product.colors[0]][0];
                      }
                      if (Array.isArray(product.images) && product.images[0]) {
                        return product.images[0];
                      }
                      return product.image;
                    } catch {
                      return product.image;
                    }
                  })();
                  return (
                    <div key={product.id} style={{ border: '1px solid #e5e5e5', padding: '1.5rem', backgroundColor: '#ffffff', position: 'relative' }}>
                      <button
                        onClick={() => {
                          const stored = localStorage.getItem('goldstags_wishlist');
                          const list = stored ? JSON.parse(stored) : [];
                          const updated = list.filter(id => id !== product.id);
                          localStorage.setItem('goldstags_wishlist', JSON.stringify(updated));
                          window.dispatchEvent(new Event('wishlist-updated'));
                        }}
                        style={{
                          position: 'absolute', top: '1rem', right: '1rem', width: '32px', height: '32px',
                          borderRadius: '50%', backgroundColor: '#ffffff', border: '1px solid #e5e5e5',
                          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}
                      >
                        ✕
                      </button>
                      <a href={`#/product/${product.id}`} style={{ display: 'block', textAlign: 'center', backgroundColor: '#f6f6f6', padding: '1rem', marginBottom: '1rem' }}>
                        <img loading="lazy" decoding="async" src={primaryImg} alt={product.title} style={{ maxHeight: '150px', objectFit: 'contain' }} />
                      </a>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 500, margin: '0 0 0.5rem 0', color: '#000000' }}>{product.title}</h4>
                      <p style={{ fontSize: '0.9rem', color: '#767676', marginBottom: '1rem' }}>${product.price} USD</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      }

      case 'My Appointments':
        return (
          <div style={{ padding: '3rem 0' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 300, marginBottom: '2rem', borderBottom: '1px solid #e5e5e5', paddingBottom: '1rem', fontFamily: 'var(--font-sans)' }}>
              My Appointments
            </h2>
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '3rem 2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📅</div>
              <p style={{ color: '#767676', fontSize: '0.95rem', marginBottom: '2rem', fontFamily: 'var(--font-sans)' }}>
                You have no upcoming boutique appointments or virtual consultations.
              </p>
              <button
                onClick={handleBookAppointment}
                style={{
                  padding: '14px 40px', backgroundColor: '#000000', color: '#ffffff',
                  border: 'none', borderRadius: '24px', fontSize: '0.85rem', fontWeight: 500,
                  cursor: 'pointer', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em'
                }}
              >
                Book a store or virtual appointment
              </button>
            </div>
          </div>
        );

      case 'My Care Services':
        return (
          <div style={{ padding: '3rem 0' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 400, marginBottom: '2rem', borderBottom: '1px solid #e5e5e5', paddingBottom: '1rem', fontFamily: 'var(--font-sans)' }}>
              My Care Services
            </h2>
            <p style={{ color: '#767676', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              There are no registered products in your Repairs.
            </p>
            <button
              onClick={() => window.location.hash = '#/contact'}
              style={{ padding: '14px 32px', backgroundColor: '#000000', color: '#ffffff', border: 'none', borderRadius: '24px', fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
            >
              Contact Client Services
            </button>
          </div>
        );

      case 'My Certificates':
        return (
          <div style={{ padding: '2rem 0' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 300, marginBottom: '1.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
              My Certificates
            </h2>

            {/* Error & Success Messages */}
            {certError && (
              <div style={{ backgroundColor: '#a80000', color: '#ffffff', padding: '1rem 2rem', borderRadius: '4px', marginBottom: '1.5rem', fontFamily: 'var(--font-sans)', fontSize: '0.85rem' }}>
                ⚠ {certError}
              </div>
            )}
            {certSuccess && (
              <div style={{ backgroundColor: '#107c41', color: '#ffffff', padding: '1rem 2rem', borderRadius: '4px', marginBottom: '1.5rem', fontFamily: 'var(--font-sans)', fontSize: '0.85rem' }}>
                ✓ {certSuccess}
              </div>
            )}

            {/* Add New Certificate Form */}
            {isAddingCertificate ? (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '2.5rem', marginBottom: '2rem', maxWidth: '600px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 400, marginBottom: '1.5rem', fontFamily: 'var(--font-sans)' }}>
                  Register Certificate of Authenticity or Gift Voucher
                </h3>
                
                <form onSubmit={handleAddCertificate} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label style={labelStyle}>Certificate Type</label>
                    <select 
                      style={inputStyle}
                      value={certForm.type}
                      onChange={(e) => setCertForm({ ...certForm, type: e.target.value })}
                    >
                      <option value="Authenticity">Certificate of Authenticity</option>
                      <option value="Gift Card">Gift Card / Voucher</option>
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>Product / Description *</label>
                    <input 
                      type="text"
                      placeholder="e.g. Keepall 45 Leather / Gold Gift Card"
                      style={inputStyle}
                      value={certForm.productName}
                      onChange={(e) => setCertForm({ ...certForm, productName: e.target.value })}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Certificate Serial Code *</label>
                    <input 
                      type="text"
                      placeholder="e.g. GS-CERT-998822"
                      style={inputStyle}
                      value={certForm.certNumber}
                      onChange={(e) => setCertForm({ ...certForm, certNumber: e.target.value })}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <button
                      type="submit"
                      onClick={handleAddCertificate}
                      style={{
                        padding: '12px 32px', backgroundColor: '#000000', color: '#ffffff',
                        border: 'none', borderRadius: '20px', fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'var(--font-sans)'
                      }}
                    >
                      Register Now
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAddingCertificate(false)}
                      style={{
                        padding: '12px 32px', backgroundColor: 'transparent', color: '#000000',
                        border: '1px solid #767676', borderRadius: '20px', fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'var(--font-sans)'
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            ) : null}

            {/* List of Certificates */}
            {certificates.length === 0 ? (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '3rem 2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📜</div>
                <p style={{ color: '#767676', fontSize: '0.95rem', marginBottom: '2rem', fontFamily: 'var(--font-sans)' }}>
                  You currently don't have any registered certificates or vouchers.
                </p>
                <button
                  onClick={() => setIsAddingCertificate(true)}
                  style={{
                    padding: '14px 40px', backgroundColor: '#000000', color: '#ffffff',
                    border: 'none', borderRadius: '24px', fontSize: '0.85rem', fontWeight: 500,
                    cursor: 'pointer', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em'
                  }}
                >
                  Add a new Certificate
                </button>
              </div>
            ) : (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                  {certificates.map(cert => (
                    <div key={cert.id} style={{
                      backgroundColor: '#fdfbf7', border: '1px solid #d4af37', padding: '2rem',
                      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                      minHeight: '220px', position: 'relative', boxShadow: '0 4px 12px rgba(212, 175, 55, 0.05)'
                    }}>
                      
                      {/* Premium Seal Emblem */}
                      <div style={{
                        position: 'absolute', top: '1.5rem', right: '1.5rem', width: '48px', height: '48px',
                        borderRadius: '50%', border: '1px dashed #d4af37', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', fontSize: '0.65rem', color: '#d4af37', fontWeight: 600,
                        textAlign: 'center', transform: 'rotate(-10deg)', textTransform: 'uppercase'
                      }}>
                        Gold Seal
                      </div>

                      <div>
                        <span style={{
                          fontSize: '10px', color: '#d4af37', border: '1px solid #d4af37',
                          padding: '2px 8px', textTransform: 'uppercase', letterSpacing: '0.05em',
                          fontWeight: 600, display: 'inline-block', marginBottom: '1rem'
                        }}>
                          {cert.type === 'Gift Card' ? 'Gift Voucher' : 'Certificate of Authenticity'}
                        </span>
                        
                        <h4 style={{ fontSize: '1.2rem', fontWeight: 400, margin: '0 0 0.5rem 0', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                          {cert.productName}
                        </h4>
                        
                        <div style={{ fontSize: '0.85rem', color: '#666666', fontFamily: 'var(--font-sans)' }}>
                          Serial: <strong style={{ color: '#000000' }}>{cert.certNumber}</strong>
                        </div>
                      </div>

                      <div style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        borderTop: '1px solid #f2ede2', paddingTop: '1rem', marginTop: '1rem'
                      }}>
                        <span style={{ fontSize: '0.75rem', color: '#767676' }}>Registered: {cert.dateAdded}</span>
                        <button
                          onClick={() => downloadCertificatePDF(cert)}
                          style={{
                            padding: '6px 14px', border: '1px solid #d4af37', borderRadius: '12px',
                            backgroundColor: 'transparent', color: '#d4af37', fontSize: '0.75rem',
                            fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-sans)'
                          }}
                        >
                          Download PDF
                        </button>
                      </div>

                    </div>
                  ))}
                </div>

                {!isAddingCertificate && (
                  <button
                    onClick={() => setIsAddingCertificate(true)}
                    style={{
                      padding: '14px 40px', backgroundColor: '#000000', color: '#ffffff',
                      border: 'none', borderRadius: '24px', fontSize: '0.85rem', fontWeight: 500,
                      cursor: 'pointer', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em'
                    }}
                  >
                    Add Another Certificate
                  </button>
                )}
              </div>
            )}
          </div>
        );

      // Overview (default)
      default:
        return (
          <div style={{ padding: '2.5rem 0' }}>
            {/* 3 rows of 2 columns Layout mirroring LV */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              
              {/* Row 1, Left: My Profile Card */}
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '2rem', minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 300, marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                    My Profile
                  </h3>
                  <p style={{ color: '#000000', fontSize: '0.95rem', fontFamily: 'var(--font-sans)', fontWeight: 300, wordBreak: 'break-all' }}>
                    Login: {currentUser.email}
                  </p>
                </div>
                <button 
                  onClick={() => setActiveTab('My Profile')}
                  style={{
                    width: '100%', padding: '14px 20px', backgroundColor: '#000000',
                    color: '#ffffff', border: 'none', borderRadius: '24px',
                    fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 500, letterSpacing: '0.02em', transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#222222'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#000000'}
                >
                  Edit My Profile
                </button>
              </div>

              {/* Row 1, Right: My Orders Card */}
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '2rem', minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 300, marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                    My Orders
                  </h3>
                  {orders.length === 0 ? (
                    <p style={{ color: '#000000', fontSize: '0.95rem', fontFamily: 'var(--font-sans)', fontWeight: 300 }}>
                      There are no current orders
                    </p>
                  ) : (
                    <p style={{ color: '#000000', fontSize: '0.95rem', fontFamily: 'var(--font-sans)', fontWeight: 400 }}>
                      You have {orders.length} active order{orders.length === 1 ? '' : 's'}.
                    </p>
                  )}
                </div>
                <button 
                  onClick={() => {
                    setActiveTab('My Orders');
                  }}
                  style={{
                    width: '100%', padding: '14px 20px', backgroundColor: '#000000',
                    color: '#ffffff', border: 'none', borderRadius: '24px',
                    fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 500, letterSpacing: '0.02em', transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#222222'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#000000'}
                >
                  {orders.length === 0 ? 'Start Shopping' : 'View Orders'}
                </button>
              </div>

              {/* Row 2, Left: Wishlist Card */}
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '2rem', minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 300, marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                    My Wishlist
                  </h3>
                  {wishlistIds.length === 0 ? (
                    <p style={{ color: '#000000', fontSize: '0.95rem', fontFamily: 'var(--font-sans)', fontWeight: 300 }}>
                      Your wishlist is empty.
                    </p>
                  ) : (
                    <p style={{ color: '#000000', fontSize: '0.95rem', fontFamily: 'var(--font-sans)', fontWeight: 400 }}>
                      You have {wishlistIds.length} {wishlistIds.length === 1 ? 'item' : 'items'} saved in your wishlist.
                    </p>
                  )}
                </div>
                {wishlistIds.length > 0 && (
                  <button 
                    onClick={() => setActiveTab('My Wishlist')}
                    style={{
                      width: '100%', padding: '14px 20px', backgroundColor: '#000000',
                      color: '#ffffff', border: 'none', borderRadius: '24px',
                      fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 500, letterSpacing: '0.02em'
                    }}
                  >
                    View Wishlist
                  </button>
                )}
              </div>

              {/* Row 2, Right: Appointments Card */}
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '2rem', minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 300, marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                    My Appointments
                  </h3>
                  <p style={{ color: '#767676', fontSize: '0.95rem', marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', fontWeight: 300 }}>
                    You have no upcoming appointments.
                  </p>
                </div>
                <button 
                  onClick={() => setActiveTab('My Appointments')}
                  style={{
                    width: '100%', padding: '14px 20px', backgroundColor: '#000000',
                    color: '#ffffff', border: 'none', borderRadius: '24px',
                    fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 500, letterSpacing: '0.02em', transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#222222'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#000000'}
                >
                  Book a store or virtual appointment
                </button>
              </div>

              {/* Row 3, Left: Care Services Card */}
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '2rem', minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 300, marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                    My Care Services
                  </h3>
                  <p style={{ color: '#000000', fontSize: '0.95rem', marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', fontWeight: 300 }}>
                    There are no registered products in your Repairs.
                  </p>
                </div>
                <button 
                  onClick={() => window.location.hash = '#/contact'}
                  style={{
                    width: '100%', padding: '14px 20px', backgroundColor: '#000000',
                    color: '#ffffff', border: 'none', borderRadius: '24px',
                    fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 500, letterSpacing: '0.02em', transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#222222'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#000000'}
                >
                  Contact Client Services
                </button>
              </div>

              {/* Row 3, Right: Certificates Card */}
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e5e5', padding: '2rem', minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 300, marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', color: '#000000' }}>
                    My Certificates
                  </h3>
                  {certificates.length === 0 ? (
                    <p style={{ color: '#000000', fontSize: '0.95rem', marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', fontWeight: 300 }}>
                      You currently don't have any certificates
                    </p>
                  ) : (
                    <p style={{ color: '#000000', fontSize: '0.95rem', marginBottom: '2.5rem', fontFamily: 'var(--font-sans)', fontWeight: 400 }}>
                      You have {certificates.length} registered certificate{certificates.length === 1 ? '' : 's'}.
                    </p>
                  )}
                </div>
                <button 
                  onClick={() => setActiveTab('My Certificates')}
                  style={{
                    width: '100%', padding: '14px 20px', backgroundColor: '#000000',
                    color: '#ffffff', border: 'none', borderRadius: '24px',
                    fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 500, letterSpacing: '0.02em', transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#222222'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#000000'}
                >
                  {certificates.length === 0 ? 'Add a new Certificate' : 'View Certificates'}
                </button>
              </div>

            </div>
          </div>
        );
    }
  };

  // ─── Main Dashboard ────────────────────────────────────────────
  return (
    <div style={{ backgroundColor: '#f6f5f3', minHeight: '100vh', paddingBottom: '60px' }}>

      {/* Navigation Tab Bar Header mirroring LV */}
      <div style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e5e5e5',
        borderBottom: '1px solid #e5e5e5',
        position: 'sticky',
        top: '80px',
        zIndex: 50,
        width: '100%'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'stretch',
          height: '64px'
        }}>
          {/* My GS Logo Tab */}
          <div 
            onClick={() => setActiveTab('Overview')}
            style={{
              padding: '0 2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRight: '1px solid #e5e5e5',
              cursor: 'pointer',
              backgroundColor: activeTab === 'Overview' ? '#ffffff' : '#fafafa',
              transition: 'background-color 0.2s',
              gap: '0.35rem'
            }}
          >
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: '#000000', fontWeight: 600, letterSpacing: '0.05em' }}>My</span>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#000000', fontWeight: 800, letterSpacing: '0.05em' }}>GS</span>
          </div>

          {/* Scrollable Tab Strip */}
          <div
            ref={tabScrollRef}
            onScroll={updateScrollButtons}
            style={{
              display: 'flex',
              overflowX: 'auto',
              flexGrow: 1,
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {NAV_TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '0 2rem',
                  background: 'none',
                  border: 'none',
                  borderRight: '1px solid #e5e5e5',
                  borderBottom: activeTab === tab ? '3px solid #000000' : '3px solid transparent',
                  fontSize: '0.85rem',
                  fontFamily: 'var(--font-sans)',
                  color: activeTab === tab ? '#000000' : '#444444',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s',
                  fontWeight: activeTab === tab ? 500 : 400,
                  letterSpacing: '0.02em',
                  display: 'flex',
                  alignItems: 'center',
                  height: '100%',
                  flexShrink: 0,
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Scroll Buttons */}
          {canScrollLeft && (
            <button
              onClick={() => scrollTabs(-1)}
              style={{
                padding: '0 0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderLeft: '1px solid #e5e5e5',
                background: '#ffffff',
                border: 'none',
                borderLeft: '1px solid #e5e5e5',
                color: '#000000',
                fontSize: '1rem',
                cursor: 'pointer',
                height: '100%',
                flexShrink: 0,
              }}
              aria-label="Scroll tabs left"
            >
              &#8249;
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scrollTabs(1)}
              style={{
                padding: '0 0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderLeft: '1px solid #e5e5e5',
                background: '#ffffff',
                border: 'none',
                borderLeft: '1px solid #e5e5e5',
                color: '#000000',
                fontSize: '1rem',
                cursor: 'pointer',
                height: '100%',
                flexShrink: 0,
              }}
              aria-label="Scroll tabs right"
            >
              &#8250;
            </button>
          )}
        </div>
      </div>

      {/* Hero Banner with luxury handbag background */}
      <div style={{
        width: '100%',
        height: '340px',
        backgroundImage: 'url("/images/luxury_monogram_leather.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative'
      }}>
        {/* Dark overlay for contrast */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.15)'
        }} />

        {/* User Avatar Circle — centered at bottom of hero */}
        <div style={{
          position: 'absolute',
          bottom: '-36px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '76px',
          height: '76px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.25rem',
          fontWeight: 400,
          color: '#000000',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          zIndex: 10,
          fontFamily: 'var(--font-sans)',
          letterSpacing: '0.05em'
        }}>
          {initials}
        </div>
      </div>

      {/* Page Body Container */}
      <div style={{ maxWidth: '1280px', margin: '3rem auto 0', padding: '0 2rem' }}>
        {renderContent()}

        {/* Unified Footer Row with tight spacing layout */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '3rem',
          paddingTop: '2rem',
          borderTop: '1px solid #e5e5e5',
          fontFamily: 'var(--font-sans)'
        }}>
          <span
            style={{ fontSize: '0.85rem', color: '#000000', textDecoration: 'underline', cursor: 'pointer' }}
            onClick={() => window.location.hash = '#/faq'}
          >
            Terms and Conditions
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={scrollToTop}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e5e5',
                borderRadius: '24px',
                padding: '10px 20px',
                fontSize: '0.85rem',
                color: '#000000',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fafafa'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
            >
              Back to top
            </button>
            
            <button
              onClick={handleLogout}
              style={{
                padding: '12px 36px',
                backgroundColor: 'transparent',
                color: '#000000',
                border: '1px solid #767676',
                borderRadius: '24px',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f0f0f0'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              Sign out
            </button>
          </div>
        </div>
      </div>


    </div>
  );
}
