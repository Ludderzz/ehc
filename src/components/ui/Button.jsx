import { Link } from 'react-router-dom';
import styles from './Button.module.css';

const Button = ({ children, to, href, onClick, variant = 'primary', size = 'md', className = '' }) => {
  const cls = [styles.btn, styles[variant], styles[size], className].filter(Boolean).join(' ');

  if (to) return <Link to={to} className={cls}>{children}</Link>;
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button onClick={onClick} className={cls}>{children}</button>;
};

export default Button;
