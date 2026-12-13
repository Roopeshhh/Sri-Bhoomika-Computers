import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Laptop,
  MonitorCog,
  Cpu,
  AppWindow,
  Gauge,
  MessageCircle,
  Check,
  ChevronRight,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../../data/siteData';
import { getCallUrl, getWhatsAppUrl } from '../../utils/contactLinks';
import './Services.css';

const ICON_MAP = {
  Laptop,
  MonitorCog,
  Cpu,
  AppWindow,
  Gauge,
};

export default function Services() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const activeService = SERVICES.find((item) => item.id === activeId) || SERVICES[0];
  const ActiveIcon = ICON_MAP[activeService.icon] || Cpu;

  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-kicker">01 // Computer Services</span>
            <h2 className="section-title">Practical Hardware &amp; Software Care</h2>
          </div>
          <p className="section-lead">
            Select any service below to inspect what is covered and start a direct
            WhatsApp enquiry pre-filled with that service.
          </p>
        </div>

        <div className="services__workbench">
          {/* Interactive Service List */}
          <div className="services__list" role="tablist" aria-label="Computer services">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.icon] || Cpu;
              const isActive = service.id === activeId;

              return (
                <div
                  key={service.id}
                  className={`services__card-wrap ${isActive ? 'services__card-wrap--active' : ''}`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`service-panel-${service.id}`}
                    id={`service-tab-${service.id}`}
                    className={`services__item ${isActive ? 'services__item--active' : ''}`}
                    onClick={() => setActiveId(service.id)}
                  >
                    <span className="services__item-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>

                    <span className="services__item-body">
                      <span className="services__item-meta mono">{service.code}</span>
                      <span className="services__item-title">{service.title}</span>
                      <span className="services__item-summary">{service.summary}</span>
                    </span>

                    <span className="services__item-arrow" aria-hidden="true">
                      <ChevronRight size={18} />
                    </span>
                  </button>

                  {/* Mobile / Tablet Inline Detail Accordion */}
                  {isActive && (
                    <div
                      className="services__inline-detail"
                      id={`service-panel-mobile-${service.id}`}
                    >
                      <p className="services__detail-text">{service.details}</p>
                      <ul className="services__detail-list">
                        {service.highlights.map((point) => (
                          <li key={point}>
                            <Check size={15} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="services__inline-actions">
                        <a
                          href={getWhatsAppUrl(service.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-whatsapp btn-sm"
                        >
                          <MessageCircle size={16} aria-hidden="true" />
                          <span>Enquire on WhatsApp</span>
                        </a>
                        <a href={getCallUrl()} className="btn btn-secondary btn-sm">
                          <Phone size={15} aria-hidden="true" />
                          <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Sticky Specification Detail Panel */}
          <div className="services__detail-column">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                id={`service-panel-${activeService.id}`}
                role="tabpanel"
                aria-labelledby={`service-tab-${activeService.id}`}
                className="services__detail-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="services__detail-top">
                  <span className="services__detail-badge mono">{activeService.code}</span>
                  <span className="services__detail-mode">{activeService.serviceMode}</span>
                </div>

                <div className="services__detail-head">
                  <span className="services__detail-icon" aria-hidden="true">
                    <ActiveIcon size={24} />
                  </span>
                  <h3 className="services__detail-title">{activeService.title}</h3>
                </div>

                <p className="services__detail-text">{activeService.details}</p>

                <div className="services__detail-subhead mono">WHAT THIS INCLUDES</div>
                <ul className="services__detail-list">
                  {activeService.highlights.map((point) => (
                    <li key={point}>
                      <Check size={16} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="services__detail-actions">
                  <a
                    href={getWhatsAppUrl(activeService.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Enquire: {activeService.shortLabel}</span>
                  </a>

                  {activeService.id === 'ram-ssd-upgrades' && (
                    <a href="#ram-pricing" className="btn btn-secondary">
                      <span>View RAM Pricing</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
