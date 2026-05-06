import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => (
  <footer className={styles.footer}>
    <div className={`container ${styles.inner}`}>
      <div className={styles.copy}>
        <h3>LifeLink</h3>
        <p>A small demo UI for a donation support network. Built with React + Vite.</p>
      </div>
      <div className={styles.links}>
        <Link to="/search">Find donors</Link>
        <Link to="/camps">Camps</Link>
        <Link to="/awareness">Awareness</Link>
        <Link to="/emergency">Emergency</Link>
      </div>
      <span className={styles.tagline}>Donate blood, save lives.</span>
    </div>
  </footer>
);

export default Footer;
