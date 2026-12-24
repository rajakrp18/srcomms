"use client";
import React, { useState, useEffect, useMemo, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS, Product } from '@/data/products';
import { CATEGORIES, BRANDS } from '@/data/categories';
import {
  IconSmartphone,
  IconShoppingBag,
  IconCreditCard,
  IconSwap,
  IconMapPin,
  IconPhone,
  IconWhatsApp,
  IconStore,
  IconCheck,
  IconArrowRight,
  IconEye,
  IconFileText,
  IconBank,
} from './StoreIcons';

// Cart Item Interface
export interface CartItem {
  id: string;
  slug: string;
  name: string;
  price: number;
  formattedPrice: string;
  image: string;
  brand: string;
  quantity: number;
}

const STORE_WHATSAPP = "919717459671";
const STORE_PHONE = "+91 97174 59671";

// Human-friendly badge label helper
const BADGE_LABELS: Record<string, string> = {
  HOT: "Most Asked",
  NEW: "Just Arrived",
  BESTSELLER: "Counter Favorite",
  "TOP RATED": "Top Pick",
  SALE: "Store Offer",
};

// Dispatch cross-component filter trigger to CatalogSection
function triggerCatalogFilter(category?: string, brand?: string) {
  window.dispatchEvent(
    new CustomEvent('sr-filter-catalog', {
      detail: { category: category || 'All', brand: brand || 'All' },
    })
  );
  const el = document.getElementById('catalog');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

const subscribeNoop = () => () => {};

// Universal Client Portal to break out of parent stacking contexts (sticky navbars, cards)
function ClientPortal({ children, lockScroll = true }: { children: React.ReactNode; lockScroll?: boolean }) {
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);

  useEffect(() => {
    if (!isClient || !lockScroll) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isClient, lockScroll]);

  if (!isClient || typeof document === 'undefined') return null;
  return createPortal(children, document.body);
}

// ==========================================
// 1. NAVIGATION ICONS & DRAWER TRIGGERS
// ==========================================
export function NavIcons() {
  const [cartCount, setCartCount] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateCount = () => {
      try {
        const stored = JSON.parse(localStorage.getItem('sr_cart') || '[]');
        const total = stored.reduce((acc: number, item: CartItem) => acc + (item.quantity || 1), 0);
        setCartCount(total);
      } catch {
        setCartCount(0);
      }
    };

    updateCount();
    window.addEventListener('cart-updated', updateCount);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setCartOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('cart-updated', updateCount);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <div className="nav-actions-cluster">
        {/* Instant Search Button */}
        <button
          onClick={() => setSearchOpen(true)}
          className="nav-icon-btn search-nav-btn"
          aria-label="Search Catalog"
          title="Search models (Ctrl + K)"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <span className="search-pill-label">Search</span>
          <kbd className="kbd-shortcut">⌘K</kbd>
        </button>

        {/* WhatsApp Chat Direct */}
        <a
          href={`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent("Hi SR Communication, I'm browsing your website and wanted to ask about phone availability and today's store price.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-icon-btn whatsapp-nav-btn"
          title="Message our counter on WhatsApp"
        >
          <IconWhatsApp size={18} />
          <span className="wa-text-label">WhatsApp</span>
        </a>

        {/* Bag / Reservation List Button */}
        <button
          onClick={() => setCartOpen(true)}
          className="nav-icon-btn cart-btn-wrap"
          aria-label="Reserved Devices Bag"
          title="Reserved Devices"
        >
          <IconShoppingBag size={19} />
          {cartCount > 0 && <span className="cart-counter-badge">{cartCount}</span>}
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(true)}
          className="nav-icon-btn mobile-menu-toggle-btn"
          aria-label="Open Navigation Menu"
          title="Open Menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <ClientPortal>
          <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)}>
            <div className="mobile-menu-drawer" onClick={(e) => e.stopPropagation()}>
              <div className="mobile-menu-header">
                <Link href="/" onClick={() => setMenuOpen(false)} className="navbar-brand-link">
                  <Image src="/favicon.png" alt="SR Communication" width={32} height={32} className="navbar-logo-image" />
                  <span className="navbar-brand-text" style={{ fontSize: '1.15rem' }}>
                    <span className="brand-primary-text">SR</span> <span className="brand-accent-text">Communication</span>
                  </span>
                </Link>
                <button
                  className="drawer-close-btn"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close Menu"
                >
                  ✕
                </button>
              </div>

              <div className="mobile-menu-body">
                <div className="mobile-menu-links">
                  <Link href="/#catalog" onClick={() => setMenuOpen(false)} className="mobile-nav-link">
                    <span className="mobile-link-icon"><IconSmartphone size={20} /></span>
                    <div>
                      <strong>Phones &amp; Accessories</strong>
                      <span>Browse 61 stocked models &amp; prices</span>
                    </div>
                  </Link>

                  <Link href="/#categories" onClick={() => setMenuOpen(false)} className="mobile-nav-link">
                    <span className="mobile-link-icon"><IconShoppingBag size={20} /></span>
                    <div>
                      <strong>Departments</strong>
                      <span>Earbuds, Watches, iPads &amp; Chargers</span>
                    </div>
                  </Link>

                  <Link href="/#emi-calculator" onClick={() => setMenuOpen(false)} className="mobile-nav-link">
                    <span className="mobile-link-icon"><IconCreditCard size={20} /></span>
                    <div>
                      <strong>Monthly 0% EMI Planner</strong>
                      <span>Check Bajaj Finserv, IDFC &amp; HDFC plans</span>
                    </div>
                  </Link>

                  <Link href="/#deals" onClick={() => setMenuOpen(false)} className="mobile-nav-link">
                    <span className="mobile-link-icon"><IconSwap size={20} /></span>
                    <div>
                      <strong>Exchange Your Old Phone</strong>
                      <span>5-minute counter quote up to ₹35,000</span>
                    </div>
                  </Link>

                  <Link href="/store" onClick={() => setMenuOpen(false)} className="mobile-nav-link">
                    <span className="mobile-link-icon"><IconMapPin size={20} /></span>
                    <div>
                      <strong>Visit Shalimar Garden Store</strong>
                      <span>Directions near S.M. Mall &amp; timings</span>
                    </div>
                  </Link>

                  <Link href="/about" onClick={() => setMenuOpen(false)} className="mobile-nav-link">
                    <span className="mobile-link-icon"><IconStore size={20} /></span>
                    <div>
                      <strong>About Sanjeev &amp; Ajit</strong>
                      <span>Serving Sahibabad families since 2011</span>
                    </div>
                  </Link>

                  <Link href="/contact" onClick={() => setMenuOpen(false)} className="mobile-nav-link">
                    <span className="mobile-link-icon"><IconPhone size={20} /></span>
                    <div>
                      <strong>Contact &amp; Callback</strong>
                      <span>Call counter, WhatsApp &amp; GST info</span>
                    </div>
                  </Link>
                </div>

                <div className="mobile-menu-actions">
                  <a
                    href={`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent("Hi SR Communication, I'm browsing on mobile and wanted to ask about phone availability and today's price.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp-full"
                    style={{ justifyContent: 'center' }}
                  >
                    <IconWhatsApp size={18} /> Message Store on WhatsApp
                  </a>

                  <a
                    href="tel:+919717459671"
                    className="btn btn-outline"
                    style={{ justifyContent: 'center', width: '100%', marginTop: '10px' }}
                  >
                    <IconPhone size={16} /> Call Counter (+91 97174 59671)
                  </a>
                </div>

                <div className="mobile-store-timing-card">
                  <span><strong>SR Communication</strong></span>
                  <p>Ug-1, S/14 Shalimar Garden Ext-2, Sahibabad, Ghaziabad, UP 201005</p>
                  <small>Open daily: 10:00 AM – 9:30 PM</small>
                </div>
              </div>
            </div>
          </div>
        </ClientPortal>
      )}
    </>
  );
}

