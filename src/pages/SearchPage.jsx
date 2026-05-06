import { useMemo, useState } from 'react';
import DonorCard from '../components/DonorCard';
import FilterBar from '../components/FilterBar';
import SectionHeader from '../components/SectionHeader';
import { donors } from '../data/mockData';
import styles from './SearchPage.module.css';

const SearchPage = () => {
  const [filters, setFilters] = useState({ bloodGroup: '', radius: 10 });
  const [banner, setBanner] = useState('');

  const visibleDonors = useMemo(() => {
    const radius = Number(filters.radius) || 10;
    return donors.filter((donor) => {
      if (filters.bloodGroup && donor.bloodGroup !== filters.bloodGroup) {
        return false;
      }
      return donor.distanceKm <= radius;
    });
  }, [filters.bloodGroup, filters.radius]);

  const handleRequestContact = (donor) => {
    setBanner(`Request sent. You can contact ${donor.name} through your app workflow (demo message).`);
  };

  return (
    <section className="section container">
      <SectionHeader
        eyebrow="Donor directory"
        title="Find nearby donors"
        description="This is a simple, mock-data page: no login, no API calls, and no background polling."
      />

      <FilterBar
        filters={filters}
        onChange={(next) => setFilters((current) => ({ ...current, ...next }))}
        onReset={() => setFilters({ bloodGroup: '', radius: 10 })}
        locationStatus="Showing sample results near Bengaluru"
        action={
          <button type="button" className="button" onClick={() => setBanner('')}>
            Clear message
          </button>
        }
      />

      {banner ? <p className={styles.banner}>{banner}</p> : null}

      <div className="section">
        <SectionHeader
          eyebrow="Results"
          title={`${visibleDonors.length} donors found`}
          description="Tip: change the blood group filter to see different results."
        />
        <div className={styles.donorGrid}>
          {visibleDonors.map((donor) => (
            <DonorCard key={donor.id} donor={donor} onRequestContact={handleRequestContact} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SearchPage;
