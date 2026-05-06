import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { to: '/', label: 'Home' },
    { to: '/search', label: 'Find donors' },
    { to: '/camps', label: 'Camps' },
    { to: '/awareness', label: 'Awareness' },
    { to: '/emergency', label: 'Emergency' },
  ];

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} onClick={() => setMenuOpen(false)}>
          <span className={styles.brandIcon}>+</span>
          <span>
            LifeLink
            <small>Blood &amp; Organ Donation Network</small>
          </span>
        </Link>

        <button className={styles.menuButton} onClick={() => setMenuOpen((value) => !value)} type="button">
          Menu
        </button>

        <div className={`${styles.panel} ${menuOpen ? styles.panelOpen : ''}`}>
          <nav className={styles.nav}>
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.controls}>
            <Link to="/emergency" className="button" onClick={() => setMenuOpen(false)}>
              Post emergency request
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
