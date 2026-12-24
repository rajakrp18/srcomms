import type { Metadata } from "next";
import Link from "next/link";
import { IconLock, IconStore } from "@/components/StoreIcons";

export const metadata: Metadata = {
  title: "Privacy Policy | SR Communication Shalimar Garden",
  description: "Official Privacy Policy of SR Communication. Aligned with India's Digital Personal Data Protection Act (DPDP Act 2023). Learn how we safeguard your personal and KYC information.",
  alternates: {
    canonical: "https://srcommunication.in/privacy",
  },
  openGraph: {
    title: "Privacy Policy | SR Communication",
    description: "Your data security and privacy rights at SR Communication, Shalimar Garden, Ghaziabad.",
    url: "https://srcommunication.in/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="legal-page-wrapper">
      <div className="container legal-container">
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Privacy Policy</span>
        </nav>

        <div className="legal-header">
          <span className="legal-badge">
            <IconLock size={14} /> DPDP ACT 2023 &amp; IT ACT 2000 · UPDATED NOVEMBER 2026
          </span>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-subtitle">
            At SR Communication, keeping customer billing and financing details confidential comes first. Below is a clear summary of what information we ask for at the counter and online, and how it is protected.
          </p>
        </div>

        <div className="legal-entity-card">
          <div className="entity-card-header">
            <IconStore size={17} />
            <strong>REGISTERED ENTITY &amp; DATA CONTROLLER</strong>
          </div>
          <div className="entity-grid">
            <div className="entity-item">
              <span className="entity-label">Business Entity</span>
              <strong className="entity-val">SR COMMUNICATION</strong>
            </div>
            <div className="entity-item">
              <span className="entity-label">GSTIN</span>
              <strong className="entity-val font-mono">09AKEPJ4696D1ZZ</strong>
            </div>
            <div className="entity-item">
              <span className="entity-label">Showroom Address</span>
              <span className="entity-val">Ug-1, S/14 Shalimar Garden Ext-2, Sahibabad, Ghaziabad, UP 201005</span>
            </div>
            <div className="entity-item">
              <span className="entity-label">Privacy &amp; Inquiries</span>
              <span className="entity-val">srcommunication98@gmail.com | +91 97174 59671</span>
            </div>
          </div>
        </div>

        <div className="legal-body-content">
          <section className="legal-section">
            <h2 className="legal-section-heading">1. Scope</h2>
            <p>
              This Privacy Policy applies to visitors and customers interacting with <strong>SR COMMUNICATION</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) either inside our Shalimar Garden showroom in Sahibabad or through our website (<strong>srcommunication.in</strong>) and official WhatsApp/phone helplines.
            </p>
            <p>
              We follow the provisions of India&apos;s <strong>Digital Personal Data Protection Act (DPDP Act 2023)</strong> and the <strong>Information Technology Act, 2000</strong>.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">2. Information We Collect</h2>
            <p>We only collect details genuinely required for GST billing, warranty activation, or on-spot financing:</p>
            <ul className="legal-list">
              <li>
                <strong>Billing &amp; Contact Information:</strong> Your name, mobile number, billing address, and email (if provided) strictly to issue official GST tax invoices and respond to stock inquiries.
              </li>
              <li>
                <strong>Financing &amp; KYC Details:</strong> When applying for 0% EMI at our counter through partners such as Bajaj Finserv, IDFC First Bank, HDFC Bank, or TVS Credit, Aadhaar OTP and PAN details are entered directly into their authorized bank terminals with your permission.
              </li>
              <li>
                <strong>Device Serial &amp; IMEI Records:</strong> IMEI/serial numbers printed on your tax invoice so authorized brand service centers can honor your manufacturer warranty smoothly.
              </li>
              <li>
                <strong>Trade-In Verification Records:</strong> Basic identity proof and device IMEI verification strictly to comply with local anti-theft compliance when buying back pre-owned phones.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">3. How We Use Your Details</h2>
            <ul className="legal-list">
              <li>Preparing tax-compliant GST invoices and activating manufacturer warranties.</li>
              <li>Facilitating on-spot EMI checks at our showroom finance desks when requested by you.</li>
              <li>Confirming pre-booked device stock or responding to callback notes sent via WhatsApp or phone.</li>
              <li>Meeting statutory tax audit and consumer protection obligations in India.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">4. Zero Data Sale Guarantee</h2>
            <div className="legal-callout-box">
              <strong>Strict Policy:</strong> SR Communication never sells, rents, or passes customer phone numbers or personal lists to third-party telemarketers or ad brokers.
            </div>
            <p>Information is only shared when directly needed to complete your request:</p>
            <ul className="legal-list">
              <li>
                <strong>Authorized Finance Partners:</strong> Bajaj Finserv, IDFC First Bank, HDFC Bank, or TVS Credit solely upon your application for an EMI plan.
              </li>
              <li>
                <strong>Brand Warranty Networks:</strong> Apple, Samsung, Vivo, OnePlus, Nothing, Realme, or Xiaomi India solely for warranty/DOA service records.
              </li>
              <li>
                <strong>Government &amp; Statutory Authorities:</strong> Where legally mandated under applicable Indian tax or law enforcement statutes.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">5. Retention &amp; Security</h2>
            <p>
              Our website serves traffic over HTTPS encryption and does not process online credit card storage. Financial KYC documents for EMI loans are verified through encrypted bank tablets rather than left lying around on local shop PCs. GST billing books are stored securely for statutory periods mandated under Indian GST law.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">6. Your Rights Under the DPDP Act 2023</h2>
            <ul className="legal-list">
              <li><strong>Access &amp; Correction:</strong> You may write to us or visit the showroom to review or correct your contact details on our records.</li>
              <li><strong>Opt-Out / Erasure:</strong> Subject to mandatory statutory GST billing retention rules, you may request deletion of your contact number from launch update lists at any time.</li>
              <li><strong>Grievance Redressal:</strong> You can reach our Grievance Officer directly by email, phone, or at the showroom counter.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">7. Browser Storage &amp; Shortlist</h2>
            <p>
              Our site uses simple browser storage (`localStorage`) strictly so your reserved shortlist items remain saved if you reload the page. We do not deploy invasive cross-site tracking networks.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">8. Statutory Grievance Redressal Officer</h2>
            <div className="legal-contact-card">
              <div className="contact-detail-row">
                <span className="detail-key">Designated Officer:</span>
                <strong className="detail-value">Ajit Kumar Poddar</strong>
              </div>
              <div className="contact-detail-row">
                <span className="detail-key">Role:</span>
                <span className="detail-value">Co-Founder &amp; Director</span>
              </div>
              <div className="contact-detail-row">
                <span className="detail-key">Showroom Address:</span>
                <span className="detail-value">Ug-1, S/14 Shalimar Garden Ext-2, Sahibabad, Ghaziabad, UP 201005</span>
              </div>
              <div className="contact-detail-row">
                <span className="detail-key">Email:</span>
                <a href="mailto:srcommunication98@gmail.com" className="legal-link">srcommunication98@gmail.com</a>
              </div>
              <div className="contact-detail-row">
                <span className="detail-key">Telephone:</span>
                <a href="tel:+919717459671" className="legal-link">+91 97174 59671 / +91 99581 43420</a>
              </div>
            </div>
            <p className="grievance-turnaround-note">
              Written privacy concerns are acknowledged within 48 hours and addressed within statutory timelines.
            </p>
          </section>
        </div>

        <div className="legal-footer-nav">
          <Link href="/terms" className="btn btn-outline">
            Read Terms &amp; Conditions →
          </Link>
          <Link href="/contact" className="btn btn-primary">
            Contact Showroom Desk
          </Link>
        </div>
      </div>
    </div>
  );
}
