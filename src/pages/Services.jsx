import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import styles from './Services.module.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.58, ease: 'easeOut', delay },
});

const services = [
  {
    title: 'Personal Care',
    desc: 'Our carers provide sensitive, dignified support with all aspects of personal hygiene and grooming. We understand how important privacy and independence are, and always work at your pace.',
    points: ['Bathing, showering & washing', 'Dressing & undressing', 'Oral hygiene & grooming', 'Continence management', 'Skin & pressure care'],
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="#2BAF7E" strokeWidth="2" strokeLinecap="round"><circle cx="24" cy="14" r="8"/><path d="M8 44c0-8.837 7.163-16 16-16s16 7.163 16 16"/></svg>,
  },
  {
    title: 'Companionship & Social Support',
    desc: 'Loneliness can have a serious impact on health. Our companionship visits provide meaningful conversation, shared activities and the warm human connection that makes life richer.',
    points: ['Regular one-to-one visits', 'Escorting to appointments', 'Community outings & activities', 'Hobbies and interests support', 'Family liaison'],
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="#2BAF7E" strokeWidth="2" strokeLinecap="round"><path d="M20.84 8.61a5.5 5.5 0 00-7.78 0L12 9.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 24.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78zM36 10h10M36 18h10M36 26h7"/></svg>,
  },
  {
    title: 'Medication Management',
    desc: 'Taking medications correctly is critical to health. Our trained carers will prompt, administer and record all medications safely, communicating with pharmacies and healthcare teams on your behalf.',
    points: ['Medication prompting & reminders', 'Administering prescribed medications', 'Collecting prescriptions', 'Accurate medication records', 'Liaison with GP & pharmacist'],
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="#2BAF7E" strokeWidth="2" strokeLinecap="round"><rect x="10" y="6" width="28" height="36" rx="4"/><path d="M18 6v36M10 18h28M10 30h28"/></svg>,
  },
  {
    title: 'Domestic & Household Support',
    desc: 'A clean, safe, and well-maintained home is essential to comfort and wellbeing. We help with all the everyday tasks that keep your home running smoothly.',
    points: ['Light cleaning & hoovering', 'Laundry & ironing', 'Shopping & meal preparation', 'Washing up & tidying', 'Bed changing'],
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="#2BAF7E" strokeWidth="2" strokeLinecap="round"><path d="M6 18l18-14 18 14v24a2 2 0 01-2 2H8a2 2 0 01-2-2z"/><path d="M18 44V28h12v16"/></svg>,
  },
  {
    title: 'Night Care & Live-In Support',
    desc: 'For those who need support through the night or continuous care, our sleeping night, waking night and live-in care services provide safety and reassurance around the clock.',
    points: ['Sleeping night care', 'Waking night care', 'Live-in carers', 'Emergency overnight cover', 'Respite care for family carers'],
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="#2BAF7E" strokeWidth="2" strokeLinecap="round"><path d="M28 8A16 16 0 1 0 44 24 16 16 0 0 0 28 8zM8 24H4M24 8V4M40 24h4M24 40v4"/></svg>,
  },
  {
    title: 'Specialist & Complex Care',
    desc: 'We have extensive experience supporting people with complex and long-term health conditions. Our specialist carers work alongside nurses, therapists and clinicians to deliver joined-up care.',
    points: ['Dementia & Alzheimer\'s care', 'Parkinson\'s disease support', 'Post-stroke rehabilitation', 'End-of-life & palliative care', 'Acquired brain injury support'],
    icon: <svg viewBox="0 0 48 48" fill="none" stroke="#2BAF7E" strokeWidth="2" strokeLinecap="round"><path d="M24 4C13 4 4 13 4 24s9 20 20 20 20-9 20-20S35 4 24 4z"/><path d="M24 14v10l6 6"/></svg>,
  },
];

const plans = [
  {
    label: 'Starter',
    name: 'Drop-In Visits',
    price: '£22',
    unit: '/hour',
    desc: 'Perfect for independent clients needing light-touch support',
    features: ['From 30-minute visits', 'Personal care & companionship', 'Medication prompting', 'Flexible scheduling', 'Key worker assigned'],
    featured: false,
  },
  {
    label: 'Most Popular',
    name: 'Daily Support',
    price: '£19',
    unit: '/hour',
    desc: 'Comprehensive daily care with a consistent team of carers',
    features: ['Morning & evening calls', 'Full personal care', 'Domestic assistance', 'Medication management', 'Weekly review calls', 'Priority scheduling'],
    featured: true,
  },
  {
    label: 'Full Support',
    name: 'Live-In Care',
    price: 'From £900',
    unit: '/week',
    desc: 'Continuous in-home care for those with complex or ongoing needs',
    features: ['24-hour presence', 'Full care package', 'Specialist expertise', 'Family liaison included', 'Regular care reviews', 'Dedicated care manager'],
    featured: false,
  },
];

const Services = () => (
  <main>
    {/* Page Hero */}
    <section className={styles.pageHero}>
      <div className={styles.heroBg} aria-hidden />
      <motion.div
        className={styles.heroContent}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className={styles.heroTag}>CQC Regulated Care</span>
        <h1>Our <em>Services</em></h1>
        <p>Everything we do is guided by one goal: helping you live your best life, safely and independently, in your own home.</p>
      </motion.div>
    </section>

    {/* Services Detail */}
    <section className={styles.servicesSection}>
      <div className={styles.inner}>
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            className={`${styles.serviceRow} ${i % 2 === 1 ? styles.reverse : ''}`}
            {...fadeUp(0.1)}
          >
            <div className={styles.serviceText}>
              <div className={styles.serviceIcon}>{s.icon}</div>
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
              <ul className={styles.servicePoints}>
                {s.points.map(pt => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
            <div className={styles.serviceVisual}>
              <div className={styles.visualInner}>
                <div className={styles.visualIcon}>{s.icon}</div>
                <p className={styles.visualLabel}>{s.title}</p>
                <span className={styles.visualSub}>Evolving Health Care</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Pricing */}
    <section className={styles.pricingSection}>
      <div className={styles.pricingInner}>
        <motion.div {...fadeUp()}>
          <p className={styles.sectionTag}>Transparent Pricing</p>
          <h2 className={styles.sectionHeading}>Simple, <em>honest</em> pricing</h2>
          <p className={styles.sectionSub}>No hidden fees. No confusing contracts. Just straightforward pricing for quality care.</p>
        </motion.div>
        <div className={styles.pricingGrid}>
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              className={`${styles.planCard} ${p.featured ? styles.featured : ''}`}
              {...fadeUp(i * 0.1)}
            >
              <span className={styles.planLabel}>{p.label}</span>
              <h3>{p.name}</h3>
              <div className={styles.planPrice}>
                {p.price}<span>{p.unit}</span>
              </div>
              <p className={styles.planDesc}>{p.desc}</p>
              <ul className={styles.planFeatures}>
                {p.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <Button to="/contact" variant={p.featured ? 'white' : 'ghost'} size="md">
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
        <p className={styles.pricingNote}>All prices are indicative. A free home assessment will confirm your exact care package and costs. Funding through NHS continuing healthcare and local authority direct payments may be available.</p>
      </div>
    </section>

    {/* CTA */}
    <motion.section className={styles.ctaBanner} {...fadeUp()}>
      <h2>Not sure what you need?</h2>
      <p>Our care coordinators will talk you through every option — with no pressure and no obligation.</p>
      <Button to="/contact" variant="white" size="lg">Talk to Our Team</Button>
    </motion.section>
  </main>
);

export default Services;
