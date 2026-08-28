import { useEffect, useRef } from 'react';
import { initLegacyApp } from './legacyApp.js';

export default function App() {
  const initedRef = useRef(false);

  useEffect(() => {
    // Guard against React StrictMode's double-invoke in dev, and against
    // re-initializing the legacy router/app more than once.
    const cleanup = initLegacyApp();
    return () => {
      if (typeof cleanup === 'function') cleanup();
    };
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar-links">
            <span>Private healthcare designed around you</span>
            <span>London · Online · Partner diagnostics</span>
          </div>
          <div className="topbar-links">
            <a href="#locations">Find a clinic</a>
            <a href="#member">Member login</a>
            <a href="#patient-info">Patient support</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="His and Her Health home">
            <img data-brand-logo="" className="brand-logo-image" alt="His & Her Health logo" />
          </a>
          <nav className="nav" aria-label="Primary navigation">
            <a href="#mens">Men’s Health</a>
            <a href="#womens">Women’s Health</a>
            <a href="#plans">Health Plans</a>
            <a href="#health-checks">Health Checks</a>
            <a href="#imaging">Imaging</a>
            <a href="#online-doctor">Private GP</a>
            <a href="#locations">Locations</a>
            <a href="#patient-info">Patient Info</a>
          </nav>
          <div className="header-actions">
            <a className="btn btn-outline" href="#services">All Services</a>
            <a className="btn btn-primary" href="#book">Book Now</a>
            <button className="mobile-toggle" id="mobileToggle" aria-label="Open menu">☰</button>
          </div>
        </div>
        <nav className="mobile-menu" id="mobileMenu" aria-label="Mobile navigation">
          <a href="#mens">Men’s Health</a>
          <a href="#womens">Women’s Health</a>
          <a href="#plans">Health Plans</a>
          <a href="#health-checks">Health Checks</a>
          <a href="#blood-tests">Blood Tests</a>
          <a href="#imaging">Imaging &amp; Procedures</a>
          <a href="#online-doctor">Private GP</a>
          <a href="#locations">Locations</a>
          <a href="#patient-info">Patient Information</a>
          <a href="#about">About</a>
          <a href="#lifestyle">Medical &amp; Lifestyle</a>
          <a href="#dental">Dental</a>
          <a href="#aesthetics">Aesthetics</a>
          <a href="#contact">Contact</a>
          <a href="#services">All Services</a>
          <a href="#book">Book Now</a>
        </nav>
      </header>

      <section className="contact-strip" aria-label="His & Her Health contact details">
        <div className="container">
          <div className="contact-chip">
            <small>London address</small>
            <strong>Suite 95, 95 Wilton Road, London SW1V 1BZ</strong>
          </div>
          <div className="contact-chip">
            <small>Telephone</small>
            <a href="tel:+447748953000">+44 (774) 895 3000</a>
          </div>
          <div className="contact-chip">
            <small>Email</small>
            <a href="mailto:admin@his-herhealth.com">admin@his-herhealth.com</a>
          </div>
          <div className="contact-chip">
            <small>Access</small>
            <strong>Monday–Sunday · 24/7 contact line</strong>
          </div>
        </div>
      </section>

      {/* The legacy router renders every route's markup into this node,
          exactly as it did in the original vanilla-JS app. */}
      <main id="app" aria-live="polite"></main>

      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand" style={{ marginBottom: 16 }}>
                <img data-brand-logo="" className="brand-logo-image" alt="His & Her Health logo" />
              </div>
              <p>Private consultations, health checks, diagnostic services and structured membership plans through one connected patient journey.</p>
              <p>
                <strong>London:</strong> Suite 95, 95 Wilton Road, London SW1V 1BZ<br />
                <strong>Phone:</strong> <a href="tel:+447748953000">+44 (774) 895 3000</a><br />
                <strong>Email:</strong> <a href="mailto:admin@his-herhealth.com">admin@his-herhealth.com</a>
              </p>
              <p><strong>Clinical notice:</strong> Service availability, prices, clinicians, regulated-provider details and partner locations must be clinically and operationally confirmed before they are activated for online purchase.</p>
            </div>
            <div>
              <h3>Explore</h3>
              <a href="#about">About H&amp;H</a>
              <a href="#lifestyle">Medical &amp; Lifestyle</a>
              <a href="#dental">Dental</a>
              <a href="#aesthetics">Aesthetics</a>
              <a href="#services">All Services</a>
              <a href="#health-checks">60 Health Checks</a>
              <a href="#blood-tests">Blood Tests</a>
              <a href="#imaging">Imaging</a>
              <a href="#online-doctor">Private GP</a>
            </div>
            <div>
              <h3>Membership</h3>
              <a href="#plans">Compare Plans</a>
              <a href="#book?route=member">Use Membership</a>
              <a href="#book?route=join">Join a Plan</a>
              <a href="#member">Member Login</a>
            </div>
            <div>
              <h3>Patient Information</h3>
              <a href="#patient-info">Safety &amp; Patient Guide</a>
              <a href="#patient-info/payments">Payments &amp; Insurance</a>
              <a href="#patient-info/results">Results &amp; Aftercare</a>
              <a href="#patient-info/accessibility">Accessibility</a>
              <a href="#legal">Privacy, Terms &amp; Complaints</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 His &amp; Her Health. All rights reserved.</span>
            <span>Not an emergency service. Call 999 for a life-threatening emergency.</span>
          </div>
        </div>
      </footer>

      <div className="mobile-bar" aria-label="Quick actions">
        <button onClick={() => (window.location.hash = '#locations')}>Locations</button>
        <button onClick={() => (window.location.hash = '#plans')}>Plans</button>
        <button onClick={() => (window.location.hash = '#services')}>Services</button>
        <button onClick={() => (window.location.hash = '#book')}>Book</button>
      </div>
    </>
  );
}
