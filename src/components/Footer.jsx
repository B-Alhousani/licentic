import { useState } from 'react';
import './Footer.css';
import { BOOKING_URL, CONTACT_EMAIL, copyEmail } from '../siteLinks';
import licenticLogo from '../assets/Licentic Logo PNG s (2).png';
import '../assets/ShinyText.css';
import workstreams from '../pages/workstreamsData';

const vendors = ['Microsoft', 'SAP', 'Oracle', 'IBM', 'ServiceNow', 'Salesforce'];

const companyLinks = [
    { label: 'Methodology', href: '/#methodology' },
    { label: 'Core Values', href: '/#core-values' },
    { label: 'What Sets Us Apart', href: '/#differentiators' },
];

const resourceLinks = [
    { label: 'Knowledge Hub', href: '/knowledge-hub' },
    { label: 'The Licensing Map', href: '/knowledge-hub/licensing-map' },
];

const Footer = () => {
    const [copied, setCopied] = useState(false);

    const handleEmail = async (e) => {
        e.preventDefault();
        if (await copyEmail()) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
        }
    };

    return (
        <footer id="contact" className="footer footer-rich">
            <div className="footer-top">
                <div className="footer-container">
                    <div className="footer-rich-grid">
                        <div className="footer-brand-column">
                            <img src={licenticLogo} alt="Licentic" className="footer-brand-logo" />
                            <p className="footer-tagline">
                                You only pay when we win, and we only win when you do. Pure alignment, relentless drive, massive results. Success isn’t promised. It’s paid for.
                            </p>
                            <div className="footer-certifications">
                                {vendors.map((v) => (
                                    <span key={v} className="cert-badge">
                                        <span className="shiny-text">
                                            <span className="shiny-text__base">{v}</span>
                                        </span>
                                    </span>
                                ))}
                            </div>
                        </div>

                        <nav className="footer-links-column" aria-label="Workstreams">
                            <h3 className="footer-column-title">Workstreams</h3>
                            <ul className="footer-link-list">
                                {workstreams.map((w) => (
                                    <li key={w.id}>
                                        <a href={`/workstreams/${w.slug}`} className="footer-link" style={{ '--ws': w.color }}>
                                            <span className="footer-link-dot" aria-hidden="true" />
                                            {w.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <nav className="footer-links-column" aria-label="Company and resources">
                            <h3 className="footer-column-title">Company</h3>
                            <ul className="footer-link-list">
                                {companyLinks.map((l) => (
                                    <li key={l.label}><a href={l.href} className="footer-link">{l.label}</a></li>
                                ))}
                            </ul>
                            <h3 className="footer-column-title footer-column-title-spaced">Resources</h3>
                            <ul className="footer-link-list">
                                {resourceLinks.map((l) => (
                                    <li key={l.label}><a href={l.href} className="footer-link">{l.label}</a></li>
                                ))}
                            </ul>
                        </nav>

                        <div className="footer-contact-column">
                            <h3 className="footer-column-title">Get in Touch</h3>
                            <div className="contact-info-list">
                                <a href={`mailto:${CONTACT_EMAIL}`} onClick={handleEmail} className="contact-item contact-copy" title="Click to copy the email address">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                    <span>{CONTACT_EMAIL}</span>
                                    <span className={`copy-badge ${copied ? 'is-copied' : ''}`} aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                                </a>
                                <div className="contact-item">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                    <div className="phone-numbers">
                                        <span>+971 55 9408221</span>
                                        <span>+971 55 1355953</span>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                    <span>Masdar City, Abu Dhabi, UAE</span>
                                </div>
                                <a href="https://www.linkedin.com/company/licentic/" target="_blank" rel="noopener noreferrer" className="contact-item linkedin-link">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                        <rect x="2" y="9" width="4" height="12" />
                                        <circle cx="4" cy="4" r="2" />
                                    </svg>
                                    <span>Connect on LinkedIn</span>
                                </a>
                            </div>
                            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="footer-cta">
                                Book a Spend Review <span className="link-arrow" aria-hidden="true">&rarr;</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-container">
                    <div className="footer-bottom-content">
                        <p className="footer-copyright">
                            © {new Date().getFullYear()} Licentic. All rights reserved. | Optimizing software licenses since 2021
                        </p>
                        <div className="footer-legal-links">
                            <a href="#privacy">Privacy Policy</a>
                            <span className="separator">•</span>
                            <a href="#terms">Terms of Service</a>
                            <span className="separator">•</span>
                            <a href="/cookie-policy">Cookie Policy</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
