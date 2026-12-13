import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Zap, Info } from 'lucide-react';
import { RAM_PRICING, RAM_UPGRADE_BANNER } from '../../data/siteData';
import { getWhatsAppUrl } from '../../utils/contactLinks';
import './RamPricing.css';

const GENERATIONS = ['ALL', 'DDR3', 'DDR4', 'DDR5'];

export default function RamPricing() {
  const [selectedGen, setSelectedGen] = useState('ALL');

  const filteredItems =
    selectedGen === 'ALL'
      ? RAM_PRICING
      : RAM_PRICING.filter((item) => item.generation === selectedGen);

  return (
    <section id="ram-pricing" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-kicker">02 // Memory Upgrades</span>
            <h2 className="section-title">
              {RAM_UPGRADE_BANNER.heading} —{' '}
              <span className="ram__subheading">{RAM_UPGRADE_BANNER.subheading}</span>
            </h2>
          </div>

          {/* Generation Filter Controls */}
          <div className="ram__filter-wrap">
            <div className="ram__filters" role="group" aria-label="Filter RAM by DDR generation">
              {GENERATIONS.map((gen) => {
                const isSelected = selectedGen === gen;
                return (
                  <button
                    key={gen}
                    type="button"
                    className={`ram__filter-btn mono ${
                      isSelected ? 'ram__filter-btn--active' : ''
                    }`}
                    onClick={() => setSelectedGen(gen)}
                    aria-pressed={isSelected}
                  >
                    {gen === 'ALL' ? 'All Tiers' : gen}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Urgency Banner matching reference poster */}
        <motion.div
          className="ram__urgency-bar"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="ram__urgency-icon" aria-hidden="true">
            <Zap size={18} />
          </span>
          <span className="ram__urgency-text">{RAM_UPGRADE_BANNER.urgencyText}</span>
        </motion.div>

        {/* Precision Hardware Pricing Ledger */}
        <div className="ram__ledger" role="list" aria-label="RAM upgrade pricing">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              role="listitem"
              className="ram__row"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.32, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="ram__spec-col">
                <span className="ram__gen-tag mono">{item.generation}</span>
                <div>
                  <h3 className="ram__label">{item.label}</h3>
                  <p className="ram__usecase">{item.useCase}</p>
                </div>
              </div>

              <div className="ram__price-col">
                <span className="ram__price mono">{item.priceFormatted}</span>
                {item.badgeLabel && (
                  <span
                    className={`ram__badge ${
                      item.badgeType === 'mrp' ? 'ram__badge--mrp' : 'ram__badge--percent'
                    }`}
                  >
                    {item.badgeType === 'mrp' ? (
                      <>
                        <span>MRP: </span>
                        <s>{item.mrpFormatted}</s>
                      </>
                    ) : (
                      item.badgeLabel
                    )}
                  </span>
                )}
              </div>

              <div className="ram__action-col">
                <a
                  href={getWhatsAppUrl(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm ram__cta"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Enquire</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Honest Compatibility Note */}
        <div className="ram__note">
          <Info size={18} aria-hidden="true" />
          <p>{RAM_UPGRADE_BANNER.compatibilityNote}</p>
        </div>
      </div>
    </section>
  );
}
