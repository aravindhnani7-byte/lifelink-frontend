import { Link } from 'react-router-dom';
import CampCard from '../components/CampCard';
import DonorCard from '../components/DonorCard';
import HeroIllustration from '../components/HeroIllustration';
import QuoteStrip from '../components/QuoteStrip';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import { camps, donors, overviewStats, quotes } from '../data/mockData';
import styles from './LandingPage.module.css';

const LandingPage = () => {
  const spotlightDonors = donors.slice(0, 3);
  const featuredCamps = camps.slice(0, 3);

  return (
    <>
      <section className={`section container ${styles.heroSection}`}>
        <div className={`${styles.hero} surface`}>
          <div className={styles.copy}>
            <span className="badge">Donor directory · verified camps · organ pledge awareness</span>
            <h1>Find blood donors faster, with calm and clear information.</h1>
            <p>LifeLink is a simple UI demo: browse donors, discover upcoming camps, and learn the basics of organ donation.</p>
            <div className={styles.actions}>
              <Link to="/search" className="button">
                Find donors
              </Link>
              <Link to="/camps" className="buttonSecondary">
                Browse camps
              </Link>
            </div>
            <div className={styles.quoteCloud}>
              <span className="pill">Donate blood, save lives</span>
              <span className="pill">Be the reason someone smiles today</span>
              <span className="pill">Straightforward demo data</span>
            </div>
          </div>

          <div className={styles.visual}>
            <HeroIllustration />
            <div className={styles.highlightCard}>
              <strong>Simple filters</strong>
              <p>Filter donors by blood group and availability in one place.</p>
            </div>
            <div className={styles.supportCard}>
              <strong>Human-friendly layout</strong>
              <p>Clean cards, clear labels, and no hidden magic.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="gridAuto">
          {overviewStats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionHeader
          eyebrow="Nearby hope"
          title="Spotlight donors ready to respond"
          description="This page uses sample data so you can demo the UI without wiring any backend."
          action={
            <Link to="/search" className="buttonGhost">
              Open donor list
            </Link>
          }
        />
        <div className="gridAuto">
          {spotlightDonors.map((donor) => (
            <DonorCard key={donor.id} donor={donor} />
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionHeader
          eyebrow="Verified donation camps"
          title="Join trusted blood drives and awareness events"
          description="Camp approvals, organizer details, and turnout numbers are visible before you commit."
          action={
            <Link to="/camps" className="buttonGhost">
              View all camps
            </Link>
          }
        />
        <div className="gridAuto">
          {featuredCamps.map((camp) => (
            <CampCard key={camp.id} camp={camp} />
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionHeader
          eyebrow="Words that move people"
          title="Awareness that feels personal, not clinical"
          description="Simple reminders that help people take the first step."
        />
        <QuoteStrip quotes={quotes} />
      </section>
    </>
  );
};

export default LandingPage;
