import './Hero.css';
import { motion } from 'framer-motion';
import { fadeInUp, fadeIn } from '../utils/animations';

const pillars = [
  { title: 'Cost Saving', description: 'Reallocating spend on wasted entitlements' },
  { title: 'Cost Optimization', description: 'Controlling financial IT spend through actual usage' },
  { title: 'Cost Avoidance', description: 'Preventing future costs before they happen' },
];

// Certified vendor coverage (from the October 2026 company profile)
const innerVendors = ['Microsoft', 'Oracle', 'SAP', 'IBM', 'ServiceNow'];
const outerVendors = ['Salesforce', 'Adobe', 'VMware', 'Cisco', 'AWS'];

const Orbit = ({ vendors, ring }) => (
  <div className={`orbit-ring orbit-ring-${ring}`}>
    {vendors.map((v, i) => (
      <span key={v} className="orbit-slot" style={{ '--a': `${(360 / vendors.length) * i + (ring === 'outer' ? 36 : 0)}deg` }}>
        <span className="orbit-pill">{v}</span>
      </span>
    ))}
  </div>
);

const scrollToId = (id) => {
  const container = document.querySelector('.app');
  const el = document.getElementById(id);
  if (!container || !el) return;
  const top = container.scrollTop + el.getBoundingClientRect().top - container.getBoundingClientRect().top - 90;
  container.scrollTo({ top, behavior: 'smooth' });
};

const Hero = () => {
  const heroContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };

  return (
    <section className="hero hero-glass">
      <motion.div className="hero-center" variants={heroContainer} initial="hidden" animate="visible">
        <motion.div className="hero-eyebrow-pill" variants={fadeIn}>
          <span className="hero-eyebrow-dot" />
          Enterprise IT spend optimization
        </motion.div>

        <motion.h1 className="hero-title hero-title-xl" variants={fadeInUp}>
          Where Entitlement Meets <span className="hero-title-accent">Actual Usage</span>
        </motion.h1>

        <motion.p className="hero-subtitle hero-subtitle-center" variants={fadeInUp}>
          Savvy leaders are hard-wiring IT spend governance into their operating model. We function exactly where financial spend meets IT usage, with automated signals that block non-entitled consumption and shut down leakage before it becomes a cost.
        </motion.p>

        <motion.div className="hero-actions" variants={fadeInUp}>
          <button type="button" className="hero-cta-primary" onClick={() => scrollToId('contact')}>
            Get in Touch
          </button>
          <a className="hero-cta-secondary" href="/workstreams">
            Explore Our Workstreams
          </a>
        </motion.div>

        <motion.ul className="hero-pills" variants={fadeInUp}>
          {pillars.map((p) => (
            <li key={p.title} className="hero-pill">
              <span className="hero-pill-title">{p.title}</span>
              <span className="hero-pill-desc">{p.description}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.div
        className="hero-orbit"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
        aria-label="Certified expertise across Microsoft, Oracle, SAP, IBM, ServiceNow, Salesforce, Adobe, VMware, Cisco and AWS"
        role="img"
      >
        <div className="orbit-stage" aria-hidden="true">
          <span className="orbit-track orbit-track-inner" />
          <span className="orbit-track orbit-track-outer" />
          <Orbit vendors={innerVendors} ring="inner" />
          <Orbit vendors={outerVendors} ring="outer" />
          <div className="orbit-core">
            <img src="/Licentic_L.png" alt="" className="orbit-core-mark" />
          </div>
        </div>
        <p className="orbit-caption">Certified Expertise Across the Top Technology Vendors</p>
      </motion.div>
    </section>
  );
};

export default Hero;
