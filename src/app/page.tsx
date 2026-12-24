import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { getAllProducts } from "@/data/products";
import {
  CatalogSection,
  DepartmentAndBrandSection,
  EmiCalculator,
  HeroShowcaseSwitcher,
  HomeFaqAccordion,
} from "@/components/InteractiveElements";
import {
  IconMapPin,
  IconShieldCheck,
  IconCreditCard,
  IconStore,
  IconGift,
  IconClock,
  IconPhone,
  IconWhatsApp,
  IconCheck,
} from "@/components/StoreIcons";

export const metadata: Metadata = {
  title: "SR Communication | iPhone 17/18 & Galaxy S26/S27 with 0% EMI in Shalimar Garden",
  description: "Explore the latest smartphones: iPhone 18 Pro Max, iPhone 17 Pro, Galaxy S27 Ultra, S26 Ultra, Vivo, OnePlus & Nothing. 0% Downpayment EMI, genuine warranty, and instant store pickup in Shalimar Garden, Ghaziabad.",
  keywords: [
    "SR Communication",
    "iPhone 18 Pro Max Shalimar Garden",
    "iPhone 17 Pro Max Ghaziabad",
    "Galaxy S27 Ultra",
    "Galaxy S26 Ultra Sahibabad",
    "0% EMI phone store Sahibabad",
    "Best mobile shop Shalimar Garden"
  ]
};

