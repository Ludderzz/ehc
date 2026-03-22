import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Contact.module.css';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.58, ease: 'easeOut', delay },
});

const contactDetails = [
  {
    label: 'Phone',
    value: '0800 123 4567',
    sub: 'Mon–Fri 8am–8pm · Sat 9am–5pm',
    href: 'tel:08001234567',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="1.8" strokeLinecap="round">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
      </svg>
    ),
  },
  {
    label: 'Emergency Line',
    value: '0800 123 4568',
    sub: 'Available 24 hours, 7 days',
    href: 'tel:08001234568',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#E05A7A" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4M12 16h.01"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'info@evolvinghealthcare.co.uk',
    sub: 'We aim to reply within 2 hours',
    href: 'mailto:info@evolvinghealthcare.co.uk',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="1.8" strokeLinecap="round">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
  },
  {
    label: 'Office Address',
    value: '12 Meadow Lane, Bristol, BS1 4QR',
    sub: 'Serving Bristol, Somerset & surrounding areas',
    href: 'https://maps.google.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="1.8" strokeLinecap="round">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <circle cx="12" cy="11" r="3"/>
      </svg>
    ),
  },
];

const reasonOptions = [
  'I need care for myself',
  'I need care for a family member',
  'I am a healthcare professional / referral',
  'I am interested in working for you',
  'General enquiry',
];

const Contact = () => {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    reason: '', message: '', consent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim())  e.lastName  = 'Required';
    if (!form.email.includes('@')) e.email  = 'Valid email required';
    if (!form.reason) e.reason = 'Please select a reason';
    if (!form.consent) e.consent = 'You must agree to continue';
    return e;
  };

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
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
          <span className={styles.heroTag}>We'd love to hear from you</span>
          <h1>Get in <em>Touch</em></h1>
          <p>Whether you're arranging care for the first time or have a question about an existing package, our friendly team is here to help.</p>
        </motion.div>
      </section>

      {/* Contact Layout */}
      <section className={styles.contactSection}>
        <div className={styles.inner}>

          {/* Left — info */}
          <motion.div className={styles.infoCol} {...fadeUp()}>
            <h2>Contact us</h2>
            <p>Our care coordinators are available Monday to Friday. For urgent matters outside of hours, please use our emergency line.</p>

            <div className={styles.details}>
              {contactDetails.map(d => (
                <a key={d.label} href={d.href} className={styles.detailCard} target={d.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <div className={styles.detailIcon}>{d.icon}</div>
                  <div>
                    <strong>{d.label}</strong>
                    <span>{d.value}</span>
                    <small>{d.sub}</small>
                  </div>
                </a>
              ))}
            </div>

            {/* Areas */}
            <div className={styles.areasBox}>
              <h3>Areas We Cover</h3>
              <div className={styles.areasTags}>
                {['Bristol', 'Bath', 'Weston-super-Mare', 'Clevedon', 'Nailsea', 'Portishead', 'Yate', 'Thornbury', 'Keynsham', 'Midsomer Norton'].map(a => (
                  <span key={a} className={styles.areaTag}>{a}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div className={styles.formCol} {...fadeUp(0.15)}>
            <div className={styles.formCard}>
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3>Book a Free Assessment</h3>
                    <p className={styles.formIntro}>Fill in the form and a care coordinator will be in touch within 2 working hours.</p>

                    <form onSubmit={handleSubmit} noValidate>
                      <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                          <label htmlFor="firstName">First name</label>
                          <input
                            id="firstName" name="firstName" type="text"
                            value={form.firstName} onChange={handleChange}
                            placeholder="Jane"
                            className={errors.firstName ? styles.inputError : ''}
                          />
                          {errors.firstName && <span className={styles.error}>{errors.firstName}</span>}
                        </div>
                        <div className={styles.formGroup}>
                          <label htmlFor="lastName">Last name</label>
                          <input
                            id="lastName" name="lastName" type="text"
                            value={form.lastName} onChange={handleChange}
                            placeholder="Smith"
                            className={errors.lastName ? styles.inputError : ''}
                          />
                          {errors.lastName && <span className={styles.error}>{errors.lastName}</span>}
                        </div>
                      </div>

                      <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                          <label htmlFor="email">Email address</label>
                          <input
                            id="email" name="email" type="email"
                            value={form.email} onChange={handleChange}
                            placeholder="jane@example.com"
                            className={errors.email ? styles.inputError : ''}
                          />
                          {errors.email && <span className={styles.error}>{errors.email}</span>}
                        </div>
                        <div className={styles.formGroup}>
                          <label htmlFor="phone">Phone number <small>(optional)</small></label>
                          <input
                            id="phone" name="phone" type="tel"
                            value={form.phone} onChange={handleChange}
                            placeholder="07700 900 000"
                          />
                        </div>
                      </div>

                      <div className={styles.formGroup}>
                        <label htmlFor="reason">Reason for contact</label>
                        <select
                          id="reason" name="reason"
                          value={form.reason} onChange={handleChange}
                          className={errors.reason ? styles.inputError : ''}
                        >
                          <option value="">Please select...</option>
                          {reasonOptions.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                        {errors.reason && <span className={styles.error}>{errors.reason}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label htmlFor="message">Your message <small>(optional)</small></label>
                        <textarea
                          id="message" name="message" rows={4}
                          value={form.message} onChange={handleChange}
                          placeholder="Tell us a little about what you're looking for..."
                        />
                      </div>

                      <div className={styles.consentGroup}>
                        <label className={styles.checkLabel}>
                          <input
                            type="checkbox" name="consent"
                            checked={form.consent} onChange={handleChange}
                          />
                          <span>
                            I agree to Evolving Health Care contacting me about my enquiry. View our{' '}
                            <a href="#">Privacy Policy</a>.
                          </span>
                        </label>
                        {errors.consent && <span className={styles.error}>{errors.consent}</span>}
                      </div>

                      <button type="submit" className={styles.submitBtn}>
                        Send Enquiry
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M4 10h12M10 4l6 6-6 6"/>
                        </svg>
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    className={styles.success}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className={styles.successIcon}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="#2BAF7E" strokeWidth="2" strokeLinecap="round">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M8 12l3 3 5-5"/>
                      </svg>
                    </div>
                    <h4>Thank you, {form.firstName}!</h4>
                    <p>Your enquiry has been received. One of our care coordinators will be in touch within 2 working hours.</p>
                    <p className={styles.successSub}>For urgent matters, please call <a href="tel:08001234567">0800 123 4567</a></p>
                    <button className={styles.resetBtn} onClick={() => { setForm({ firstName:'',lastName:'',email:'',phone:'',reason:'',message:'',consent:false }); setSubmitted(false); }}>
                      Send another enquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
