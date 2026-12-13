import { motion } from 'framer-motion';
import { Home, MapPin, MessageCircle, Phone, Wrench } from 'lucide-react';
import { BUSINESS_INFO, HOME_SERVICE_HIGHLIGHTS } from '../../data/siteData';
import { getCallUrl, getWhatsAppUrl } from '../../utils/contactLinks';
import './HomeService.css';

export default function HomeService() {
  const homeServiceWhatsAppMsg =
    'Hello Sri Bhoomika Computers, I would like to check home service availability near Medahalli for my computer.';

  return (
    <section id="home-service" className="section section--alt">
      <div className="container home-svc__grid">
        {/* Left Column */}
        <motion.div
          className="home-svc__content"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">03 // Doorstep Support</span>
          <h2 className="section-title">
            Home Service Available in and around Medahalli
          </h2>
          <p className="section-lead home-svc__lead">
            {BUSINESS_INFO.homeServiceNote}
          </p>

          <div className="home-svc__highlights">
            {HOME_SERVICE_HIGHLIGHTS.map((item, idx) => (
              <div key={item.title} className="home-svc__highlight-row">
                <span className="home-svc__highlight-num mono">0{idx + 1}</span>
                <div>
                  <h3 className="home-svc__highlight-title">{item.title}</h3>
                  <p className="home-svc__highlight-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="home-svc__actions">
            <a
              href={getWhatsAppUrl(homeServiceWhatsAppMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Check Home Service on WhatsApp</span>
            </a>

            <a href={getCallUrl()} className="btn btn-secondary">
              <Phone size={17} aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Coverage Schematic Card */}
        <motion.div
          className="home-svc__card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.46, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="home-svc__card-top">
            <span className="home-svc__card-tag mono">SERVICE ZONE // BENGALURU</span>
            <span className="home-svc__card-pill">~10 km Radius</span>
          </div>

          {/* Radial Coverage Schematic */}
          <div className="home-svc__radar" aria-hidden="true">
            <div className="home-svc__ring home-svc__ring--outer">
              <span className="home-svc__ring-label mono">~10 km</span>
              <div className="home-svc__ring home-svc__ring--mid">
                <div className="home-svc__center-pin">
                  <Home size={22} />
                  <Wrench size={14} className="home-svc__pin-wrench" />
                </div>
              </div>
            </div>
          </div>

          <div className="home-svc__card-body">
            <div className="home-svc__loc-row">
              <MapPin size={18} aria-hidden="true" />
              <div>
                <strong>Base Location: {BUSINESS_INFO.location}</strong>
                <span>Coverage: Surrounding areas within approx. 10 km</span>
              </div>
            </div>

            <div className="home-svc__disclaimer">
              Doorstep visits are subject to technician availability and distance.
              Share your locality on WhatsApp to confirm before scheduling.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
