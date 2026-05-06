import { useMemo, useState } from 'react';
import CampCard from '../components/CampCard';
import SectionHeader from '../components/SectionHeader';
import { camps } from '../data/mockData';
import styles from './CampsPage.module.css';

const CampsPage = () => {
  const [message, setMessage] = useState('');
  const [registeredLookup, setRegisteredLookup] = useState({});

  const visibleCamps = useMemo(
    () =>
      camps.map((camp) => ({
        ...camp,
        isRegistered: Boolean(registeredLookup[camp.id]),
      })),
    [registeredLookup]
  );

  const handleRegister = (camp) => {
    setRegisteredLookup((current) => ({ ...current, [camp.id]: true }));
    setMessage(`Registration saved for "${camp.title}" (demo message).`);
  };

  return (
    <section className="section container">
      <SectionHeader
        eyebrow="Donation camps"
        title="Browse upcoming camps"
        description="This page is intentionally simple: camps come from local mock data and the register button only updates local state."
      />

      {message ? <p className={styles.message}>{message}</p> : null}

      <div className="section">
        <div className="gridAuto">
          {visibleCamps.map((camp) => (
            <CampCard key={camp.id} camp={camp} onRegister={handleRegister} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CampsPage;
