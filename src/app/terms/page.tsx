import type { Metadata } from "next";
import Link from "next/link";
import { IconScale, IconStore } from "@/components/StoreIcons";

export const metadata: Metadata = {
  title: "Terms & Conditions | SR Communication Shalimar Garden",
  description: "Official Terms and Conditions for SR Communication. Clear terms on official brand warranty, 0% EMI finance rules, 24-48 hr DOA support, and phone exchange inspections.",
  alternates: {
    canonical: "https://srcommunication.in/terms",
  },
  openGraph: {
    title: "Terms & Conditions | SR Communication",
    description: "Official sales, warranty, and financing terms for SR Communication in Shalimar Garden, Ghaziabad.",
    url: "https://srcommunication.in/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="legal-page-wrapper">
      <div className="container legal-container">
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className="crumb-sep">/</span>
          <span className="crumb-current">Terms &amp; Conditions</span>
        </nav>

        <div className="legal-header">
          <span className="legal-badge">
            <IconScale size={14} /> CONSUMER PROTECTION RULES 2020 · UPDATED NOVEMBER 2026
          </span>
          <h1 className="legal-title">Terms &amp; Conditions</h1>
          <p className="legal-subtitle">
            Please read through these straightforward showroom policies covering factory-sealed boxes, warranty claims, 0% EMI approvals, and old phone trade-ins at SR Communication.
          </p>
        </div>

        <div className="legal-entity-card">
          <div className="entity-card-header">
            <IconStore size={17} />
            <strong>REGISTERED RETAIL ENTITY</strong>
          </div>
          <div className="entity-grid">
            <div className="entity-item">
              <span className="entity-label">Trade Entity</span>
              <strong className="entity-val">SR COMMUNICATION</strong>
            </div>
            <div className="entity-item">
              <span className="entity-label">GSTIN</span>
              <strong className="entity-val font-mono">09AKEPJ4696D1ZZ</strong>
            </div>
            <div className="entity-item">
              <span className="entity-label">Showroom Location</span>
              <span className="entity-val">Ug-1, S/14 Shalimar Garden Ext-2, Sahibabad, Ghaziabad, UP 201005</span>
            </div>
            <div className="entity-item">
              <span className="entity-label">Contact Desk</span>
              <span className="entity-val">srcommunication98@gmail.com | +91 97174 59671</span>
            </div>
          </div>
        </div>

        <div className="legal-body-content">
          <section className="legal-section">
            <h2 className="legal-section-heading">1. Storefront &amp; Digital Catalog Scope</h2>
            <p>
              <strong>srcommunication.in</strong> acts as the digital catalog and inquiry desk for our physical showroom at Shalimar Garden Extension-2, Sahibabad, Ghaziabad. All final billing, factory seal inspection, financing KYC, and product handovers occur directly at our showroom or via authorized store personnel.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">2. Genuine Sealed Stock &amp; Manufacturer Warranty</h2>
            <ul className="legal-list">
              <li><strong>100% Sealed Indian Units:</strong> Devices are sourced through authorized Indian distribution channels for Apple, Samsung, Vivo, OnePlus, Nothing, Realme, and Xiaomi.</li>
              <li><strong>Service Center Warranty:</strong> Every smartphone carries standard brand manufacturer warranty honored across official service centers throughout India.</li>
              <li><strong>Official GST Tax Bill:</strong> Issued with the buyer&apos;s name, date, and device IMEI/serial number on every purchase.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">3. Out-of-Box Defects (DOA) &amp; Returns</h2>
            <div className="legal-callout-box">
              <strong>Important Note:</strong> Once a brand seal is unboxed and activated cleanly at the counter, phones cannot be returned for cash refunds due to change of mind. Hardware faults within 24–48 hours are handled under official brand DOA rules.
            </div>
            <ul className="legal-list">
              <li>Report any out-of-box hardware fault immediately within <strong>24 to 48 hours of billing</strong> with original box and accessories intact.</li>
              <li>Following verification/DOA certificate from the manufacturer&apos;s authorized service center, a sealed unit replacement is issued promptly as per brand guidelines.</li>
              <li>Physical cracks, liquid damage, or unauthorized software modifications fall outside DOA eligibility.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">4. Daily Price Variance &amp; Shortlist Holds</h2>
            <p>
              Because brand instant cashbacks and market stock prices move frequently, rates displayed online are regularly updated guides and confirmed at our counter during billing. Shortlists held via WhatsApp are typically reserved for 24 hours unless otherwise agreed.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">5. 0% Interest EMI Terms</h2>
            <ul className="legal-list">
              <li>Loan eligibility, downpayment tiers, and maximum credit limits are decided exclusively by lending partners (Bajaj Finserv, IDFC First Bank, HDFC Bank, TVS Credit).</li>
              <li>Under 0% No-Cost EMI subvention schemes, applicable interest is covered by brand/store subvention so your total installment outlay aligns cleanly with agreed terms.</li>
              <li>Valid Aadhaar (with active OTP mobile number), PAN Card, and Debit/NetBanking mandate are required for spot verification.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">6. Old Phone Exchange Policy</h2>
            <ul className="legal-list">
              <li>Customers trading in used devices confirm they are the lawful owner and that the phone carries no pending unpaid EMI locks or blacklist reports.</li>
              <li>Final exchange credit is confirmed on-spot after a 5-minute physical and functional counter inspection.</li>
              <li>Once data transfer is completed to your satisfaction, trade-in units are factory-reset cleanly at the counter.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">7. Payments &amp; GST Compliance</h2>
            <p>
              We accept UPI (Google Pay, PhonePe, Paytm), Visa/MasterCard/RuPay debit and credit cards, cash within statutory Income Tax cash caps, and approved NBFC financing, all accompanied by valid GST invoices.
            </p>
          </section>

          <section className="legal-section">
            <h2 className="legal-section-heading">8. Governing Law &amp; Jurisdiction</h2>
            <p>
              These terms are governed by the laws of India, with exclusive jurisdiction resting in the competent courts of <strong>Ghaziabad / Gautam Buddha Nagar, Uttar Pradesh</strong>.
            </p>
          </section>
        </div>

        <div className="legal-footer-nav">
          <Link href="/privacy" className="btn btn-outline">
            Read Privacy Policy →
          </Link>
          <Link href="/contact" className="btn btn-primary">
            Visit Showroom or Call Desk
          </Link>
        </div>
      </div>
    </div>
  );
}
