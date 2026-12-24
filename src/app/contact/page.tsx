import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm, ContactFaqAccordion } from "@/components/InteractiveElements";
import {
  IconMapPin,
  IconPhone,
  IconWhatsApp,
  IconStore,
  IconTrain,
  IconCar,
  IconClock,
  IconShieldCheck,
  IconSwap,
  IconCreditCard,
} from "@/components/StoreIcons";

export const metadata: Metadata = {
  title: "Contact Us & Showroom Location | SR Communication Shalimar Garden",
  description: "Visit SR Communication at Shalimar Garden Ext-2, Sahibabad. Call +91 97174 59671 for 0% EMI financing, stock reservations, and old phone exchange deals. Open 7 days 10 AM to 9:30 PM.",
  alternates: {
    canonical: "https://srcommunication.in/contact",
  },
  openGraph: {
    title: "Contact SR Communication | Mobile Showroom in Shalimar Garden",
    description: "Visit our showroom at Ug-1, S/14 Shalimar Garden Ext-2, Sahibabad, Ghaziabad. Instant 0% EMI, genuine brand warranty.",
    url: "https://srcommunication.in/contact",
  },
};

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "MobilePhoneStore",
      "name": "SR Communication",
      "telephone": "+919717459671",
      "email": "srcommunication98@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Ug-1, S/14 Shalimar Garden Extension-2",
        "addressLocality": "Sahibabad, Ghaziabad",
        "postalCode": "201005",
        "addressRegion": "Uttar Pradesh",
        "addressCountry": "IN",
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "10:00",
        "closes": "21:30",
      },
    },
  };

  return (
    <div className="contact-page-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <div className="container">
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Contact Us</span>
        </nav>

        <div className="contact-hero-section">
          <span className="contact-hero-badge">
            <span className="live-dot-pulse"></span> SHALIMAR GARDEN EXT-2 · OPEN ALL 7 DAYS
          </span>
          <h1 className="contact-hero-title">Talk to Us or Drop by the Showroom</h1>
          <p className="contact-hero-subtitle">
            Want to confirm a specific storage color before visiting, ask for today&apos;s best counter rate, or verify your 0% EMI paperwork? Call us directly or send a quick WhatsApp note.
          </p>
        </div>

        {/* Balanced 2x2 Cards Grid */}
        <div className="contact-cards-grid">
          {/* Card 1: Visit Showroom */}
          <div className="contact-card">
            <div className="contact-card-header">
              <div className="contact-card-icon-wrap icon-visit"><IconMapPin size={24} /></div>
              <div>
                <span className="contact-card-eyebrow">SHOWROOM COUNTER</span>
                <h3 className="contact-card-title">Visit Us in Shalimar Garden</h3>
              </div>
            </div>

            <p className="contact-card-sub">
              Compare display phones side by side and unbox sealed units right at the counter:
            </p>

            <div className="contact-card-address-box">
              <strong className="store-name">SR COMMUNICATION</strong>
              <span className="store-street">Ug-1, S/14 Shalimar Garden Ext-2</span>
              <span className="store-city">Sahibabad, Ghaziabad, Uttar Pradesh 201005</span>
            </div>

            <div className="contact-badges-row">
              <span className="contact-badge-pill">Near S.M. Mall &amp; Shiva Chowk</span>
              <span className="contact-badge-pill">5 mins from Major Mohit Sharma Metro</span>
              <span className="contact-badge-pill">Customer parking outside showroom</span>
            </div>

            <div className="contact-card-btn-wrap">
              <a
                href="https://www.google.com/maps/dir//SR+COMMUNICATION,+Shop+No,+S.M.+Mall,+Block+B,+Shalimar+Garden,+Sahibabad,+Ghaziabad,+Uttar+Pradesh+201005"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline contact-card-btn"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>

          {/* Card 2: Phone Helplines */}
          <div className="contact-card">
            <div className="contact-card-header">
              <div className="contact-card-icon-wrap icon-call"><IconPhone size={24} /></div>
              <div>
                <span className="contact-card-eyebrow">DIRECT PHONES</span>
                <h3 className="contact-card-title">Call the Counter</h3>
              </div>
            </div>

            <p className="contact-card-sub">
              Speak directly with Sanjeev, Ajit, or our store executives for live stock &amp; rate checks:
            </p>

            <div className="contact-phone-grid">
              <a href="tel:+919717459671" className="contact-phone-tile">
                <div className="phone-tile-info">
                  <span className="phone-tile-number">+91 97174 59671</span>
                  <span className="phone-tile-role">Sales, Bookings &amp; 0% EMI Desk</span>
                </div>
                <span className="phone-tile-action">Call Desk</span>
              </a>

              <a href="tel:+919958143420" className="contact-phone-tile">
                <div className="phone-tile-info">
                  <span className="phone-tile-number">+91 99581 43420</span>
                  <span className="phone-tile-role">Store Operations &amp; Color Availability</span>
                </div>
                <span className="phone-tile-action">Call Ops</span>
              </a>

              <a href="tel:01202630317" className="contact-phone-tile">
                <div className="phone-tile-info">
                  <span className="phone-tile-number">0120 2630317</span>
                  <span className="phone-tile-role">Showroom Landline Desk</span>
                </div>
                <span className="phone-tile-action">Landline</span>
              </a>
            </div>

            <div className="contact-card-btn-wrap">
              <a href="tel:+919717459671" className="btn btn-primary contact-card-btn">
                Call Showroom (+91 97174 59671)
              </a>
            </div>
          </div>

          {/* Card 3: WhatsApp Support Desk */}
          <div className="contact-card highlight-whatsapp-card">
            <div className="contact-card-header">
              <div className="contact-card-icon-wrap icon-wa"><IconWhatsApp size={24} /></div>
              <div>
                <div className="wa-title-row">
                  <span className="contact-card-eyebrow">FASTEST REPLY</span>
                  <span className="live-status-pill">Direct Counter</span>
                </div>
                <h3 className="contact-card-title">WhatsApp Desk</h3>
              </div>
            </div>

            <p className="contact-card-sub">
              Quickest way to confirm shelf stock, see real sealed-box photos, or estimate your EMI:
            </p>

            <div className="wa-perks-list">
              <div className="wa-perk-item">
                <span className="wa-perk-icon"><IconClock size={16} /></span>
                <span className="wa-perk-text">Usually replies in <strong>under 5 minutes</strong> during store hours</span>
              </div>
              <div className="wa-perk-item">
                <span className="wa-perk-icon"><IconShieldCheck size={16} /></span>
                <span className="wa-perk-text">Ask for live box/seal confirmation in your preferred color</span>
              </div>
              <div className="wa-perk-item">
                <span className="wa-perk-icon"><IconSwap size={16} /></span>
                <span className="wa-perk-text">Send a photo of your current phone for an exchange estimate</span>
              </div>
              <div className="wa-perk-item">
                <span className="wa-perk-icon"><IconCreditCard size={16} /></span>
                <span className="wa-perk-text">Check Bajaj Finserv / IDFC 0% EMI document requirements</span>
              </div>
            </div>

            <div className="contact-card-btn-wrap">
              <a
                href="https://wa.me/919717459671?text=Hi%20SR%20Communication,%20I%20wanted%20to%20ask%20about%20a%20phone%20rate%20and%20stock%20at%20your%20Shalimar%20Garden%20showroom."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp-full contact-card-btn"
              >
                <IconWhatsApp size={18} /> Start Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Card 4: Hours & Business Credentials */}
          <div className="contact-card">
            <div className="contact-card-header">
              <div className="contact-card-icon-wrap icon-info"><IconStore size={24} /></div>
              <div>
                <span className="contact-card-eyebrow">SHOWROOM DETAILS</span>
                <h3 className="contact-card-title">Timings &amp; Registration</h3>
              </div>
            </div>

            <p className="contact-card-sub">
              Verified GST billing credentials and regular opening schedule:
            </p>

            <div className="contact-credentials-grid">
              <div className="cred-block">
                <span className="cred-label">SHOWROOM HOURS</span>
                <strong className="cred-val text-green">10:00 AM – 9:30 PM (Open All 7 Days)</strong>
              </div>

              <div className="cred-block">
                <span className="cred-label">REGISTERED ENTITY</span>
                <strong className="cred-val">SR COMMUNICATION</strong>
              </div>

              <div className="cred-block">
                <span className="cred-label">GSTIN</span>
                <strong className="cred-val font-mono">09AKEPJ4696D1ZZ</strong>
              </div>

              <div className="cred-block">
                <span className="cred-label">OFFICIAL EMAIL &amp; BILLING DESK</span>
                <a href="mailto:srcommunication98@gmail.com" className="cred-val cred-email-link">
                  srcommunication98@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-card-btn-wrap">
              <Link href="/about" className="btn btn-outline contact-card-btn">
                Read About Sanjeev &amp; Ajit →
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Inquiry Form */}
        <div className="contact-form-section-wrapper">
          <ContactForm />
        </div>

        {/* Transit Guide */}
        <div className="contact-transit-card">
          <div className="transit-header">
            <span className="section-eyebrow">GETTING HERE</span>
            <h3 className="transit-title">How to Reach Our Shalimar Garden Store</h3>
          </div>
          <div className="transit-grid">
            <div className="transit-item">
              <span className="transit-icon"><IconTrain size={22} /></span>
              <div>
                <strong className="transit-method">By Delhi Metro (Red Line):</strong>
                <p>
                  Get off at <strong>Major Mohit Sharma Rajendra Nagar Metro Station</strong>. Any shared e-rickshaw or auto drops you near Shalimar Garden Ext-2 in about 5 minutes.
                </p>
              </div>
            </div>

            <div className="transit-item">
              <span className="transit-icon"><IconCar size={22} /></span>
              <div>
                <strong className="transit-method">Driving or Two-Wheeler:</strong>
                <p>
                  Located at Ug-1, S/14 Shalimar Garden Ext-2 near S.M. Mall with convenient customer parking space directly out front.
                </p>
              </div>
            </div>

            <div className="transit-item">
              <span className="transit-icon"><IconMapPin size={22} /></span>
              <div>
                <strong className="transit-method">Nearby Neighborhoods:</strong>
                <p>
                  10–15 minutes from Dilshad Garden, Anand Vihar, Seemapuri, Mohan Nagar, and Sahibabad Station near Shiva Chowk.
                </p>
              </div>
            </div>
          </div>

          <div className="transit-cta-strip">
            <span>Prefer viewing the interactive street map first?</span>
            <Link href="/store" className="btn btn-primary btn-sm">
              View Showroom Map Page →
            </Link>
          </div>
        </div>

        <ContactFaqAccordion />
      </div>
    </div>
  );
}
