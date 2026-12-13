import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Send } from 'lucide-react';
import { BUSINESS_INFO, RAM_PRICING, SERVICES } from '../../data/siteData';
import { getCallUrl, getEmailUrl, getWhatsAppUrl } from '../../utils/contactLinks';
import './ContactEnquiry.css';

export default function ContactEnquiry() {
  const [selectedService, setSelectedService] = useState(SERVICES[2].title);
  const [selectedRam, setSelectedRam] = useState(RAM_PRICING[2].label);
  const [visitType, setVisitType] = useState('Workshop / Not Sure');
  const [customerName, setCustomerName] = useState('');
  const [locality, setLocality] = useState('');
  const [notes, setNotes] = useState('');

  const isRamOrSsd = selectedService === 'RAM / SSD Upgrades';

  const buildEnquiryMessage = () => {
    const lines = [
      `Hello ${BUSINESS_INFO.name},`,
      `I would like to enquire about: ${selectedService}`,
    ];

    if (isRamOrSsd && selectedRam) {
      const matchedTier = RAM_PRICING.find((r) => r.label === selectedRam);
      lines.push(
        `RAM Option: ${selectedRam}${matchedTier ? ` (${matchedTier.priceFormatted})` : ''}`
      );
    }

    lines.push(`Preferred Mode: ${visitType}`);

    if (customerName.trim()) {
      lines.push(`Name: ${customerName.trim()}`);
    }
    if (locality.trim()) {
      lines.push(`Area / Locality: ${locality.trim()}`);
    }
    if (notes.trim()) {
      lines.push(`Details: ${notes.trim()}`);
    }

    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = getWhatsAppUrl(buildEnquiryMessage());
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-kicker">05 // Contact &amp; Enquiry</span>
            <h2 className="section-title">Reach Out Directly or Send a WhatsApp Enquiry</h2>
          </div>
          <p className="section-lead">
            Call, email, or compose a pre-filled WhatsApp enquiry with your
            requirement and locality around Medahalli.
          </p>
        </div>

        <div className="contact__grid">
          {/* Left Direct Channels */}
          <motion.div
            className="contact__channels"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact__card">
              <div className="contact__card-icon" aria-hidden="true">
                <Phone size={20} />
              </div>
              <div className="contact__card-body">
                <span className="contact__card-label mono">CALL / WHATSAPP</span>
                <a href={getCallUrl()} className="contact__card-value mono">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <div className="contact__card-actions">
                  <a href={getCallUrl()} className="btn btn-primary btn-sm">
                    <Phone size={15} aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact__card">
              <div className="contact__card-icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div className="contact__card-body">
                <span className="contact__card-label mono">EMAIL</span>
                <a
                  href={getEmailUrl('Computer Sales / Service Enquiry')}
                  className="contact__card-value contact__card-value--email"
                >
                  {BUSINESS_INFO.email}
                </a>
                <p className="contact__card-hint">
                  Send your PC build requirements, office quotations, or upgrade questions.
                </p>
              </div>
            </div>

            <div className="contact__card">
              <div className="contact__card-icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div className="contact__card-body">
                <span className="contact__card-label mono">LOCATION</span>
                <p className="contact__card-value">{BUSINESS_INFO.location}</p>
                <p className="contact__card-hint">
                  Home service available around Medahalli (approx. 10 km radius),
                  subject to availability and distance.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive WhatsApp Enquiry Builder */}
          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.44, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact__form-header">
              <h3 className="contact__form-title">Quick WhatsApp Enquiry Builder</h3>
              <p className="contact__form-sub">
                Prepares a structured message and opens WhatsApp directly — no
                sign-up required.
              </p>
            </div>

            <div className="contact__fields">
              <div className="contact__field">
                <label htmlFor="enquiry-service">Service Needed</label>
                <select
                  id="enquiry-service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                </select>
              </div>

              {isRamOrSsd && (
                <div className="contact__field">
                  <label htmlFor="enquiry-ram">RAM Upgrade Tier (Optional)</label>
                  <select
                    id="enquiry-ram"
                    value={selectedRam}
                    onChange={(e) => setSelectedRam(e.target.value)}
                  >
                    {RAM_PRICING.map((tier) => (
                      <option key={tier.id} value={tier.label}>
                        {tier.label} — {tier.priceFormatted}
                      </option>
                    ))}
                    <option value="SSD Upgrade / Need Compatibility Help">
                      SSD Upgrade / Need Compatibility Help
                    </option>
                  </select>
                </div>
              )}

              <div className="contact__field">
                <span className="contact__label-text">Service Mode</span>
                <div className="contact__mode-group" role="radiogroup" aria-label="Service mode">
                  {['Workshop / Not Sure', 'Home Service (near Medahalli)'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      role="radio"
                      aria-checked={visitType === mode}
                      className={`contact__mode-btn ${
                        visitType === mode ? 'contact__mode-btn--active' : ''
                      }`}
                      onClick={() => setVisitType(mode)}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="contact__field-row">
                <div className="contact__field">
                  <label htmlFor="enquiry-name">Your Name</label>
                  <input
                    id="enquiry-name"
                    type="text"
                    placeholder="e.g., Kiran"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="enquiry-area">Area / Locality</label>
                  <input
                    id="enquiry-area"
                    type="text"
                    placeholder="e.g., Medahalli / KR Puram"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                  />
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="enquiry-notes">Laptop / PC Model or Issue (Optional)</label>
                <textarea
                  id="enquiry-notes"
                  rows="3"
                  placeholder="Share your laptop model, office PC requirement, or issue..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            <div className="contact__form-actions">
              <button type="submit" className="btn btn-whatsapp contact__submit">
                <Send size={17} aria-hidden="true" />
                <span>Send Enquiry on WhatsApp</span>
              </button>

              <a
                href={getEmailUrl(`Enquiry: ${selectedService}`, buildEnquiryMessage())}
                className="btn btn-secondary"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Send via Email</span>
              </a>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
