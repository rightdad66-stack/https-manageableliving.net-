"use client";

import Link from "next/link";
import Image from "next/image";

const social = [
  { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/manageableliving/" },
  { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61590282224484" },
  { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/livingmanageable/" },
  { icon: "tiktok", label: "TikTok", href: "#" },
  { icon: "twitter-x", label: "Twitter / X", href: "#" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About Us" },
  { href: "/our-homes/", label: "Our Homes" },
  { href: "/faq/", label: "FAQs" },
  { href: "/admissions/", label: "Admissions" },
  { href: "/contact/", label: "Contact" },
];

const programs = [
  { href: "/programs/mens-sober-living/", label: "Men's Housing" },
  { href: "/programs/womens-sober-living/", label: "Women's Housing" },
  { href: "/programs/12-step-integration/", label: "12-Step Integration" },
  { href: "/programs/life-skills/", label: "Life Skills" },
  { href: "/programs/job-friendly-housing/", label: "Job-Friendly Housing" },
];

const heading = (text: string) => (
  <div className="mb-4">
    <h4 className="fs-5 text-white mb-2" style={{ fontFamily: "var(--font-heading)", letterSpacing: "0.02em" }}>{text}</h4>
    <span className="d-block" style={{ width: "36px", height: "2px", background: "#d4af6a", borderRadius: "2px" }} />
  </div>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-light pt-5" style={{ borderTop: "2px solid rgba(212,175,106,0.6)" }}>
      <div className="container pt-4">
        <div className="row g-5">
          {/* Brand & Contact */}
          <div className="col-lg-5 col-md-12">
            <div className="mb-4 d-flex align-items-center">
              <Image src="/MS Final hori.svg" alt="Manageable Living" width={150} height={120} style={{ height: "54px", width: "auto", objectFit: "contain" }} />
            </div>
            <p className="text-secondary mb-4 pe-lg-5">
              Providing safe, structured, and supportive sober living environments in the Houston Bay Area since 2012.
            </p>
            <div className="d-flex flex-column gap-3 mb-4">
              <a href="tel:0017135681210" className="text-light text-decoration-none hover-warning">
                <i className="bi bi-telephone-fill text-warning me-3"></i>(713) 568-1210
              </a>
              <a href="mailto:info@manageablegroup.com" className="text-light text-decoration-none hover-warning">
                <i className="bi bi-envelope-fill text-warning me-3"></i>info@manageablegroup.com
              </a>
              <span className="text-secondary">
                <i className="bi bi-geo-alt-fill text-warning me-3"></i>League City &amp; Kemah, TX
              </span>
            </div>
            <div className="d-flex gap-2">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="d-inline-flex align-items-center justify-content-center rounded-circle border border-warning text-warning hover-bg-warning"
                  style={{ width: "40px", height: "40px", transition: "all 0.3s ease", textDecoration: "none" }}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={`bi bi-${s.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6 col-6">
            {heading("Quick Links")}
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {quickLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-secondary text-decoration-none hover-warning">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="col-lg-4 col-md-6 col-6">
            {heading("Our Programs")}
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {programs.map((l) => (
                <li key={l.href}><Link href={l.href} className="text-secondary text-decoration-none hover-warning">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-secondary border-opacity-25 mt-5 mb-0" />

        <div className="row align-items-center py-4 gy-3">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-secondary small mb-0">&copy; {currentYear} Manageable Living. All rights reserved.</p>
          </div>
          <div className="col-md-6">
            <div className="d-flex flex-wrap gap-4 justify-content-center justify-content-md-end">
              <Link href="/privacy/" className="text-secondary small text-decoration-none hover-warning">Privacy Policy</Link>
              <Link href="/terms/" className="text-secondary small text-decoration-none hover-warning">Terms of Service</Link>
              <Link href="/hipaa/" className="text-secondary small text-decoration-none hover-warning">HIPAA Notice</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