// ==========================================
// 2. SEARCH MODAL WITH LIVE AUTOCOMPLETE
// ==========================================
export function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (selectedBrand !== 'All') {
      list = list.filter((p) => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    }
    if (!query.trim()) return list.slice(0, 8);
    const q = query.toLowerCase().trim();
    return list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.specs.processor && p.specs.processor.toLowerCase().includes(q))
    );
  }, [query, selectedBrand]);

  if (!isOpen) return null;

  return (
    <ClientPortal>
      <div className="modal-backdrop" onClick={onClose}>
        <div className="search-modal-box" onClick={(e) => e.stopPropagation()}>
          <div className="search-input-header">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search iPhone 18, Galaxy S26, Vivo, AirPods, Snapdragon..."
              autoFocus
              className="search-main-input"
            />
            {query.trim().length > 0 && (
              <button
                onClick={() => setQuery('')}
                className="search-clear-query-btn"
                title="Clear search"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
            <button className="search-close-btn" onClick={onClose} aria-label="Close search">Esc</button>
          </div>

          <div className="search-filter-pills">
            {['All', 'Apple', 'Samsung', 'Vivo', 'OnePlus', 'Nothing', 'Xiaomi', 'Realme', 'Oppo'].map((b) => (
              <button
                key={b}
                onClick={() => setSelectedBrand(b)}
                className={`search-pill ${selectedBrand === b ? 'active' : ''}`}
              >
                {b}
              </button>
            ))}
          </div>

          <div className="search-results-list">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <Link
                  href={`/product/${item.slug}`}
                  key={item.id}
                  onClick={onClose}
                  className="search-result-item"
                >
                  <div className="search-item-img">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={50}
                      height={50}
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                  <div className="search-item-info">
                    <div className="search-item-title-row">
                      <span className="search-item-brand">{item.brand}</span>
                      <span className="search-item-title">{item.name}</span>
                      {item.badge && (
                        <span className="mini-badge">
                          {BADGE_LABELS[item.badge] || item.badge}
                        </span>
                      )}
                    </div>
                    <div className="search-item-specs">
                      {item.specs.processor && <span>{item.specs.processor}</span>}
                      {item.specs.camera && <span> · {item.specs.camera.split('+')[0]}</span>}
                    </div>
                  </div>
                  <div className="search-item-price-col">
                    <span className="search-price">{item.formattedPrice}</span>
                    <span className="search-emi">From {item.emiStartsAt}</span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="search-empty-state">
                <p>No models matched &quot;{query}&quot;.</p>
                <span>Call us on +91 97174 59671 — we can often arrange specific storage variants within 24 hours.</span>
              </div>
            )}
          </div>

          <div className="search-footer-hint">
            <span>Press <strong>ESC</strong> to close, or pick any phone to see full specs and showroom EMI terms.</span>
          </div>
        </div>
      </div>
    </ClientPortal>
  );
}

// ==========================================
// 3. CART DRAWER WITH WHATSAPP CHECKOUT
// ==========================================
function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem('sr_cart') || '[]');
  } catch {
    return [];
  }
}

export function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return <CartDrawerContent onClose={onClose} />;
}

function CartDrawerContent({ onClose }: { onClose: () => void }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => readStoredCart());

  useEffect(() => {
    const syncCart = () => setCartItems(readStoredCart());
    window.addEventListener('cart-updated', syncCart);
    return () => window.removeEventListener('cart-updated', syncCart);
  }, []);

  const updateQuantity = (id: string, delta: number) => {
    const updated = cartItems
      .map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean) as CartItem[];

    setCartItems(updated);
    localStorage.setItem('sr_cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const removeItem = (id: string) => {
    const updated = cartItems.filter((i) => i.id !== id);
    setCartItems(updated);
    localStorage.setItem('sr_cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('sr_cart');
    window.dispatchEvent(new Event('cart-updated'));
  };

  const subtotal = cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;

    let message = "Hi SR Communication, I'd like to hold/check store availability for these items:\n\n";
    cartItems.forEach((item, idx) => {
      message += `${idx + 1}. ${item.name} (${item.brand}) — Qty: ${item.quantity} × ${item.formattedPrice} = ₹${(item.price * item.quantity).toLocaleString('en-IN')}\n`;
    });
    message += `\nEstimated Total: ₹${subtotal.toLocaleString('en-IN')}\n`;
    message += `Pickup Store: SR Communication, Shalimar Garden Ext-2, Sahibabad\n`;
    message += `\nCould you confirm sealed stock and today's counter offer?`;

    const url = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <ClientPortal>
      <div className="drawer-overlay" onClick={onClose}>
        <div className="cart-drawer-panel" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <div className="drawer-title-group">
              <h3>Your Shortlist</h3>
              <span className="cart-count-pill">{cartItems.reduce((a, b) => a + b.quantity, 0)} items</span>
            </div>
            <button className="drawer-close-btn" onClick={onClose} aria-label="Close shortlist">✕</button>
          </div>

          <div className="drawer-content">
            {cartItems.length > 0 ? (
              <div className="cart-items-wrapper">
                {cartItems.map((item) => (
                  <div className="cart-row-card" key={item.id}>
                    <div className="cart-row-img">
                      <Image src={item.image} alt={item.name} width={65} height={65} style={{ objectFit: 'contain' }} />
                    </div>
                    <div className="cart-row-details">
                      <span className="cart-row-brand">{item.brand}</span>
                      <h4 className="cart-row-name">{item.name}</h4>
                      <span className="cart-row-price">{item.formattedPrice}</span>
                    </div>
                    <div className="cart-row-actions">
                      <div className="qty-control">
                        <button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity">−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="remove-item-btn" title="Remove item" aria-label="Remove item">
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-cart-view">
                <span className="empty-cart-icon">
                  <IconShoppingBag size={36} />
                </span>
                <h4>Your shortlist is empty</h4>
                <p>Add any phone, watch, or charger you want to compare or hold before dropping by our Shalimar Garden showroom.</p>
                <button onClick={onClose} className="btn btn-primary" style={{ marginTop: '16px' }}>
                  Browse Devices
                </button>
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="drawer-footer">
              <div className="drawer-subtotal-row">
                <span>Estimated Total:</span>
                <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
              </div>
              <div className="drawer-badge-row">
                <span><IconCheck size={14} /> 0% downpayment EMI available at counter</span>
                <span><IconCheck size={14} /> Sealed box opened right in front of you</span>
              </div>
              <button onClick={handleWhatsAppCheckout} className="btn btn-whatsapp-full">
                <IconWhatsApp size={18} /> Ask Counter &amp; Hold Stock on WhatsApp
              </button>
              <div className="drawer-footer-actions">
                <button onClick={clearCart} className="clear-cart-link">Clear List</button>
                <span className="call-store-note">Or call: <strong>{STORE_PHONE}</strong></span>
              </div>
            </div>
          )}
        </div>
      </div>
    </ClientPortal>
  );
}

// ==========================================
// 4. ADD TO CART HELPER BUTTONS
// ==========================================
export function AddToCartButton({ product }: { product?: Product }) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product) return;

    try {
      const stored: CartItem[] = JSON.parse(localStorage.getItem('sr_cart') || '[]');
      const existingIdx = stored.findIndex((item) => item.id === product.id);

      if (existingIdx !== -1) {
        stored[existingIdx].quantity += 1;
      } else {
        stored.push({
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          formattedPrice: product.formattedPrice,
          image: product.image,
          brand: product.brand,
          quantity: 1,
        });
      }

      localStorage.setItem('sr_cart', JSON.stringify(stored));
      window.dispatchEvent(new Event('cart-updated'));

      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button
      onClick={handleAdd}
      className={`btn ${added ? 'btn-success' : 'btn-outline'}`}
      style={{ padding: '14px 24px', fontWeight: 700 }}
    >
      {added ? 'Added to Shortlist ✓' : '+ Save to Shortlist'}
    </button>
  );
}

