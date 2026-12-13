import { motion } from 'framer-motion';
import {
  MapPin,
  MessageCircle,
  Phone,
  ArrowRight,
  Cpu,
  Home,
  Wrench,
} from 'lucide-react';
import { BUSINESS_INFO, RAM_PRICING, SERVICES } from '../../data/siteData';
import { getCallUrl, getWhatsAppUrl } from '../../utils/contactLinks';
import './Hero.css';

const containerMotion = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemMotion = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section id="top" className="hero tech-grid-bg">
      <div className="container hero__grid">
        {/* Left Asymmetric Column */}
        <motion.div
          className="hero__content"
          variants={containerMotion}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero__eyebrow" variants={itemMotion}>
            <span className="hero__badge">
              <MapPin size={14} aria-hidden="true" />
              <span>{BUSINESS_INFO.location}</span>
            </span>
            <span className="hero__badge hero__badge--blue">
              <Home size={14} aria-hidden="true" />
              <span>Home Service (~10 km)</span>
            </span>
          </motion.div>

          <motion.h1 className="hero__title" variants={itemMotion}>
            Smart Technology.{' '}
            <span className="hero__title-accent">Honest Pricing.</span>
          </motion.h1>

          <motion.p className="hero__lead" variants={itemMotion}>
            Your neighbourhood computer sales and servicing studio in{' '}
            <strong>{BUSINESS_INFO.location}</strong> — from new laptops and custom
            office PC builds to RAM/SSD upgrades, Windows setup, and system
            performance tuning.
          </motion.p>

          <motion.div className="hero__actions" variants={itemMotion}>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>

            <a href={getCallUrl()} className="btn btn-primary">
              <Phone size={18} aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a href="#ram-pricing" className="hero__text-link">
              <span>See RAM Upgrade Prices</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div className="hero__specs-strip" variants={itemMotion}>
            <div className="hero__spec-item">
              <span className="hero__spec-code mono">01 // HARDWARE</span>
              <span className="hero__spec-text">New Laptops &amp; Office PCs</span>
            </div>
            <div className="hero__spec-item">
              <span className="hero__spec-code mono">02 // UPGRADES</span>
              <span className="hero__spec-text">DDR3 · DDR4 · DDR5 &amp; SSD</span>
            </div>
            <div className="hero__spec-item">
              <span className="hero__spec-code mono">03 // SUPPORT</span>
              <span className="hero__spec-text">Studio &amp; Doorstep Visits</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Asymmetric Technical Workbench Panel */}
        <motion.aside
          className="hero__panel"
          aria-label="Hardware studio quick overview"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__panel-header">
            <span className="mono hero__panel-tag">WORKBENCH // SBC-MEDAHALLI</span>
            <span className="hero__panel-dot" aria-hidden="true" />
          </div>

          {/* Custom Schematic RAM & Hardware Illustration */}
          <div className="hero__ram-art" aria-hidden="true">
            <svg viewBox="0 0 380 126" fill="none" className="hero__ram-svg">
              {/* Amber highlight burst strokes echoing reference poster */}
              <path
                d="M28 24L44 36M20 42L40 46M336 22L322 36M354 38L332 45"
                stroke="#F5B800"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* PCB Body */}
              <rect
                x="56"
                y="26"
                width="268"
                height="68"
                rx="6"
                fill="#0D5E3A"
                stroke="#1E9E63"
                strokeWidth="2"
              />
              {/* Memory IC Chips */}
              <rect x="74" y="38" width="32" height="36" rx="2" fill="#0B132B" stroke="#30416B" />
              <rect x="116" y="38" width="32" height="36" rx="2" fill="#0B132B" stroke="#30416B" />
              <rect x="158" y="38" width="32" height="36" rx="2" fill="#0B132B" stroke="#30416B" />
              <rect x="200" y="38" width="32" height="36" rx="2" fill="#0B132B" stroke="#30416B" />
              <rect x="242" y="38" width="32" height="36" rx="2" fill="#0B132B" stroke="#30416B" />
              <rect x="284" y="38" width="24" height="36" rx="2" fill="#0B132B" stroke="#30416B" />
              {/* Gold Edge Connector Pins */}
              <rect x="64" y="86" width="112" height="10" rx="1" fill="#F5B800" />
              <rect x="190" y="86" width="126" height="10" rx="1" fill="#F5B800" />
              {/* Notch */}
              <circle cx="183" cy="92" r="4" fill="#081B4B" />
              {/* Pin divider ticks */}
              <path
                d="M72 86V96M82 86V96M92 86V96M102 86V96M112 86V96M122 86V96M132 86V96M142 86V96M152 86V96M162 86V96M200 86V96M210 86V96M220 86V96M230 86V96M240 86V96M250 86V96M260 86V96M270 86V96M280 86V96M290 86V96M300 86V96"
                stroke="#081B4B"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className="hero__panel-section">
            <div className="hero__panel-label">
              <Cpu size={15} aria-hidden="true" />
              <span>RAM Upgrade Spotlight</span>
            </div>
            <div className="hero__panel-ram-row">
              <div>
                <div className="hero__panel-ram-title">DDR3 · DDR4 · DDR5</div>
                <div className="hero__panel-ram-sub">
                  Starting from <strong>{RAM_PRICING[1].priceFormatted}</strong> ({RAM_PRICING[1].label})
                </div>
              </div>
              <a href="#ram-pricing" className="hero__panel-chip mono">
                View All 5 →
              </a>
            </div>
          </div>

          <div className="hero__panel-divider" />

          <div className="hero__panel-section">
            <div className="hero__panel-label">
              <Wrench size={15} aria-hidden="true" />
              <span>Core Studio Services</span>
            </div>
            <ul className="hero__panel-services">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a href="#services" className="hero__panel-service-link">
                    <span className="mono">{svc.code}</span>
                    <span>{svc.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__panel-footer">
            <span>Grab your upgrades before prices go up!</span>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
