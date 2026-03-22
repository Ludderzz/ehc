import { Link } from 'react-router-dom';
import LogoMark from '../ui/LogoMark';
import styles from './Footer.module.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>
            <LogoMark size={34} />
            <div className={styles.logoText}>
              <span className={styles.logoName}>Evolving Health Care</span>
              <span className={styles.logoSub}>Domiciliary Care Agency</span>
            </div>
          </Link>
          <p>Providing compassionate, high-quality domiciliary care to help people live independently and with dignity in their own homes.</p>
          <span className={styles.cqcBadge}>CQC Registered Provider</span>
        </div>

        <div className={styles.col}>
          <h4>Services</h4>
          <ul>
            <li><Link to="/services">Personal Care</Link></li>
            <li><Link to="/services">Companionship</Link></li>
            <li><Link to="/services">Medication Support</Link></li>
            <li><Link to="/services">Domestic Support</Link></li>
            <li><Link to="/services">Night & Live-In Care</Link></li>
            <li><Link to="/services">Specialist Care</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Company</h4>
          <ul>
            <li><Link to="/">About Us</Link></li>
            <li><Link to="/">Our Team</Link></li>
            <li><Link to="/">Careers</Link></li>
            <li><Link to="/">CQC Report</Link></li>
            <li><Link to="/">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:08001234567">0800 123 4567</a></li>
            <li><a href="mailto:info@evolvinghealthcare.co.uk">info@evolvinghealthcare.co.uk</a></li>
            <li><Link to="/contact">Book Assessment</Link></li>
            <li><Link to="/contact">Refer a Client</Link></li>
            <li><a href="tel:08001234568">Emergency Line</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {year} Evolving Health Care Ltd. All rights reserved. Registered in England & Wales.</p>
        <p className={styles.legal}>
          <Link to="/">Privacy Policy</Link>
          <span>·</span>
          <Link to="/">Terms of Use</Link>
          <span>·</span>
          <Link to="/">Cookie Policy</Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
