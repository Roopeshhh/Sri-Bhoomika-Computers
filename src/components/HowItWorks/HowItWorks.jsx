import { motion } from 'framer-motion';
import { SERVICE_STEPS } from '../../data/siteData';
import './HowItWorks.css';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-kicker">04 // Simple Workflow</span>
            <h2 className="section-title">How Our Service Works</h2>
          </div>
          <p className="section-lead">
            Straightforward communication, compatibility checks before any work
            starts, and honest pricing from enquiry to handover.
          </p>
        </div>

        <ol className="steps__grid">
          {SERVICE_STEPS.map((item, idx) => (
            <motion.li
              key={item.step}
              className="steps__card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.36, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="steps__card-top">
                <span className="steps__num mono">{item.step}</span>
                <span className="steps__rule" aria-hidden="true" />
              </div>
              <h3 className="steps__title">{item.title}</h3>
              <p className="steps__desc">{item.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
