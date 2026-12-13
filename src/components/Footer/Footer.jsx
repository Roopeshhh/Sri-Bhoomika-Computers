import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, SERVICES } from '../../data/siteData';
import { getCallUrl, getEmailUrl, getWhatsAppUrl } from '../../utils/contactLinks';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__accent-strip" aria-hidden="true" />
      <div className="container footer__inner">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand">
            <h2 className="footer__title">
              <span className="footer__title-amber">Sri Bhoomika</span> Computers
            </h2>
            <p className="footer__tagline">{BUSINESS_INFO.tagline}</p>
            <p className="footer__desc">
              Computer sales, custom office PC builds, RAM/SSD upgrades, and
              servicing in {BUSINESS_INFO.location}, with home service available
              within approx. 10 km (subject to availability and distance).
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h3 className="footer__col-title mono">NAVIGATION</h3>
            <ul className="footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Summary */}
          <div className="footer__col">
            <h3 className="footer__col-title mono">SERVICES</h3>
            <ul className="footer__links">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a href="#services">{svc.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="footer__col">
            <h3 className="footer__col-title mono">CONTACT</h3>
            <ul className="footer__contact-list">
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={getCallUrl()} className="mono">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <MessageCircle size={16} aria-hidden="true" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={getEmailUrl()}>{BUSINESS_INFO.email}</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>{BUSINESS_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. {BUSINESS_INFO.location}.
          </p>
          <p className="footer__bottom-tagline">{BUSINESS_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
