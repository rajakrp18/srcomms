import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  IconShieldCheck,
  IconCreditCard,
  IconSwap,
  IconGift,
  IconPhone,
} from "@/components/StoreIcons";

export const metadata: Metadata = {
  title: "About Our Founders & Legacy | SR Communication Shalimar Garden",
  description: "Meet Sanjeev Kumar Jha (Founder & CEO) and Ajit Kumar Poddar (Co-Founder & Director). Over 15 years serving Shalimar Garden and Sahibabad with sealed smartphones and honest 0% EMI.",
  alternates: {
    canonical: "https://srcommunication.in/about",
  },
  openGraph: {
    title: "About SR Communication | Serving Shalimar Garden Since 2011",
    description: "Founded by Sanjeev Kumar Jha and Ajit Kumar Poddar. 15+ years of honest retail, genuine brand warranty, and 0% downpayment finance.",
    url: "https://srcommunication.in/about",
  },
};

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "SR Communication",
      "founder": [
        {
          "@type": "Person",
          "name": "Sanjeev Kumar Jha",
          "jobTitle": "Founder & CEO",
        },
        {
          "@type": "Person",
          "name": "Ajit Kumar Poddar",
          "jobTitle": "Co-Founder & Director",
        },
      ],
      "foundingDate": "2011",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Ug-1, S/14 Shalimar Garden Extension-2",
        "addressLocality": "Sahibabad, Ghaziabad",
        "postalCode": "201005",
        "addressRegion": "Uttar Pradesh",
        "addressCountry": "IN",
      },
    },
  };

  return (
    <div className="about-page-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <div className="container">
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Our Story</span>
        </nav>

        <div className="about-hero-section">
          <span className="about-hero-badge">
            EST. 2011 · SHALIMAR GARDEN EXTENSION-2, SAHIBABAD
          </span>
          <h1 className="about-hero-title">15 Years Behind the Counter in Shalimar Garden</h1>
          <p className="about-hero-subtitle">
            SR Communication was built on a straightforward habit: sell sealed phones at honest prices, explain EMI terms without fine-print surprises, and stay accountable long after the GST bill is printed.
          </p>
        </div>

        <div className="about-stats-ribbon">
          <div className="stat-box">
            <span className="stat-number">15+</span>
            <span className="stat-label">Years in Sahibabad</span>
            <span className="stat-sub">Same neighborhood counter since 2011</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">50,000+</span>
            <span className="stat-label">Devices Handed Over</span>
            <span className="stat-sub">Across Shalimar Garden &amp; East Delhi</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">100%</span>
            <span className="stat-label">Brand Sealed Boxes</span>
            <span className="stat-sub">Genuine GST bill &amp; Indian warranty</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">15 Mins</span>
            <span className="stat-label">In-Store 0% EMI Check</span>
            <span className="stat-sub">Bajaj Finserv, IDFC &amp; HDFC desks</span>
          </div>
        </div>

        <div className="about-story-card">
          <div className="story-content">
            <span className="section-eyebrow">HOW WE STARTED</span>
            <h2 className="story-title">Built on Word-of-Mouth Between Local Families</h2>
            <p className="story-paragraph">
              When Sanjeev Kumar Jha and Ajit Kumar Poddar started SR Communication in Shalimar Garden Extension-2 over fifteen years ago, shoppers often had to worry about unsealed boxes, gray-market pieces, or being turned away by warranty centers. They made one rule from day one: <strong>every phone gets unboxed by the customer right across our glass counter, backed by an authentic GST invoice.</strong>
            </p>
            <p className="story-paragraph">
              Fifteen years on, college students who bought their first budget Android with us now walk in with their parents for iPhones and flagship Galaxy devices. People come from Rajendra Nagar, Dilshad Garden, Anand Vihar, and Mohan Nagar because they know exactly who sits behind the counter if they ever need help setting up a phone or claiming a service warranty.
            </p>
          </div>
        </div>

        <div className="about-founders-section">
          <div className="founders-header">
            <span className="section-eyebrow">WHO RUNS THE STORE</span>
            <h2 className="section-title">Meet Sanjeev &amp; Ajit</h2>
            <p className="founders-subtitle">
              We don&apos;t run a faceless warehouse — one or both of us are personally at the showroom almost every day.
            </p>
          </div>

          <div className="founders-grid">
            {/* Sanjeev Kumar Jha */}
            <div className="founder-card">
              <div className="founder-photo-wrap">
                <Image
                  src="/sanjeev.jpg"
                  alt="Sanjeev Kumar Jha handing over a device at SR Communication Shalimar Garden"
                  width={340}
                  height={420}
                  className="founder-photo"
                  priority
                />
                <div className="founder-photo-badge">
                  <span>At the Counter</span>
                </div>
              </div>
              <div className="founder-info">
                <div className="founder-title-row">
                  <h3 className="founder-name">Sanjeev Kumar Jha</h3>
                  <span className="founder-role-tag">FOUNDER &amp; CEO</span>
                </div>
                <span className="founder-exp">In Shalimar Garden Mobile Retail Since 2011</span>
                <p className="founder-bio">
                  Sanjeev started SR Communication to give Sahibabad residents a place where they wouldn&apos;t be pushed into buying the highest-margin phone. Thanks to long direct relationships with official Apple, Samsung, Vivo, and OnePlus distributors, he focuses on keeping day-one flagship stock and matching genuine market pricing cleanly.
                </p>
                <blockquote className="founder-quote">
                  &ldquo;When a neighbor comes back two years later to trade in that same phone for an upgrade, that&apos;s the only review score that matters to us.&rdquo;
                </blockquote>
                <div className="founder-direct-contact">
                  <span className="contact-tag">Direct Line:</span>
                  <a href="tel:+919717459671" className="founder-phone-link">
                    <IconPhone size={15} /> +91 97174 59671
                  </a>
                </div>
              </div>
            </div>

            {/* Ajit Kumar Poddar */}
            <div className="founder-card">
              <div className="founder-photo-wrap">
                <Image
                  src="/ajit.jpg"
                  alt="Ajit Kumar Poddar - Co-Founder & Director of SR Communication"
                  width={340}
                  height={420}
                  className="founder-photo"
                  priority
                />
                <div className="founder-photo-badge">
                  <span>Co-Founder</span>
                </div>
              </div>
              <div className="founder-info">
                <div className="founder-title-row">
                  <h3 className="founder-name">Ajit Kumar Poddar</h3>
                  <span className="founder-role-tag">CO-FOUNDER &amp; DIRECTOR</span>
                </div>
                <span className="founder-exp">Store Operations &amp; On-Spot EMI Desks</span>
                <p className="founder-bio">
                  Ajit looks after day-to-day showroom operations, trade-in evaluations, and our on-spot bank desks with Bajaj Finserv, IDFC First Bank, and HDFC. His focus is keeping paperwork transparent and quick so working families and students can get 0% EMI approved in ~15 minutes without back-and-forth trips.
                </p>
                <blockquote className="founder-quote">
                  &ldquo;Clear monthly EMI math, fair exchange quotes for scratches, and a phone opened with its factory seal intact — there&apos;s no reason buying electronics needs to be complicated.&rdquo;
                </blockquote>
                <div className="founder-direct-contact">
                  <span className="contact-tag">Direct Line:</span>
                  <a href="tel:+919958143420" className="founder-phone-link">
                    <IconPhone size={15} /> +91 99581 43420
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-pillars-section">
          <div className="pillars-header">
            <span className="section-eyebrow">HOW WE WORK</span>
            <h2 className="section-title">What You Can Expect Every Visit</h2>
            <p className="pillars-subtitle">Simple rules our staff follows for every customer who walks through the door.</p>
          </div>

          <div className="pillars-grid">
            <div className="pillar-card">
              <div className="pillar-icon-box"><IconShieldCheck size={24} /></div>
              <h3 className="pillar-title">Sealed Indian Retail Units</h3>
              <p className="pillar-desc">
                All smartphones, watches, and accessories come directly from authorized Indian distributors with an itemized GST bill valid at service centers nationwide.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon-box"><IconCreditCard size={24} /></div>
              <h3 className="pillar-title">Straightforward 0% EMI</h3>
              <p className="pillar-desc">
                Bajaj Finserv, IDFC First, HDFC, and TVS Credit executives process paperless checks right at the table in 15 minutes with zero hidden add-ons.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon-box"><IconSwap size={24} /></div>
              <h3 className="pillar-title">Honest Exchange Checks</h3>
              <p className="pillar-desc">
                Our team checks your old phone in 5 minutes in front of you and quotes a fair rate subtracted straight from the new phone price or downpayment.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon-box"><IconGift size={24} /></div>
              <h3 className="pillar-title">Setup Over Tea</h3>
              <p className="pillar-desc">
                Before you walk out, we migrate your WhatsApp history, photos, and contacts to the new phone and fit a screen guard and protective case on the spot.
              </p>
            </div>
          </div>
        </div>

        <div className="about-brands-section">
          <div className="brands-header">
            <span className="section-eyebrow">AUTHORIZED DEALER STOCK</span>
            <h3 className="brands-title">Brands Available in Store</h3>
            <p className="brands-desc">Genuine retail units stocked cleanly in Shalimar Garden.</p>
          </div>
          <div className="brands-pills-wrap">
            <span className="brand-badge-pill">Apple iPhone &amp; iPad</span>
            <span className="brand-badge-pill">Samsung Galaxy</span>
            <span className="brand-badge-pill">Vivo</span>
            <span className="brand-badge-pill">OnePlus</span>
            <span className="brand-badge-pill">Nothing</span>
            <span className="brand-badge-pill">Xiaomi &amp; Redmi</span>
            <span className="brand-badge-pill">Realme</span>
            <span className="brand-badge-pill">Oppo</span>
            <span className="brand-badge-pill">Sony Audio</span>
            <span className="brand-badge-pill">Anker &amp; Belkin</span>
          </div>
        </div>

        <div className="about-cta-card">
          <div className="cta-left">
            <h3 className="cta-title">Stop by the Showroom Anytime</h3>
            <p className="cta-sub">
              Visit Ug-1, S/14 Shalimar Garden Ext-2, Sahibabad any day between 10:00 AM and 9:30 PM to try out demo phones or check your 0% EMI limit.
            </p>
          </div>
          <div className="cta-right">
            <Link href="/#catalog" className="btn btn-primary">
              Browse Current Stock →
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              Call or Get Directions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