export function MiniAddToCartButton({ product }: { product?: Product }) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product) return;

    try {
      const stored: CartItem[] = JSON.parse(localStorage.getItem('sr_cart') || '[]');
      const existingIdx = stored.findIndex((item) => item.id === product.id);

      if (existingIdx !== -1) {
        stored[existingIdx].quantity += 1;
      } else {
        stored.push({
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          formattedPrice: product.formattedPrice,
          image: product.image,
          brand: product.brand,
          quantity: 1,
        });
      }

      localStorage.setItem('sr_cart', JSON.stringify(stored));
      window.dispatchEvent(new Event('cart-updated'));

      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button
      onClick={handleAdd}
      className={`mini-cart-btn ${added ? 'added' : ''}`}
      title={added ? 'Saved to shortlist' : 'Save to shortlist'}
      aria-label="Save to shortlist"
    >
      {added ? '✓' : '+'}
    </button>
  );
}

// ==========================================
// 5. PRODUCT ACTIONS (DETAIL PAGE)
// ==========================================
export function ProductActions({ product }: { product: Product }) {
  const handleWhatsAppBooking = () => {
    const text = `Hi SR Communication, I'm interested in *${product.name}* (${product.formattedPrice}) at your Shalimar Garden store.\nCould you confirm sealed stock and today's 0% EMI details?`;
    window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="product-actions-group">
      <button onClick={handleWhatsAppBooking} className="btn btn-whatsapp-action">
        <IconWhatsApp size={18} /> Ask Stock &amp; Price on WhatsApp
      </button>
      <AddToCartButton product={product} />
      <a href={`tel:${STORE_PHONE}`} className="btn btn-phone-action" title="Call Showroom">
        <IconPhone size={17} /> Call Desk
      </a>
    </div>
  );
}

