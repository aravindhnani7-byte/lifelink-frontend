import { Outlet, useLocation } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';
import styles from './AppShell.module.css';

const AppShell = () => {
  const location = useLocation();
  const hideFooter = location.pathname === '/emergency';

  return (
    <div className={styles.shell}>
      <div className={styles.orbOne} />
      <div className={styles.orbTwo} />
      <Navbar />
      <main>
        <Outlet />
      </main>
      {hideFooter ? null : <Footer />}
    </div>
  );
};

export default AppShell;
