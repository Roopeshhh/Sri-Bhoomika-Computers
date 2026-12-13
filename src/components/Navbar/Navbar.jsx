import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../../data/siteData';
import { getCallUrl, getWhatsAppUrl } from '../../utils/contactLinks';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" aria-label={`${BUSINESS_INFO.name} Home`}>
          <span className="navbar__logo-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="5" fill="#081B4B" />
              <rect
                x="6"
                y="7"
                width="20"
                height="13"
                rx="2"
                stroke="#F5B800"
                strokeWidth="2.2"
              />
              <rect x="10" y="11" width="12" height="5" rx="1" fill="#1155CC" />
              <path
                d="M10 24.5H22M14 20.5V24.5M18 20.5V24.5"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">{BUSINESS_INFO.name}</span>
            <span className="navbar__brand-loc">{BUSINESS_INFO.location}</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a
            href={getCallUrl()}
            className="navbar__call-link mono"
            aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
          >
            <Phone size={15} aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm navbar__wa-btn"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            className="navbar__mobile"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container navbar__mobile-inner">
              <div className="navbar__mobile-links">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="navbar__mobile-link"
                    onClick={handleLinkClick}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="navbar__mobile-ctas">
                <a href={getCallUrl()} className="btn btn-secondary" onClick={handleLinkClick}>
                  <Phone size={17} aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  onClick={handleLinkClick}
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
