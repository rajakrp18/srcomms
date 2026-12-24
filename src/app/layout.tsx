import type { Metadata } from "next";
import "./globals.css";
import { NavIcons, NewsletterForm } from "@/components/InteractiveElements";
import {
  IconShieldCheck,
  IconCreditCard,
  IconStore,
  IconGift,
  IconMapPin,
  IconPhone,
  IconMail,
  IconWhatsApp,
} from "@/components/StoreIcons";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  metadataBase: new URL('https://srcommunication.in'),
  title: {
    default: "SR Communication | #1 Mobile Store & 0% EMI in Shalimar Garden, Ghaziabad",
    template: "%s | SR Communication"
  },
  description: "SR Communication is Shalimar Garden & Sahibabad's authorized store for Apple iPhone 18/17, Samsung Galaxy S27/S26, Vivo, OnePlus & Nothing. 0% Downpayment paperless EMI via Bajaj Finserv & IDFC, genuine sealed warranty & instant store pickup.",
  keywords: [
    "SR Communication",
    "SR Communication Shalimar Garden",
    "SR Communication Sahibabad",
    "mobile store Shalimar Garden",
    "mobile shop near me Shalimar Garden",
    "buy iPhone 18 Pro Max Shalimar Garden",
    "iPhone 18 Pro Max price Ghaziabad",
    "buy iPhone 17 Pro Max Sahibabad",
    "iPhone 17 Air price in India",
    "Samsung Galaxy S27 Ultra store Ghaziabad",
    "Samsung Galaxy S26 Ultra Shalimar Garden",
    "0% EMI mobile shop Shalimar Garden",
    "0 downpayment mobile store Sahibabad",
    "Bajaj Finserv mobile store Shalimar Garden",
    "IDFC First Bank mobile EMI Ghaziabad",
    "old phone exchange bonus Shalimar Garden",
    "best smartphone showroom Sahibabad",
    "Apple authorized store Shalimar Garden",
    "Samsung smart cafe Sahibabad",
    "OnePlus phone dealer Ghaziabad",
    "Vivo phone store Shalimar Garden Ext 2"
  ],
  authors: [{ name: "SR Communication", url: "https://srcommunication.in" }],
  creator: "SR Communication",
  publisher: "SR Communication",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: 'https://srcommunication.in',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "SR Communication | #1 Mobile Store & 0% EMI in Shalimar Garden, Ghaziabad",
    description: "Authorized retail store for iPhone 18/17, Galaxy S27/S26, Vivo, OnePlus. 0% Downpayment EMI, genuine brand warranty & same-day pickup.",
    url: 'https://srcommunication.in',
    siteName: 'SR Communication',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/favicon.png',
        width: 512,
        height: 512,
        alt: 'SR Communication Mobile Showroom Shalimar Garden',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "SR Communication | Mobile Store in Shalimar Garden",
    description: "Latest smartphones with 0% Downpayment EMI in Shalimar Garden, Ghaziabad.",
    images: ['/favicon.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const storeJsonLd = {
    "@context": "https://schema.org",
    "@type": "MobilePhoneStore",
    "@id": "https://srcommunication.in/#store",
    "name": "SR Communication",
    "alternateName": [
      "SR Communication Shalimar Garden",
      "SR Mobile Store Sahibabad",
      "SR Coms Ghaziabad"
    ],
    "image": "https://srcommunication.in/favicon.png",
    "url": "https://srcommunication.in",
    "telephone": "+919717459671",
    "priceRange": "₹₹ - ₹₹₹₹",
    "currenciesAccepted": "INR",
    "paymentAccepted": [
      "Cash",
      "Credit Card",
      "Debit Card",
      "UPI",
      "Bajaj Finserv EMI",
      "IDFC First Bank EMI",
      "HDFC EMI",
      "ICICI EMI"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ug-1, S/14 Shalimar Garden Extension-2",
      "addressLocality": "Sahibabad, Ghaziabad",
      "postalCode": "201005",
      "addressRegion": "Uttar Pradesh",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.6947,
      "longitude": 77.3481
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "10:00",
        "closes": "21:30"
      }
    ],
    "areaServed": [
      { "@type": "Place", "name": "Shalimar Garden" },
      { "@type": "Place", "name": "Sahibabad" },
      { "@type": "Place", "name": "Ghaziabad" },
      { "@type": "Place", "name": "Rajendra Nagar" },
      { "@type": "Place", "name": "Dilshad Garden" },
      { "@type": "Place", "name": "Anand Vihar" },
      { "@type": "Place", "name": "Delhi NCR" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Smartphone & Electronics Catalog",
      "itemListElement": [
        { "@type": "OfferCatalog", "name": "Apple iPhones" },
        { "@type": "OfferCatalog", "name": "Samsung Galaxy Smartphones" },
        { "@type": "OfferCatalog", "name": "Vivo Smartphones" },
        { "@type": "OfferCatalog", "name": "OnePlus Smartphones" },
        { "@type": "OfferCatalog", "name": "Nothing Phones" },
        { "@type": "OfferCatalog", "name": "Audio & Earbuds" },
        { "@type": "OfferCatalog", "name": "Smartwatches & Tablets" }
      ]
    }
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://srcommunication.in/#website",
    "url": "https://srcommunication.in",
    "name": "SR Communication",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://srcommunication.in/?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>
        {/* Quiet Neighborhood Showroom Strip */}
        <div className="top-banner">
          <span>
            Ug-1, S/14 Shalimar Garden Ext-2, Sahibabad &nbsp;·&nbsp; Open Daily 10:00 AM – 9:30 PM &nbsp;·&nbsp;{' '}
            <a href="tel:+919717459671" className="top-banner-phone">+91 97174 59671</a>
          </span>
          <Link href="/store" className="top-banner-btn">
            Store Directions →
          </Link>
        </div>

        {/* Main Sticky Navbar */}
        <nav className="navbar">
          <div className="container navbar-container">
            <Link href="/" className="navbar-brand-link">
              <Image
                src="/favicon.png"
                alt="SR Communication Logo"
                width={40}
                height={40}
                className="navbar-logo-image"
              />
              <span className="navbar-brand-text">
                <span className="brand-primary-text">SR</span> <span className="brand-accent-text">Communication</span>
              </span>
            </Link>

            <div className="nav-links">
              <Link href="/#catalog" className="nav-link-item">Stock &amp; Prices</Link>
              <Link href="/#emi-calculator" className="nav-link-item">0% EMI Planner</Link>
              <Link href="/#deals" className="nav-link-item">Phone Exchange</Link>
              <Link href="/about" className="nav-link-item">Our Story</Link>
              <Link href="/store" className="nav-link-item">Showroom</Link>
              <Link href="/contact" className="nav-contact-pill">Contact Us</Link>
            </div>

            <NavIcons />
          </div>
        </nav>

        {/* Page Content */}
        <main className="main-content-wrap">{children}</main>

        {/* Global Warm Charcoal Footer */}
        <footer className="footer" id="contact">
          {/* Pre-footer Showroom Promises */}
          <div className="footer-pre-strip">
            <div className="container">
              <div className="footer-trust-grid">
                <div className="footer-trust-item">
                  <span className="footer-trust-icon"><IconShieldCheck size={22} /></span>
                  <div>
                    <h5>Unboxed in Front of You</h5>
                    <p>Factory-sealed Indian units with proper GST tax invoice</p>
                  </div>
                </div>
                <div className="footer-trust-item">
                  <span className="footer-trust-icon"><IconCreditCard size={22} /></span>
                  <div>
                    <h5>15-Min Counter 0% EMI</h5>
                    <p>Bajaj Finserv, IDFC First &amp; HDFC processed on the spot</p>
                  </div>
                </div>
                <div className="footer-trust-item">
                  <span className="footer-trust-icon"><IconStore size={22} /></span>
                  <div>
                    <h5>Same-Day Counter Pickup</h5>
                    <p>Hold your favorite color on WhatsApp before coming over</p>
                  </div>
                </div>
                <div className="footer-trust-item">
                  <span className="footer-trust-icon"><IconGift size={22} /></span>
                  <div>
                    <h5>Complimentary Data Setup</h5>
                    <p>Free WhatsApp chat transfer, tempered glass &amp; cover</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="footer-grid">
              {/* Col 1: Store Brand & Info */}
              <div className="footer-brand-col">
                <Link href="/" className="footer-brand-link">
                  <Image
                    src="/favicon.png"
                    alt="SR Communication Logo"
                    width={40}
                    height={40}
                    className="footer-logo-image"
                  />
                  <span className="footer-brand-text">
                    SR <span className="brand-footer-accent">Communication</span>
                  </span>
                </Link>

                <p className="footer-brand-desc">
                  Family-run authorized mobile &amp; accessories showroom in Shalimar Garden since 2011. Honest prices, official warranty, and zero-pressure advice.
                </p>

                <div className="footer-store-meta">
                  <div className="store-meta-line">
                    <span className="meta-dot"><IconMapPin size={15} /></span>
                    <span>Ug-1, S/14 Shalimar Garden Ext-2, Sahibabad, Ghaziabad, UP 201005</span>
                  </div>
                  <div className="store-meta-line">
                    <span className="meta-dot"><IconPhone size={15} /></span>
                    <span>
                      <a href="tel:+919717459671"><strong>+91 97174 59671</strong></a> / <a href="tel:+919958143420">+91 99581 43420</a>
                    </span>
                  </div>
                  <div className="store-meta-line">
                    <span className="meta-dot"><IconMail size={15} /></span>
                    <span>srcommunication98@gmail.com</span>
                  </div>
                </div>

                <div className="footer-hours-badge">
                  <span className="live-status-dot"></span>
                  <span>Showroom Open: <strong>10:00 AM – 9:30 PM (All 7 Days)</strong></span>
                </div>
              </div>

              {/* Col 2: Categories */}
              <div className="footer-links-col">
                <h4 className="footer-col-title">CATEGORIES</h4>
                <ul className="footer-nav-list">
                  <li><Link href="/#catalog">Smartphones</Link></li>
                  <li><Link href="/#catalog">Audio &amp; Earbuds</Link></li>
                  <li><Link href="/#catalog">Smartwatches</Link></li>
                  <li><Link href="/#catalog">Tablets &amp; iPads</Link></li>
                  <li><Link href="/#catalog">Fast Chargers &amp; Adapters</Link></li>
                  <li><Link href="/#catalog">Power Banks &amp; MagSafe</Link></li>
                </ul>
              </div>

              {/* Col 3: Brands */}
              <div className="footer-links-col">
                <h4 className="footer-col-title">BRANDS WE CARRY</h4>
                <ul className="footer-nav-list">
                  <li><Link href="/#catalog">Apple iPhone</Link></li>
                  <li><Link href="/#catalog">Samsung Galaxy</Link></li>
                  <li><Link href="/#catalog">Vivo Series</Link></li>
                  <li><Link href="/#catalog">OnePlus</Link></li>
                  <li><Link href="/#catalog">Nothing Phone</Link></li>
                  <li><Link href="/#catalog">Xiaomi &amp; Redmi</Link></li>
                  <li><Link href="/#catalog">Realme GT</Link></li>
                  <li><Link href="/#catalog">Oppo Reno</Link></li>
                </ul>
              </div>

              {/* Col 4: Store & Support */}
              <div className="footer-links-col">
                <h4 className="footer-col-title">STORE &amp; HELP</h4>
                <ul className="footer-nav-list">
                  <li><Link href="/#emi-calculator">0% EMI Planner</Link></li>
                  <li><Link href="/#deals">Old Phone Exchange</Link></li>
                  <li><Link href="/store">Showroom Map &amp; Metro</Link></li>
                  <li><Link href="/about">About Sanjeev &amp; Ajit</Link></li>
                  <li><Link href="/contact">Contact &amp; Helpline</Link></li>
                  <li>
                    <a
                      href="https://wa.me/919717459671?text=Hi%20SR%20Communication,%20I%20wanted%20to%20check%20a%20smartphone%20price%20today."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-wa-link"
                    >
                      <IconWhatsApp size={15} /> WhatsApp Desk
                    </a>
                  </li>
                </ul>
              </div>

              {/* Col 5: Launch Updates */}
              <div className="footer-links-col footer-newsletter-col">
                <h4 className="footer-col-title">LAUNCH &amp; PRICE ALERTS</h4>
                <p className="footer-news-desc">
                  Leave your email or number if you want a note when new models arrive or festive cashbacks go live.
                </p>
                <NewsletterForm />

                <div className="footer-action-pills">
                  <a
                    href="https://www.google.com/maps/dir//SR+COMMUNICATION,+Shop+No,+S.M.+Mall,+Block+B,+Shalimar+Garden,+Sahibabad,+Ghaziabad,+Uttar+Pradesh+201005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-action-pill"
                  >
                    <IconMapPin size={14} /> Get Directions
                  </a>
                  <a href="tel:+919717459671" className="footer-action-pill">
                    <IconPhone size={14} /> Call Counter
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-partner-strip">
              <span className="partner-label">In-Store Finance &amp; Payment Desks:</span>
              <div className="partner-badges-wrap">
                <span className="partner-chip">Bajaj Finserv</span>
                <span className="partner-chip">IDFC First Bank</span>
                <span className="partner-chip">HDFC Bank</span>
                <span className="partner-chip">ICICI Bank</span>
                <span className="partner-chip">UPI (GPay / PhonePe / Paytm)</span>
                <span className="partner-chip">Credit &amp; Debit Cards</span>
              </div>
            </div>

            <div className="footer-disclaimer-strip">
              <div className="disclaimer-title-row">
                <span className="disclaimer-heading">PRICE &amp; STOCK NOTE:</span>
              </div>
              <p className="disclaimer-text">
                Prices and stock levels listed here are regularly updated for reference. Final in-store rates can reflect daily manufacturer price revisions, bank card cashback schemes, and exchange bonuses verified directly at the SR Communication counter during billing.
              </p>
            </div>

            <div className="footer-bottom">
              <div className="footer-copyright">
                © {new Date().getFullYear()} <strong>SR Communication</strong> · GSTIN: 09AKEPJ4696D1ZZ · Shalimar Garden Ext-2, Ghaziabad.
              </div>
              <div className="footer-legal-links">
                <Link href="/privacy">Privacy Policy</Link>
                <span className="separator">·</span>
                <Link href="/terms">Terms &amp; Conditions</Link>
                <span className="separator">·</span>
                <Link href="/about">About Us</Link>
                <span className="separator">·</span>
                <Link href="/contact">Contact</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
