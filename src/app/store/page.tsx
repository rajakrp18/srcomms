import type { Metadata } from "next";
import Link from "next/link";
import {
  IconMapPin,
  IconClock,
  IconPhone,
  IconTrain,
  IconCar,
  IconWhatsApp,
} from "@/components/StoreIcons";

export const metadata: Metadata = {
  title: "Visit Showroom & Map | SR Communication Shalimar Garden",
  description: "Locate SR Communication showroom at Ug-1, S/14 Shalimar Garden Ext-2, Sahibabad, Ghaziabad. 5 minutes from Major Mohit Sharma Rajendra Nagar Metro Station. Open 7 days till 9:30 PM.",
  alternates: {
    canonical: "https://srcommunication.in/store",
  },
};

export default function StorePage() {
  return (
    <div className="contact-page-wrapper">
      <div className="container">
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Showroom Map</span>
        </nav>

        <div className="contact-hero-section">
          <span className="contact-hero-badge">
            <IconMapPin size={14} /> SHALIMAR GARDEN EXTENSION-2 · SAHIBABAD, GHAZIABAD
          </span>
          <h1 className="contact-hero-title">Visit the SR Communication Showroom</h1>
          <p className="contact-hero-subtitle">
            Drop in any day of the week to test live phones, verify EMI limits in 15 minutes, or swap in your old phone right at the counter.
          </p>
        </div>

        <div className="store-map-feature-card">
          <div className="store-map-iframe-wrap">
            <iframe
              title="SR Communication Showroom Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.569420063711!2d77.34178067645163!3d28.69260598406798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfa5a0b965023%3A0x8ad4f60675c17ec3!2sSR%20COMMUNICATION!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="store-map-details-bar">
            <div className="store-hq-meta">
              <span className="store-hq-eyebrow">SHOWROOM COUNTER</span>
              <h3>SR Communication HQ</h3>
              <p>Ug-1, S/14 Shalimar Garden Extension-2, Near S.M. Mall, Sahibabad, Ghaziabad, UP 201005</p>
              <div className="store-quick-facts">
                <span><IconClock size={15} /> Open 7 Days · 10:00 AM – 9:30 PM</span>
                <span><IconPhone size={15} /> +91 97174 59671 / +91 99581 43420</span>
              </div>
            </div>

            <div className="store-hq-actions">
              <a
                href="https://www.google.com/maps/dir//SR+COMMUNICATION,+Shop+No,+S.M.+Mall,+Block+B,+Shalimar+Garden,+Sahibabad,+Ghaziabad,+Uttar+Pradesh+201005/@28.5550538,77.3442037,2913m/data=!3m2!1e3!4b1!4m8!4m7!1m0!1m5!1m1!1s0x390cfa5a0b965023:0x8ad4f60675c17ec3!2m2!1d77.3443556!2d28.6884705?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <IconMapPin size={17} /> Get Turn-by-Turn Directions
              </a>
              <a
                href="https://wa.me/919717459671?text=Hi%20SR%20Communication,%20I%20am%20coming%20to%20the%20showroom%20shortly.%20Can%20you%20confirm%20the%20landmark?"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <IconWhatsApp size={17} /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="contact-transit-card" style={{ marginTop: '36px' }}>
          <div className="transit-header">
            <span className="section-eyebrow">LANDMARKS &amp; TRANSIT</span>
            <h3 className="transit-title">Reaching the Shop Easily</h3>
          </div>
          <div className="transit-grid">
            <div className="transit-item">
              <span className="transit-icon"><IconTrain size={22} /></span>
              <div>
                <strong className="transit-method">Delhi Metro (Red Line)</strong>
                <p>Exit at Major Mohit Sharma Rajendra Nagar Metro Station. A direct 5-minute e-rickshaw brings you straight to Shalimar Garden Ext-2.</p>
              </div>
            </div>
            <div className="transit-item">
              <span className="transit-icon"><IconCar size={22} /></span>
              <div>
                <strong className="transit-method">By Car or Two-Wheeler</strong>
                <p>Near Shiva Chowk and S.M. Mall with convenient showroom-front space to park briefly while completing setup or EMI billing.</p>
              </div>
            </div>
            <div className="transit-item">
              <span className="transit-icon"><IconPhone size={22} /></span>
              <div>
                <strong className="transit-method">Call Before Starting</strong>
                <p>Give us a quick ring on 0120 2630317 or +91 97174 59671 so we keep your desired storage &amp; color boxed ready on the counter.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