// ==========================================
// 5.5. PRODUCT MULTI-ANGLE GALLERY VIEWER
// ==========================================
export function ProductGalleryViewer({ product }: { product: Product }) {
  const images = useMemo(() => {
    if (product.gallery && product.gallery.length > 0) {
      return product.gallery;
    }
    return [product.image];
  }, [product]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const getAngleLabel = (index: number) => {
    if (index === 0) return "Front View";
    if (index === 1) return "Back View";
    if (index === 2) return "Camera & Profile";
    if (index === 3) return "Side Angle";
    return `Angle ${index + 1}`;
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="product-gallery-viewer">
      <div className="gallery-main-stage">
        {product.badge && (
          <span className={`badge-pill badge-${product.badge.toLowerCase().replace(/\s+/g, '-')}`}>
            {BADGE_LABELS[product.badge] || product.badge}
          </span>
        )}

        <div className="gallery-angle-tag">
          <span>{getAngleLabel(activeIndex)}</span>
          {images.length > 1 && (
            <span className="angle-counter">
              {activeIndex + 1}/{images.length}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="gallery-zoom-pill"
          title="Inspect full-size photo"
          aria-label="Inspect Full Image"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="11" y1="8" x2="11" y2="14"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
          </svg>
          <span>Zoom</span>
        </button>

        <div className="gallery-active-image-wrap" onClick={() => setIsLightboxOpen(true)}>
          <Image
            key={images[activeIndex]}
            src={images[activeIndex]}
            alt={`${product.name} - ${getAngleLabel(activeIndex)}`}
            fill
            priority
            style={{ objectFit: 'contain' }}
            sizes="(max-width: 768px) 100vw, 550px"
          />
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              className="gallery-arrow-btn arrow-left"
              title="Previous Angle"
              aria-label="Previous angle"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
              className="gallery-arrow-btn arrow-right"
              title="Next Angle"
              aria-label="Next angle"
            >
              ›
            </button>
          </>
        )}
      </div>

      {images.length > 1 ? (
        <div className="gallery-thumbnails-row">
          {images.map((imgUrl, idx) => (
            <button
              key={idx}
              type="button"
              className={`gallery-thumb-btn ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              title={getAngleLabel(idx)}
            >
              <div className="thumb-preview-box">
                <Image
                  src={imgUrl}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  style={{ objectFit: 'contain' }}
                  sizes="80px"
                />
              </div>
              <span className="thumb-angle-name">{getAngleLabel(idx)}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="gallery-single-notice">
          <span className="notice-dot"></span>
          <span>Live demo unit ready to hold and test at our Shalimar Garden counter</span>
        </div>
      )}

      {isLightboxOpen && (
        <ClientPortal>
          <div className="gallery-lightbox-overlay" onClick={() => setIsLightboxOpen(false)}>
            <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-top-bar">
                <div className="lightbox-title-box">
                  <h4>{product.name}</h4>
                  <span>{getAngleLabel(activeIndex)} &bull; {activeIndex + 1} of {images.length}</span>
                </div>
                <button
                  type="button"
                  className="lightbox-close-icon"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close Preview"
                >
                  ✕
                </button>
              </div>

              <div className="lightbox-hero-display">
                <Image
                  src={images[activeIndex]}
                  alt={`${product.name} - ${getAngleLabel(activeIndex)}`}
                  fill
                  style={{ objectFit: 'contain' }}
                  sizes="95vw"
                />
              </div>

              {images.length > 1 && (
                <div className="lightbox-thumb-strip">
                  {images.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`lightbox-mini-thumb ${idx === activeIndex ? 'active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <div style={{ position: 'relative', width: '50px', height: '40px' }}>
                        <Image
                          src={imgUrl}
                          alt={`Angle ${idx + 1}`}
                          fill
                          style={{ objectFit: 'contain' }}
                          sizes="50px"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </ClientPortal>
      )}
    </div>
  );
}

// ==========================================
// 6. PRODUCT EMI WIDGET (DETAIL PAGE)
// ==========================================
export function ProductEmiWidget({ price, productName }: { price: number; productName: string }) {
  const [tenure, setTenure] = useState(6);

  const emiPerMonth = Math.round(price / tenure);

  return (
    <div className="product-emi-calculator-card">
      <div className="emi-card-title-row">
        <h4><IconCreditCard size={18} /> 0% Interest EMI Option</h4>
        <span className="zero-down-badge">₹0 Downpayment Eligible</span>
      </div>
      <p className="emi-subtitle">Bajaj Finserv · IDFC First Bank · HDFC Bank · ICICI Bank</p>

      <div className="tenure-selector-row">
        {[3, 6, 9, 12].map((m) => (
          <button
            key={m}
            className={`tenure-chip ${tenure === m ? 'active' : ''}`}
            onClick={() => setTenure(m)}
          >
            {m} Months
          </button>
        ))}
      </div>

      <div className="emi-result-display">
        <div className="emi-amount-wrap">
          <span className="emi-amount-label">Monthly Installment:</span>
          <span className="emi-amount-val">₹{emiPerMonth.toLocaleString('en-IN')}/mo</span>
        </div>
        <div className="emi-terms-wrap">
          <span>Upfront: <strong>₹0</strong></span>
          <span>Extra Interest: <strong>0%</strong></span>
        </div>
      </div>

      <button
        onClick={() => {
          const msg = `Hi SR Communication, I want to check 0% EMI eligibility for *${productName}* (around ₹${emiPerMonth.toLocaleString('en-IN')}/mo for ${tenure} months) at your Shalimar Garden store.`;
          window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
        }}
        className="btn btn-emi-inquire"
      >
        Confirm EMI Plan on WhatsApp →
      </button>
    </div>
  );
}

// ==========================================
// 6.5. INTERACTIVE DEPARTMENTS & BRAND RIBBON
// ==========================================
export function DepartmentAndBrandSection() {
  return (
    <>
      <section className="categories-strip-section" id="categories">
        <div className="container">
          <div className="section-head-split">
            <div>
              <span className="section-eyebrow">What We Keep in Stock</span>
              <h2 className="section-heading-revamped">Browse by Department</h2>
            </div>
            <p className="section-head-aside">
              Pick a section below to jump straight to those models in our live showroom list.
            </p>
          </div>

          <div className="categories-slider-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => triggerCatalogFilter(cat.filterValue, 'All')}
                className="category-tile-card"
              >
                <div className="cat-tile-header">
                  <span className="cat-count-pill">{cat.itemCount}</span>
                  {cat.badge && <span className="cat-tile-badge">{cat.badge}</span>}
                </div>
                <div className="cat-tile-img">
                  <Image
                    src={cat.imgUrl}
                    alt={cat.title}
                    fill
                    style={{ objectFit: 'contain', padding: '12px' }}
                    sizes="(max-width: 768px) 50vw, 20vw"
                  />
                </div>
                <div className="cat-tile-info">
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                  <span className="cat-explore-link">
                    Filter {cat.title}
                    <IconArrowRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="brand-strip-section" aria-label="Authorized Brands">
        <div className="container">
          <div className="brand-pills-row">
            <span className="brand-strip-title">Authorized Stock:</span>
            <div className="brand-pills-container">
              {BRANDS.map((b) => (
                <button
                  type="button"
                  key={b.name}
                  onClick={() => triggerCatalogFilter('All', b.name)}
                  className="brand-pill-badge"
                  title={`Show ${b.name} models`}
                >
                  <span className="brand-monogram">{b.short}</span>
                  <span className="brand-name-text">{b.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ==========================================
// 7. CATALOG SECTION (MAIN PAGE REVAMP)
// ==========================================
export function CatalogSection({ initialProducts }: { initialProducts: Product[] }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBrand, setActiveBrand] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [showAll, setShowAll] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ category?: string; brand?: string }>;
      if (customEvent.detail) {
        setActiveCategory(customEvent.detail.category || 'All');
        setActiveBrand(customEvent.detail.brand || 'All');
        setPriceRange('All');
        setShowAll(true);
      }
    };
    window.addEventListener('sr-filter-catalog', handler);
    return () => window.removeEventListener('sr-filter-catalog', handler);
  }, []);

  const brands = useMemo(() => {
    const set = new Set<string>();
    initialProducts.forEach((p) => {
      if (activeCategory === 'All' || p.category.toLowerCase() === activeCategory.toLowerCase()) {
        set.add(p.brand);
      }
    });
    return ['All', ...Array.from(set)];
  }, [initialProducts, activeCategory]);

  const filteredProducts = useMemo(() => {
    return initialProducts
      .filter((p) => {
        if (activeCategory !== 'All' && p.category.toLowerCase() !== activeCategory.toLowerCase()) {
          return false;
        }
        if (activeBrand !== 'All' && p.brand.toLowerCase() !== activeBrand.toLowerCase()) {
          return false;
        }
        if (priceRange === 'under25k' && p.price >= 25000) return false;
        if (priceRange === '25k-50k' && (p.price < 25000 || p.price > 50000)) return false;
        if (priceRange === '50k-100k' && (p.price < 50000 || p.price > 100000)) return false;
        if (priceRange === 'above100k' && p.price < 100000) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        return 0;
      });
  }, [initialProducts, activeCategory, activeBrand, priceRange, sortBy]);

  const isDefaultUnfiltered =
    activeCategory === 'All' && activeBrand === 'All' && priceRange === 'All' && sortBy === 'featured';

  const visibleProducts = isDefaultUnfiltered && !showAll
    ? filteredProducts.slice(0, 12)
    : filteredProducts;

  return (
    <section className="catalog-revamp-section" id="catalog">
      <div className="container">
        <div className="catalog-header-wrap">
          <div className="catalog-title-group">
            <span className="section-eyebrow">Current Storefront Inventory</span>
            <h2 className="section-heading-revamped">Devices Ready at the Counter</h2>
            <p className="section-sub-desc">
              Every device comes sealed with a proper GST tax invoice, nationwide brand warranty, and same-day 0% EMI in Shalimar Garden.
            </p>
          </div>

          <div className="catalog-sort-box">
            <label htmlFor="sort-select">Sort by:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setShowAll(true);
              }}
              className="catalog-sort-select"
            >
              <option value="featured">Showroom Favorites</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>

        <div className="catalog-category-tabs">
          {[
            { label: 'All Stock', value: 'All' },
            { label: 'Smartphones', value: 'Smartphones' },
            { label: 'Earbuds & Audio', value: 'Earbuds' },
            { label: 'Smartwatches', value: 'Smartwatches' },
            { label: 'Tablets & iPads', value: 'Tablets' },
            { label: 'Accessories', value: 'Accessories' }
          ].map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                setActiveCategory(cat.value);
                setActiveBrand('All');
                setShowAll(cat.value !== 'All');
              }}
              className={`cat-tab-btn ${activeCategory === cat.value ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="catalog-filters-bar">
          <div className="filter-group-brands">
            <span className="filter-label">Brand:</span>
            <div className="brand-chips-scroll">
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => {
                    setActiveBrand(b);
                    if (b !== 'All') setShowAll(true);
                  }}
                  className={`brand-chip ${activeBrand === b ? 'active' : ''}`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group-prices">
            <span className="filter-label">Budget:</span>
            <div className="price-chips-row">
              {[
                { label: 'All Budgets', value: 'All' },
                { label: 'Under ₹25k', value: 'under25k' },
                { label: '₹25k – ₹50k', value: '25k-50k' },
                { label: '₹50k – ₹1L', value: '50k-100k' },
                { label: '₹1L+ Flagships', value: 'above100k' }
              ].map((p) => (
                <button
                  key={p.value}
                  onClick={() => {
                    setPriceRange(p.value);
                    if (p.value !== 'All') setShowAll(true);
                  }}
                  className={`price-chip ${priceRange === p.value ? 'active' : ''}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="catalog-count-row">
          <span>
            Showing <strong>{visibleProducts.length}</strong> of <strong>{filteredProducts.length}</strong> stocked items
          </span>
          {(activeCategory !== 'All' || activeBrand !== 'All' || priceRange !== 'All') && (
            <button
              onClick={() => {
                setActiveCategory('All');
                setActiveBrand('All');
                setPriceRange('All');
                setShowAll(false);
              }}
              className="reset-filters-btn"
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="modern-product-grid">
          {visibleProducts.map((product) => (
            <div className="modern-product-card" key={product.id}>
              {product.badge && (
                <span className={`card-badge badge-${product.badge.toLowerCase().replace(/\s+/g, '-')}`}>
                  {BADGE_LABELS[product.badge] || product.badge}
                </span>
              )}

              <button
                onClick={() => setQuickViewProduct(product)}
                className="quick-view-trigger"
                title="Quick look at specs"
              >
                <IconEye size={13} /> Quick look
              </button>

              <Link href={`/product/${product.slug}`} className="card-top-link">
                <div className="card-img-holder">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    style={{ objectFit: 'contain', padding: '10px' }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="card-brand-label">{product.brand}</div>
                <h3 className="card-prod-title">{product.name}</h3>
              </Link>

              <div className="card-specs-summary">
                {product.specs.processor && <span>{product.specs.processor.split('(')[0].trim()}</span>}
                {product.specs.processor && product.specs.camera && <span> · </span>}
                {product.specs.camera && <span>{product.specs.camera.split('+')[0].trim()}</span>}
                {!product.specs.processor && !product.specs.camera && product.specs.battery && (
                  <span>{product.specs.battery.split(',')[0].trim()}</span>
                )}
              </div>

              <div className="card-pricing-block">
                <div className="card-prices-row">
                  <span className="card-price-main">{product.formattedPrice}</span>
                  {product.formattedOriginalPrice && (
                    <span className="card-price-struck">{product.formattedOriginalPrice}</span>
                  )}
                </div>
                <div className="card-emi-tag">
                  <span>0% EMI from <strong>{product.emiStartsAt}</strong></span>
                </div>
              </div>

              <div className="card-action-btns">
                <a
                  href={`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(`Hi SR Communication, is ${product.name} (${product.formattedPrice}) ready in sealed stock at your Shalimar Garden showroom?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-wa-btn"
                  title="Ask counter price on WhatsApp"
                >
                  <IconWhatsApp size={15} /> Ask Counter
                </a>
                <MiniAddToCartButton product={product} />
              </div>
            </div>
          ))}
        </div>

        {/* Clean Expand / Collapse Bar so Homepage breathes nicely */}
        {isDefaultUnfiltered && filteredProducts.length > 12 && (
          <div className="catalog-expand-bar">
            <div className="expand-bar-copy">
              <strong>Looking for another model or budget?</strong>
              <span>
                {showAll
                  ? `Showing all ${filteredProducts.length} products currently available at our counter.`
                  : `Showing 12 popular picks out of ${filteredProducts.length} devices stocked in Shalimar Garden.`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowAll((prev) => !prev);
                if (showAll) {
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn btn-outline"
            >
              {showAll ? 'Show Fewer (12)' : `See All ${filteredProducts.length} Devices in Stock`}
            </button>
          </div>
        )}

        {/* Quick View Modal */}
        {quickViewProduct && (
          <ClientPortal>
            <div className="modal-backdrop" onClick={() => setQuickViewProduct(null)}>
              <div className="quick-view-modal" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-icon" onClick={() => setQuickViewProduct(null)} aria-label="Close">✕</button>

                <div className="quick-view-grid">
                  <div className="quick-view-img-wrap">
                    <Image
                      src={quickViewProduct.image}
                      alt={quickViewProduct.name}
                      fill
                      style={{ objectFit: 'contain' }}
                    />
                  </div>

                  <div className="quick-view-info">
                    <span className="brand-tag">{quickViewProduct.brand}</span>
                    <h2>{quickViewProduct.name}</h2>
                    <p className="quick-view-desc">{quickViewProduct.description}</p>

                    <div className="quick-view-price-row">
                      <span className="price-big">{quickViewProduct.formattedPrice}</span>
                      {quickViewProduct.formattedOriginalPrice && (
                        <span className="price-struck">{quickViewProduct.formattedOriginalPrice}</span>
                      )}
                      <span className="emi-pulse-badge">0% EMI from {quickViewProduct.emiStartsAt}</span>
                    </div>

                    <div className="quick-view-specs-list">
                      {quickViewProduct.specs.display && <div><strong>Display:</strong> {quickViewProduct.specs.display}</div>}
                      {quickViewProduct.specs.processor && <div><strong>Processor:</strong> {quickViewProduct.specs.processor}</div>}
                      {quickViewProduct.specs.camera && <div><strong>Camera:</strong> {quickViewProduct.specs.camera}</div>}
                      {quickViewProduct.specs.battery && <div><strong>Battery:</strong> {quickViewProduct.specs.battery}</div>}
                    </div>

                    <div className="quick-view-actions">
                      <a
                        href={`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(`Hi SR Communication, I'd like to ask about ${quickViewProduct.name} (${quickViewProduct.formattedPrice}) at your Shalimar Garden store.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp-action"
                      >
                        <IconWhatsApp size={17} /> Ask on WhatsApp
                      </a>
                      <Link
                        href={`/product/${quickViewProduct.slug}`}
                        className="btn btn-outline"
                        onClick={() => setQuickViewProduct(null)}
                      >
                        Full Specs &amp; EMI →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ClientPortal>
        )}
      </div>
    </section>
  );
}

// ==========================================
// 8. INTERACTIVE 0% EMI CALCULATOR (HOME)
// ==========================================
const EMI_PRESET_PHONES = [
  { name: "iPhone 18 Pro Max", price: 164900, brand: "Apple", badge: "New" },
  { name: "iPhone 18 Pro", price: 139900, brand: "Apple", badge: "Popular" },
  { name: "Galaxy S26 Ultra", price: 134999, brand: "Samsung", badge: "Flagship" },
  { name: "iPhone 17 Pro Max", price: 149900, brand: "Apple" },
  { name: "iPhone 16", price: 69900, brand: "Apple" },
  { name: "Vivo V40 Pro", price: 49999, brand: "Vivo" },
  { name: "OnePlus 13", price: 64999, brand: "OnePlus" },
  { name: "Budget Pick", price: 19999, brand: "Smart Choice" },
];

const EMI_BANK_PARTNERS = [
  {
    id: "bajaj",
    name: "Bajaj Finserv",
    scheme: "8/0 & 10/2 Counter Scheme",
    highlight: "₹0 Downpayment Eligible",
    details: "Quick paperless approval via Bajaj EMI Card or Aadhaar OTP right at our finance desk in about 10–15 minutes.",
  },
  {
    id: "idfc",
    name: "IDFC First Bank",
    scheme: "Easy Buy 0% Plan",
    highlight: "Aadhaar + PAN Biometric",
    details: "Paperless biometric approval in store. Usually no salary slip needed for phones up to ₹1,00,000.",
  },
  {
    id: "hdfc",
    name: "HDFC Bank Cards",
    scheme: "Card No-Cost EMI",
    highlight: "Instant OTP Verification",
    details: "Works with eligible HDFC Credit & Debit cards directly on our Pine Labs / Paytm swipe terminal.",
  },
  {
    id: "tvs",
    name: "TVS Credit",
    scheme: "First-Time Buyer Plan",
    highlight: "No Past Credit History Needed",
    details: "Helpful for first-time smartphone finance buyers and young working professionals starting a credit profile.",
  },
];

export function EmiCalculator() {
  const [devicePrice, setDevicePrice] = useState(139900);
  const [priceInput, setPriceInput] = useState("139900");
  const [selectedPreset, setSelectedPreset] = useState<string | null>("iPhone 18 Pro");
  const [selectedBankId, setSelectedBankId] = useState("bajaj");
  const [downpaymentPercent, setDownpaymentPercent] = useState(0);
  const [tenureMonths, setTenureMonths] = useState(8);

  const activeBank = EMI_BANK_PARTNERS.find((b) => b.id === selectedBankId) || EMI_BANK_PARTNERS[0];

  const handlePriceSlider = (val: number) => {
    setDevicePrice(val);
    setPriceInput(String(val));
    setSelectedPreset(null);
  };

  const handlePriceInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setPriceInput(raw);
    const num = Number(raw);
    if (!isNaN(num) && num > 0) {
      setDevicePrice(Math.min(Math.max(num, 5000), 300000));
      setSelectedPreset(null);
    }
  };

  const handleSelectPreset = (preset: typeof EMI_PRESET_PHONES[0]) => {
    setDevicePrice(preset.price);
    setPriceInput(String(preset.price));
    setSelectedPreset(preset.name);
  };

  const downpaymentAmount = Math.round((devicePrice * downpaymentPercent) / 100);
  const loanAmount = Math.max(0, devicePrice - downpaymentAmount);
  const monthlyEmi = tenureMonths > 0 ? Math.round(loanAmount / tenureMonths) : 0;
  const marketInterestSaved = Math.round(loanAmount * 0.14 * (tenureMonths / 12));
  const totalPayable = downpaymentAmount + monthlyEmi * tenureMonths;

  const waMessage = `Hi SR Communication, I worked out an EMI plan on your site and wanted to check if I qualify:

Model / Budget: ₹${devicePrice.toLocaleString('en-IN')}${selectedPreset ? ` (${selectedPreset})` : ''}
Partner: ${activeBank.name} (${activeBank.scheme})
Upfront Downpayment: ₹${downpaymentAmount.toLocaleString('en-IN')} (${downpaymentPercent}%)
Tenure: ${tenureMonths} Months
Estimated Monthly EMI: ₹${monthlyEmi.toLocaleString('en-IN')}/mo
Estimated Interest Saved vs 14% APR: ₹${marketInterestSaved.toLocaleString('en-IN')}

Could I get this approved today at your Shalimar Garden store?`;

  return (
    <section className="emi-calculator-section" id="emi-calculator">
      <div className="container">
        <div className="emi-section-header">
          <span className="section-eyebrow">Showroom Finance Desk · Approved in ~15 Mins</span>
          <h2 className="calc-title">Work Out Your Monthly EMI Before You Visit</h2>
          <p className="calc-desc">
            No guesswork at the counter. Check real zero-downpayment numbers across Bajaj Finserv, IDFC First Bank, HDFC Cards, and TVS Credit right here.
          </p>
        </div>

        {/* Quick Presets Bar */}
        <div className="emi-presets-bar">
          <span className="emi-presets-label">Popular Models:</span>
          <div className="emi-presets-scroll">
            {EMI_PRESET_PHONES.map((p) => {
              const isSelected = selectedPreset === p.name || devicePrice === p.price;
              return (
                <button
                  key={p.name}
                  onClick={() => handleSelectPreset(p)}
                  className={`emi-preset-pill ${isSelected ? 'active' : ''}`}
                  type="button"
                >
                  <span className="preset-name">{p.name}</span>
                  <span className="preset-price">₹{p.price.toLocaleString('en-IN')}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="emi-calc-wrapper emi-calc-wrapper-v2">
          <div className="emi-calc-left">
            <div className="calc-control-group">
              <div className="calc-slider-header">
                <label htmlFor="device-price-input">Phone Price / Budget (₹):</label>
                <div className="calc-price-input-wrap">
                  <span className="currency-prefix">₹</span>
                  <input
                    id="device-price-input"
                    type="text"
                    value={priceInput}
                    onChange={handlePriceInput}
                    className="calc-direct-number-input"
                    aria-label="Direct device price input"
                  />
                </div>
              </div>
              <input
                type="range"
                min="10000"
                max="200000"
                step="1000"
                value={devicePrice}
                onChange={(e) => handlePriceSlider(Number(e.target.value))}
                className="calc-range-slider"
                aria-label="Device price slider"
              />
              <div className="slider-minmax-labels">
                <span>₹10,000</span>
                <span>₹1,00,000</span>
                <span>₹2,00,000+</span>
              </div>
            </div>

            <div className="calc-control-group">
              <label>Choose Finance Partner Desk:</label>
              <div className="calc-bank-tabs-grid">
                {EMI_BANK_PARTNERS.map((bank) => {
                  const isSelected = selectedBankId === bank.id;
                  return (
                    <button
                      key={bank.id}
                      type="button"
                      onClick={() => setSelectedBankId(bank.id)}
                      className={`calc-bank-tab-card ${isSelected ? 'active' : ''}`}
                    >
                      <div className="bank-tab-top">
                        <span className="bank-tab-icon"><IconBank size={16} /></span>
                        <strong className="bank-tab-name">{bank.name}</strong>
                      </div>
                      <span className="bank-tab-scheme">{bank.scheme}</span>
                      <span className="bank-tab-highlight">{bank.highlight}</span>
                    </button>
                  );
                })}
              </div>
              <div className="active-bank-info-note">
                <strong>{activeBank.name}:</strong> {activeBank.details}
              </div>
            </div>

            <div className="calc-control-group">
              <div className="calc-group-title-row">
                <label>Downpayment Paid Today at Counter:</label>
                <span className="dp-calculated-tag">
                  {downpaymentPercent === 0 ? "₹0 Upfront" : `₹${downpaymentAmount.toLocaleString('en-IN')}`}
                </span>
              </div>
              <div className="calc-btn-group">
                {[
                  { pct: 0, label: "0% Downpayment" },
                  { pct: 15, label: "15% Down" },
                  { pct: 25, label: "25% Down" },
                  { pct: 33, label: "33% Down" },
                  { pct: 50, label: "50% Down" },
                ].map((item) => (
                  <button
                    key={item.pct}
                    type="button"
                    onClick={() => setDownpaymentPercent(item.pct)}
                    className={`calc-btn ${downpaymentPercent === item.pct ? 'active' : ''}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-control-group">
              <label>Monthly Installment Tenure:</label>
              <div className="calc-btn-group">
                {[3, 6, 8, 9, 10, 12, 18, 24].map((m) => {
                  const approxPerMonth = m > 0 ? Math.round(loanAmount / m) : 0;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTenureMonths(m)}
                      className={`calc-btn calc-tenure-btn ${tenureMonths === m ? 'active' : ''}`}
                    >
                      <span className="tenure-months">{m} Mo</span>
                      <span className="tenure-preview-emi">~₹{approxPerMonth.toLocaleString('en-IN')}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="emi-doc-checklist-box">
              <h4 className="checklist-heading">
                <IconFileText size={16} /> What to Bring to the Counter:
              </h4>
              <div className="checklist-items">
                <span className="doc-pill"><IconCheck size={13} /> Aadhaar (OTP phone handy)</span>
                <span className="doc-pill"><IconCheck size={13} /> Original PAN Card</span>
                <span className="doc-pill"><IconCheck size={13} /> Bank Debit Card / NetBanking</span>
                <span className="doc-pill"><IconCheck size={13} /> Age 18+</span>
              </div>
            </div>
          </div>

          <div className="emi-calc-right">
            <div className="emi-summary-card emi-summary-card-v2">
              <div className="emi-summary-top">
                <div className="emi-bank-badge">
                  <span className="bank-logo-icon"><IconBank size={20} /></span>
                  <div>
                    <span className="partner-verified-label">SELECTED PARTNER</span>
                    <strong className="partner-active-title">{activeBank.name}</strong>
                  </div>
                </div>
                <span className="instant-badge">~15 Min Spot Check</span>
              </div>

              <div className="monthly-emi-highlight monthly-emi-highlight-v2">
                <span className="emi-result-label">Estimated Monthly Installment</span>
                <div className="emi-big-number">
                  ₹{monthlyEmi.toLocaleString('en-IN')}
                  <span className="per-m">/mo</span>
                </div>
                <div className="zero-interest-pills-row">
                  <span className="zero-interest-pill">0% Extra Interest</span>
                  <span className="zero-pf-pill">Same Total as Cash Price</span>
                </div>
              </div>

              <div className="emi-breakdown-details emi-breakdown-details-v2">
                <div className="calc-data-row">
                  <span className="data-row-label">Device Value</span>
                  <strong className="data-row-val">₹{devicePrice.toLocaleString('en-IN')}</strong>
                </div>

                <div className="calc-data-row">
                  <span className="data-row-label">Paid Today ({downpaymentPercent}%)</span>
                  <strong className="data-row-val text-accent">
                    {downpaymentAmount === 0 ? "₹0 (Walk out today)" : `₹${downpaymentAmount.toLocaleString('en-IN')}`}
                  </strong>
                </div>

                <div className="calc-data-row">
                  <span className="data-row-label">Loan Financed</span>
                  <strong className="data-row-val">₹{loanAmount.toLocaleString('en-IN')}</strong>
                </div>

                <div className="calc-data-row">
                  <span className="data-row-label">Installments</span>
                  <strong className="data-row-val">{tenureMonths} Monthly Payments</strong>
                </div>

                <div className="calc-data-row">
                  <span className="data-row-label">Interest Charged</span>
                  <strong className="data-row-val text-green">0% (Brand Subvented)</strong>
                </div>

                <div className="calc-data-row highlight-savings-row">
                  <span className="data-row-label">Typical Interest Saved (vs 14% p.a.)</span>
                  <strong className="data-row-val text-highlight-savings">
                    ₹{marketInterestSaved.toLocaleString('en-IN')} saved
                  </strong>
                </div>

                <div className="calc-data-row net-total-row">
                  <span className="data-row-label">Total Paid Over {tenureMonths} Months</span>
                  <strong className="data-row-val">₹{totalPayable.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              <div className="emi-action-buttons">
                <a
                  href={`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(waMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp-full btn-emi-whatsapp"
                >
                  <IconWhatsApp size={18} /> Check My 0% EMI Eligibility on WhatsApp
                </a>

                <div className="emi-secondary-links">
                  <a href={`tel:${STORE_PHONE}`} className="btn-call-desk">
                    <IconPhone size={14} /> Call Finance Desk (+91 97174 59671)
                  </a>
                  <Link href="/store" className="btn-visit-showroom-link">
                    <IconMapPin size={14} /> Store Map →
                  </Link>
                </div>
              </div>

              <p className="emi-disclaimer">
                *Subject to partner KYC &amp; bank approval at the counter. Stop by SR Communication in Shalimar Garden Ext-2 for a quick 15-minute eligibility check.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 9. HERO FLAGSHIP SHOWCASE SWITCHER
// ==========================================
export function HeroShowcaseSwitcher() {
  const showcasePhones = [
    {
      name: "iPhone 18 Pro Max",
      brand: "Apple",
      shortLabel: "iPhone 18",
      price: "₹1,64,900",
      emi: "₹13,742/mo",
      tagline: "A20 Pro (2nm) · Under-Display Face ID · 10x Periscope",
      image: "/products/apple-iphone-18-pro-max-v2.png",
      slug: "apple-iphone-18-pro-max",
    },
    {
      name: "Galaxy S27 Ultra 5G",
      brand: "Samsung",
      shortLabel: "Galaxy S27",
      price: "₹1,54,999",
      emi: "₹12,917/mo",
      tagline: "Snapdragon 8 Gen 6 · 300MP Zoom · Titanium Frame",
      image: "/products/samsung-galaxy-s27-ultra.jpg",
      slug: "samsung-galaxy-s27-ultra",
    },
    {
      name: "iPhone 17 Pro Max",
      brand: "Apple",
      shortLabel: "iPhone 17",
      price: "₹1,49,900",
      emi: "₹12,492/mo",
      tagline: "A19 Pro · Triple 48MP Fusion · 12GB RAM",
      image: "/products/apple-iphone-17-pro-max.png",
      slug: "apple-iphone-17-pro-max",
    },
    {
      name: "Galaxy S26 Ultra 5G",
      brand: "Samsung",
      shortLabel: "Galaxy S26",
      price: "₹1,39,999",
      emi: "₹11,667/mo",
      tagline: "Snapdragon 8 Gen 5 · 200MP ISOCELL · Built-in S-Pen",
      image: "/products/samsung-galaxy-s26-ultra-v2.png",
      slug: "samsung-galaxy-s26-ultra",
    }
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const current = showcasePhones[activeIdx];

  return (
    <div className="hero-interactive-showcase">
      <div className="showcase-switcher-tabs">
        {showcasePhones.map((phone, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className={`showcase-tab ${activeIdx === idx ? 'active' : ''}`}
          >
            {phone.shortLabel}
          </button>
        ))}
      </div>

      <div className="hero-visual-container">
        <div className="hero-floating-badge">
          <strong>0% DOWNPAYMENT</strong>
          <span>From {current.emi}</span>
        </div>

        <div className="hero-phone-render">
          <Image
            src={current.image}
            alt={current.name}
            fill
            priority
            style={{ objectFit: 'contain' }}
            sizes="(max-width: 768px) 100vw, 480px"
          />
        </div>

        <div className="hero-phone-caption">
          <h4>{current.name}</h4>
          <p>{current.tagline}</p>
          <div className="hero-caption-actions">
            <span className="hero-caption-price">{current.price}</span>
            <Link href={`/product/${current.slug}`} className="btn-hero-explore">
              See specs &amp; colors →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 9.5. HOME COUNTER Q&A ACCORDION
// ==========================================
export function HomeFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const counterFaqs = [
    {
      q: "Where exactly in Shalimar Garden is SR Communication?",
      a: "We are at Ug-1, S/14 Shalimar Garden Extension-2, Sahibabad, Ghaziabad (right near S.M. Mall and Shiva Chowk, about 5 minutes by e-rickshaw from Major Mohit Sharma Rajendra Nagar Metro Station). We stay open all 7 days from 10:00 AM to 9:30 PM."
    },
    {
      q: "How does 0% downpayment EMI actually work at the shop?",
      a: "Carry your Aadhaar Card (with mobile OTP working), PAN Card, and Debit Card or NetBanking. We run your check directly with Bajaj Finserv, IDFC First Bank, HDFC, or TVS Credit right at the counter — approval usually takes 10 to 15 minutes with zero hidden interest."
    },
    {
      q: "Can I unbox my new phone myself before paying the full amount?",
      a: "Always. Every Apple, Samsung, Vivo, OnePlus, and Nothing unit we keep is factory-sealed Indian stock. We inspect the box seal together at our glass counter, verify serial numbers, cut your official GST invoice, and help set it up right there."
    },
    {
      q: "Do you transfer my WhatsApp chats and photos from my old phone?",
      a: "Yes — at zero extra charge. Whether you're moving from an Android phone to an iPhone or vice versa, sit down for a cup of tea while our team moves your contacts, gallery, and WhatsApp history safely, and fits a complimentary screen guard and back cover."
    },
    {
      q: "What condition does my old phone need to be in for exchange?",
      a: "Bring whatever phone you are upgrading from. Even if the battery has aged or the back glass has scratches, we inspect it in 5 minutes at the counter and deduct a fair trade-in amount straight off your new phone bill or EMI downpayment."
    }
  ];

  return (
    <div className="home-faq-accordion-list">
      {counterFaqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className={`home-faq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="home-faq-trigger"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <span className="home-faq-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="home-faq-body">
                <p>{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Newsletter placeholder for layout footer
export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <div className="newsletter-box">
      {subscribed ? (
        <div style={{ color: '#4ade80', fontWeight: 600, fontSize: '0.88rem' }}>
          ✓ Noted! We&apos;ll share new flagship arrivals and festive price drops.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="footer-newsletter-form">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email or number"
            required
            className="footer-newsletter-input"
          />
          <button type="submit" className="btn btn-primary footer-newsletter-btn">
            Notify Me
          </button>
        </form>
      )}
    </div>
  );
}

// ==========================================
// 10. SHOWROOM VIP CONTACT INQUIRY FORM
// ==========================================
export function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [device, setDevice] = useState('iPhone 18 Pro Max');
  const [service, setService] = useState('0% Downpayment EMI');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const message = `Hi SR Communication, here is my inquiry from your Contact page:\n\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Looking For: ${device}\n` +
      `• Help Needed: ${service}\n` +
      (notes ? `• Note: ${notes}\n` : '') +
      `\nPlease let me know stock status, today's showroom rate, and 0% EMI details.`;

    const url = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="contact-form-card">
      <div className="contact-form-header">
        <span className="contact-form-tag">HOLD STOCK OR ASK FOR A RATE</span>
        <h3 className="contact-form-title">Send a Quick Note to the Counter</h3>
        <p className="contact-form-sub">
          Tell us which phone or storage variant you have in mind. Your message opens straight in WhatsApp with our Shalimar Garden counter.
        </p>
      </div>

      {submitted ? (
        <div className="contact-success-banner">
          <div className="success-icon"><IconCheck size={32} /></div>
          <h4>Opening WhatsApp Desk</h4>
          <p>
            Your note has been formatted for our showroom managers. We respond promptly every day between 10:00 AM and 9:30 PM.
          </p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setNotes('');
            }}
          >
            Write Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-actual-form">
          <div className="form-row-two-col">
            <div className="form-field-group">
              <label htmlFor="contact-name">Your Name *</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="contact-input"
              />
            </div>
            <div className="form-field-group">
              <label htmlFor="contact-phone">Mobile / WhatsApp Number *</label>
              <input
                id="contact-phone"
                type="tel"
                required
                placeholder="e.g. 98110XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="contact-input"
              />
            </div>
          </div>

          <div className="form-row-two-col">
            <div className="form-field-group">
              <label htmlFor="contact-device">Model You&apos;re Looking At:</label>
              <select
                id="contact-device"
                value={device}
                onChange={(e) => setDevice(e.target.value)}
                className="contact-select"
              >
                <option value="iPhone 18 Pro Max">Apple iPhone 18 Pro Max</option>
                <option value="iPhone 18 Pro">Apple iPhone 18 Pro</option>
                <option value="iPhone 17 Pro Max">Apple iPhone 17 Pro Max</option>
                <option value="iPhone 17 Air">Apple iPhone 17 Air</option>
                <option value="iPhone 16 Series">Apple iPhone 16 / 16 Plus / 16 Pro</option>
                <option value="Samsung Galaxy S26 Ultra">Samsung Galaxy S26 Ultra</option>
                <option value="Samsung Galaxy S25 Series">Samsung Galaxy S25 / S25+ / S25 Ultra</option>
                <option value="Vivo V40 / X200 Series">Vivo V40 Pro / X100 Pro</option>
                <option value="OnePlus 13 / 12 Series">OnePlus 12 / 12R / Nord 4</option>
                <option value="Nothing Phone Series">Nothing Phone (2) / Phone (2a)</option>
                <option value="Smartwatch / Audio / Accessories">Smartwatches &amp; Earbuds</option>
                <option value="Other / General Query">Other Device / General Query</option>
              </select>
            </div>

            <div className="form-field-group">
              <label htmlFor="contact-service">What You Need Help With:</label>
              <select
                id="contact-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="contact-select"
              >
                <option value="0% Downpayment EMI">0% Downpayment EMI Check</option>
                <option value="New Sealed Phone Purchase">Sealed Box Price &amp; Color Check</option>
                <option value="Old Smartphone Exchange / Valuation">Old Phone Exchange Quote</option>
                <option value="Accessories, Case & Tempered Glass">Accessories &amp; Tempered Glass</option>
                <option value="Showroom Demo & Consultation">Visit for Hands-On Demo</option>
              </select>
            </div>
          </div>

          <div className="form-field-group">
            <label htmlFor="contact-notes">Preferred Storage, Color or Question (Optional):</label>
            <textarea
              id="contact-notes"
              rows={3}
              placeholder="e.g. Looking for 256GB Space Titanium, planning to drop by around 6 PM."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="contact-textarea"
            />
          </div>

          <div className="form-action-row">
            <button type="submit" className="btn btn-whatsapp-full btn-contact-submit">
              <IconWhatsApp size={18} /> Send to Showroom WhatsApp
            </button>
            <span className="contact-form-guarantee">
              Goes straight to our Shalimar Garden counter team — no automated bots.
            </span>
          </div>
        </form>
      )}
    </div>
  );
}

// ==========================================
// 11. CONTACT FREQUENTLY ASKED QUESTIONS
// ==========================================
export function ContactFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Can I get 0% EMI approved on the spot at your Shalimar Garden store?",
      a: "Yes. Bajaj Finserv, IDFC First Bank, and HDFC card terminals are set up right at our counter. Carry your Aadhaar Card (with mobile OTP working) and PAN Card — approval usually wraps up in 10 to 15 minutes so you leave with the phone the same visit."
    },
    {
      q: "How do you price my old phone during an exchange?",
      a: "Bring your existing device to the counter. Our team runs a quick 5-minute check on the display, frame, cameras, and battery health and gives you an honest trade-in quote on the spot, deducted directly from your new phone bill."
    },
    {
      q: "Are boxes factory-sealed with genuine Indian manufacturer warranty?",
      a: "Every single unit sold at SR Communication is sealed Indian retail stock, unboxed in front of you with a full GST tax invoice. Warranty applies across every authorized Apple, Samsung, Vivo, OnePlus, or Nothing service center in India."
    },
    {
      q: "Can I confirm a color or storage variant before driving over?",
      a: "Of course. Call +91 97174 59671 or send the form above via WhatsApp. We'll check our shelf immediately and set that color aside for you the same day."
    },
    {
      q: "Will your team move my WhatsApp chats and contacts to the new phone?",
      a: "Yes, free of charge. Whether you switch Android to iPhone or upgrade within the same brand, we transfer contacts, photos, and WhatsApp chats cleanly while you wait, and fit a complimentary glass guard."
    }
  ];

  return (
    <div className="contact-faq-section">
      <div className="contact-faq-header">
        <span className="section-eyebrow">BEFORE YOU VISIT</span>
        <h3 className="section-title">Common Questions at Our Counter</h3>
        <p className="faq-subtitle">Quick, straight answers from our Shalimar Garden store team.</p>
      </div>
      <div className="faq-list">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className={`faq-card ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="faq-question-btn"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
              >
                <span className="faq-q-text">{item.q}</span>
                <span className="faq-chevron">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <div className="faq-answer-content">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