export default function Home() {
  const products = getAllProducts();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Where is SR Communication located in Shalimar Garden, Ghaziabad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SR Communication is situated at Ug-1, S/14 Shalimar Garden Extension-2, Sahibabad, Ghaziabad, UP 201005 (near S.M. Mall). The showroom is open 7 days a week from 10:00 AM to 9:30 PM with customer parking and live device demo counters."
        }
      },
      {
        "@type": "Question",
        "name": "Can I buy iPhone 18, iPhone 17 and Samsung Galaxy S27/S26 on 0% EMI?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! SR Communication offers instant 0% downpayment paperless EMI approvals through Bajaj Finserv, IDFC First Bank, HDFC, and ICICI Bank. Walk in with your Aadhaar and PAN card, and walk out with your new smartphone in under 15 minutes."
        }
      },
      {
        "@type": "Question",
        "name": "Are smartphones at SR Communication brand sealed with official warranty?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, 100%. Every smartphone sold at SR Communication is brand sealed in factory box with valid GST invoice and official 1-year manufacturer warranty recognized across all authorized service centers nationwide."
        }
      },
      {
        "@type": "Question",
        "name": "How does old phone trade-in & exchange bonus work at SR Communication?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bring your working old phone to our showroom for instant diagnostic evaluation. We calculate maximum fair market value plus an additional exchange bonus that gets deducted on the spot from your new smartphone."
        }
      },
      {
        "@type": "Question",
        "name": "Can I check live prices or reserve a phone via WhatsApp?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. You can contact our direct sales desk anytime at +91 97174 59671 or click any WhatsApp button to verify real-time stock, color availability, or reserve a device for same-day store pickup."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. EDITORIAL HERO SECTION */}
      <section className="hero-revamp">
        <div className="container hero-container-grid">
          <div className="hero-text-col">
            <div className="hero-eyebrow-pill">
              <IconMapPin size={14} />
              <span>Shalimar Garden Ext-2, Sahibabad · Since 2011</span>
            </div>

            <h1 className="hero-headline">
              Walk out with your next <br />
              <em className="hero-serif-accent">flagship phone today.</em>
            </h1>

            <p className="hero-subtext">
              Factory-sealed smartphones opened right in front of you at our glass counter. Pay via quick Bajaj Finserv or IDFC 0% EMI, get your WhatsApp chats transferred over tea, and leave with an official GST bill.
            </p>

            <div className="hero-cta-row">
              <a href="#catalog" className="btn btn-primary btn-large">
                Browse Stock &amp; Prices
              </a>
              <a href="#emi-calculator" className="btn btn-outline btn-large">
                Plan 0% EMI
              </a>
            </div>

            <div className="hero-perks-row">
              <div className="perk-item">
                <IconCheck size={15} className="perk-check" />
                <span>Opened sealed at the counter</span>
              </div>
              <div className="perk-item">
                <IconCheck size={15} className="perk-check" />
                <span>0% downpayment EMI desk</span>
              </div>
              <div className="perk-item">
                <IconCheck size={15} className="perk-check" />
                <span>Free glass &amp; protective case</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-col">
            <HeroShowcaseSwitcher />
          </div>
        </div>

        {/* Hairline Showroom Commitments Bar */}
        <div className="container">
          <div className="hero-trust-bar">
            <div className="trust-card">
              <span className="trust-icon-box"><IconShieldCheck size={20} /></span>
              <div>
                <strong>Official Indian Stock</strong>
                <p>Brand warranty &amp; GST bill on every box</p>
              </div>
            </div>
            <div className="trust-card">
              <span className="trust-icon-box"><IconCreditCard size={20} /></span>
              <div>
                <strong>Bajaj, IDFC &amp; HDFC EMI</strong>
                <p>Paperless approval in ~15 mins at store</p>
              </div>
            </div>
            <div className="trust-card">
              <span className="trust-icon-box"><IconStore size={20} /></span>
              <div>
                <strong>Compare Phones Side-by-Side</strong>
                <p>Hands-on feel before you decide</p>
              </div>
            </div>
            <div className="trust-card">
              <span className="trust-icon-box"><IconGift size={20} /></span>
              <div>
                <strong>Full Data Transfer Included</strong>
                <p>Chats, photos &amp; contacts moved free</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. INTERACTIVE DEPARTMENTS & BRANDS */}
      <DepartmentAndBrandSection />

      {/* 4. REAL PEOPLE AT THE COUNTER STORY SECTION */}
      <section className="showroom-story-section">
        <div className="container">
          <div className="showroom-story-card">
            <div className="story-photo-frame">
              <div className="story-photo-box">
                <Image
                  src="/sanjeev.jpg"
                  alt="Founder Sanjeev Kumar Jha handing over a sealed Galaxy smartphone at SR Communication counter in Shalimar Garden"
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  sizes="(max-width: 768px) 100vw, 440px"
                />
              </div>
              <p className="story-photo-caption">
                Founder Sanjeev Kumar Jha handing over a newly unboxed Galaxy phone right at our Shalimar Garden counter.
              </p>
            </div>

            <div className="story-text-col">
              <span className="section-eyebrow">Why Neighbors Skip Online Deliveries</span>
              <h2 className="story-section-heading">
                &ldquo;Half the families walking in today bought their first phone from us ten years ago.&rdquo;
              </h2>
              <p className="story-section-copy">
                Buying a ₹60,000 or ₹1,50,000 phone shouldn&apos;t feel like waiting for a cardboard courier hoping nothing went wrong in transit. At our counter in Shalimar Garden Extension-2, you inspect the factory seal yourself, check the camera and display before final billing, and never leave alone trying to copy your WhatsApp backup.
              </p>

              <div className="story-highlights-grid">
                <div className="story-highlight-item">
                  <strong>Est. 2011</strong>
                  <span>15+ years at the same Shalimar Garden market address</span>
                </div>
                <div className="story-highlight-item">
                  <strong>50,000+ phones</strong>
                  <span>Delivered to families across Sahibabad, Dilshad Garden &amp; Ghaziabad</span>
                </div>
                <div className="story-highlight-item">
                  <strong>Open 7 days</strong>
                  <span>Sunday hours till 9:30 PM because families shop together on weekends</span>
                </div>
              </div>

              <div className="story-actions-row">
                <Link href="/about" className="btn btn-outline">
                  Meet Sanjeev &amp; Ajit →
                </Link>
                <a
                  href={`https://wa.me/919717459671?text=${encodeURIComponent("Hi Sanjeev ji / SR Communication team, I wanted to ask about availability for a phone today.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="story-wa-text-link"
                >
                  <IconWhatsApp size={17} /> Ask on WhatsApp (+91 97174 59671)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MAIN DYNAMIC CATALOG */}
      <CatalogSection initialProducts={products} />

      {/* 6. INTERACTIVE 0% EMI CALCULATOR */}
      <EmiCalculator />

      {/* 7. OLD PHONE EXCHANGE DESK */}
      <section className="exchange-banner-section" id="deals">
        <div className="container">
          <div className="exchange-banner-card">
            <div className="exchange-content">
              <span className="promo-pill">AT THE EXCHANGE COUNTER</span>
              <h2>Trading in your old phone? Get a fair counter quote in 5 minutes.</h2>
              <p>
                Don&apos;t sell yourself short to automated app deductions that slash prices at your doorstep. Bring your old smartphone to our counter in Shalimar Garden — we check it once cleanly and deduct up to <strong>₹35,000</strong> straight off your new phone or EMI downpayment.
              </p>
              <div className="exchange-points">
                <span><IconCheck size={16} /> Honest 5-minute check while you wait</span>
                <span><IconCheck size={16} /> Minor scuffs or aged battery? Still gets a clear quote</span>
                <span><IconCheck size={16} /> Stack exchange value directly with 0% EMI</span>
              </div>
              <a
                href={`https://wa.me/919717459671?text=${encodeURIComponent("Hi SR Communication, I want to exchange my old phone. Can you give me a rough valuation if I share the model and condition?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ marginTop: '24px', alignSelf: 'flex-start' }}
              >
                <IconWhatsApp size={17} /> Send Old Phone Model on WhatsApp →
              </a>
            </div>
            <div className="exchange-visual-studio">
              <div className="exchange-device-pair">
                <div className="exchange-phone-slot old-slot">
                  <Image
                    src="/products/apple-iphone-16.jpg"
                    alt="Current Smartphone Trade-In"
                    width={160}
                    height={210}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="slot-tag">Your Current Phone</span>
                </div>
                <div className="exchange-swap-arrow" aria-hidden="true">⇄</div>
                <div className="exchange-phone-slot new-slot">
                  <Image
                    src="/products/apple-iphone-18-pro-max-v2.png"
                    alt="Brand New Sealed Flagship Upgrade"
                    width={170}
                    height={220}
                    style={{ objectFit: 'contain' }}
                  />
                  <span className="slot-tag tag-new">Sealed Upgrade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. COUNTER Q&A (SPLIT EDITORIAL ACCORDION) */}
      <section className="faq-section" id="faq">
        <div className="container">
          <div className="faq-split-layout">
            <div className="faq-intro-col">
              <span className="section-eyebrow">Straight Answers</span>
              <h2 className="section-heading-revamped">Questions we hear at the counter every day</h2>
              <p className="faq-intro-desc">
                Still unsure about a scheme, EMI card check, or whether we have a specific storage variant on the shelf today?
              </p>
              <div className="faq-direct-box">
                <p>Call or message the shop directly between 10:00 AM and 9:30 PM.</p>
                <a
                  href={`https://wa.me/919717459671?text=${encodeURIComponent("Hi SR Communication, I had a quick question before visiting the store.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <IconWhatsApp size={16} /> Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="faq-list-col">
              <HomeFaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 9. VISIT STORE & GOOGLE MAPS SHOWROOM */}
      <section className="store-showroom-section" id="visit">
        <div className="container">
          <div className="showroom-card-grid">
            <div className="showroom-info-col">
              <span className="section-eyebrow">Drop By Today</span>
              <h2>Visit SR Communication in Shalimar Garden</h2>
              <p>
                See live display units, compare cameras side-by-side, and finish your billing cleanly inside our air-conditioned showroom near S.M. Mall.
              </p>

              <div className="store-contact-meta">
                <div className="meta-row">
                  <span className="meta-icon"><IconMapPin size={20} /></span>
                  <div>
                    <strong>Showroom Address:</strong>
                    <p>Ug-1, S/14 Shalimar Garden Extension-2, Sahibabad, Ghaziabad, UP 201005</p>
                  </div>
                </div>

                <div className="meta-row">
                  <span className="meta-icon"><IconClock size={20} /></span>
                  <div>
                    <strong>Hours:</strong>
                    <p>Open 7 Days a Week · 10:00 AM – 9:30 PM</p>
                  </div>
                </div>

                <div className="meta-row">
                  <span className="meta-icon"><IconPhone size={20} /></span>
                  <div>
                    <strong>Call or WhatsApp Counter:</strong>
                    <p>+91 97174 59671 / +91 99581 43420</p>
                  </div>
                </div>
              </div>

              <div className="store-buttons-row">
                <a
                  href="https://www.google.com/maps/dir//SR+COMMUNICATION,+Shop+No,+S.M.+Mall,+Block+B,+Shalimar+Garden,+Sahibabad,+Ghaziabad,+Uttar+Pradesh+201005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Open Google Maps Directions
                </a>
                <a
                  href="tel:+919717459671"
                  className="btn btn-outline"
                >
                  Call Showroom Desk
                </a>
              </div>
            </div>

            <div className="showroom-map-col">
              <iframe
                title="SR Communication Shalimar Garden Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.569420063711!2d77.34178067645163!3d28.69260598406798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfa5a0b965023%3A0x8ad4f60675c17ec3!2sSR%20COMMUNICATION!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '18px', minHeight: '380px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
