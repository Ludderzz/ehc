import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import styles from './Home.module.css';

/* ── animation helpers ── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: 'easeOut', delay },
});

/* ── data ── */
const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="1.8">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'Personal Care',
    desc: 'Sensitive support with bathing, dressing and grooming — always delivered with dignity and respect.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="1.8">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    ),
    title: 'Companionship',
    desc: 'Regular visits for conversation and social activities — combating isolation and promoting wellbeing.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: 'Medication Support',
    desc: 'Safe prompting and administration of prescribed medications, with accurate records kept throughout.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="1.8">
        <path d="M3 3h18v18H3zM3 9h18M9 21V9"/>
      </svg>
    ),
    title: 'Domestic Support',
    desc: 'Light housekeeping, laundry, shopping and meal preparation to keep your home safe and comfortable.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Night & Live-In Care',
    desc: 'Overnight support and live-in arrangements for those who need continuous care and reassurance.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="1.8">
        <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2m2-2h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V3a1 1 0 011-1z"/>
      </svg>
    ),
    title: 'Specialist Care',
    desc: 'Experienced support for dementia, Parkinson\'s, stroke recovery and complex needs — in partnership with your clinical team.',
  },
];

const whyItems = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="2"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>,
    title: 'Fully Regulated',
    desc: 'Registered and inspected by the Care Quality Commission (CQC)',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    title: 'Consistent Carers',
    desc: 'The same familiar faces, so relationships develop and trust can truly grow',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>,
    title: 'Individual Care Plans',
    desc: 'Written with you, reviewed regularly, and adapted as your needs change over time',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
    title: '24/7 On-Call Support',
    desc: 'Our care coordinators are always available — day, night, and weekends',
  },
];

const stats = [
  { num: '500+', label: 'Clients Supported' },
  { num: '15yr',  label: 'Years Experience'  },
  { num: '98%',  label: 'Satisfaction Rate'  },
  { num: '24/7', label: 'On-call Support'    },
];

const trustItems = [
  { label: 'CQC Registered' },
  { label: 'DBS Checked Staff' },
  { label: 'Flexible Scheduling' },
  { label: 'Person-Centred Plans' },
  { label: '24/7 Phone Support' },
];

/* ══════════════════════════ */
const Home = () => (
  <main>
    {/* ── HERO ── */}
    <section className={styles.hero}>
      <div className={styles.heroBgPattern} aria-hidden />
      <div className={styles.heroLeaf} aria-hidden>
        <svg viewBox="0 0 480 480" fill="none">
          <path d="M240 480 Q480 240 240 0 Q0 240 240 480 Z" fill="#2BAF7E"/>
        </svg>
      </div>

      <div className={styles.heroInner}>
        <div className={styles.heroLeft}>
          <motion.span className={styles.heroTag} {...fadeUp(0)}>
            CQC Registered Provider
          </motion.span>
          <motion.h1 className={styles.heroH1} {...fadeUp(0.1)}>
            Care that feels<br/>like <em>home</em>
          </motion.h1>
          <motion.p className={styles.heroP} {...fadeUp(0.2)}>
            Evolving Health Care delivers compassionate, person-centred domiciliary care across the community — helping you or your loved ones live independently with dignity and confidence.
          </motion.p>
          <motion.div className={styles.heroBtns} {...fadeUp(0.3)}>
            <Button to="/services" size="lg">Our Services</Button>
            <Button to="/contact" variant="ghost" size="lg">Speak to Us</Button>
          </motion.div>
        </div>

        <motion.div
          className={styles.statsCard}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
        >
          {stats.map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* ── TRUST BAR ── */}
    <div className={styles.trustBar}>
      <div className={styles.trustInner}>
        {trustItems.map(t => (
          <div key={t.label} className={styles.trustItem}>
            <span className={styles.trustDot} />
            {t.label}
          </div>
        ))}
      </div>
    </div>

    {/* ── SERVICES OVERVIEW ── */}
    <section className={styles.section}>
      <motion.div {...fadeUp()}>
        <p className={styles.sectionTag}>What We Offer</p>
        <h2 className={styles.sectionHeading}>
          Tailored care <em>for every need</em>
        </h2>
        <p className={styles.sectionSub}>
          From a few hours a week to round-the-clock support, we build a care plan that works around you — not the other way around.
        </p>
      </motion.div>

      <div className={styles.servicesGrid}>
        {services.map((s, i) => (
          <motion.div key={s.title} className={styles.serviceCard} {...fadeUp(i * 0.08)}>
            <div className={styles.serviceIcon}>{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div className={styles.servicesLink} {...fadeUp(0.3)}>
        <Button to="/services" variant="outline">View All Services</Button>
      </motion.div>
    </section>

    {/* ── WHY US ── */}
    <section className={styles.whySection}>
      <div className={styles.whyInner}>
        <motion.div className={styles.whyLeft} {...fadeUp()}>
          <p className={styles.sectionTagLight}>Why Choose Us</p>
          <h2 className={styles.sectionHeadingLight}>
            Care you can <em>truly trust</em>
          </h2>
          <p className={styles.sectionSubLight}>
            We don't just meet standards — we set them. Every member of our team is carefully selected, thoroughly trained, and continuously supervised.
          </p>
          <ul className={styles.whyList}>
            {whyItems.map((w, i) => (
              <motion.li key={w.title} className={styles.whyItem} {...fadeUp(0.1 + i * 0.08)}>
                <div className={styles.whyIcon}>{w.icon}</div>
                <div>
                  <strong>{w.title}</strong>
                  <span>{w.desc}</span>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div className={styles.whyQuote} {...fadeUp(0.2)}>
          <div className={styles.stars}>★★★★★</div>
          <blockquote>
            "The team at Evolving Health Care have been absolutely wonderful with my father. He looks forward to his carer's visits every day — that says everything."
          </blockquote>
          <cite>— Sarah M., Family of Service User</cite>
          <div className={styles.quoteSecond}>
            <div className={styles.stars}>★★★★★</div>
            <blockquote>
              "From the first phone call I felt reassured. Professional, warm, and genuinely caring — I couldn't recommend them highly enough."
            </blockquote>
            <cite>— David K., Service User</cite>
          </div>
        </motion.div>
      </div>
    </section>

    {/* ── CTA BANNER ── */}
    <motion.section className={styles.ctaBanner} {...fadeUp()}>
      <h2>Ready to get started?</h2>
      <p>A free, no-obligation assessment with one of our care coordinators takes just 30 minutes.</p>
      <Button to="/contact" variant="white" size="lg">Book a Free Assessment</Button>
    </motion.section>
  </main>
);

export default Home;
