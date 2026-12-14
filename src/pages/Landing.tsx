import { Link } from 'react-router';
import { Brand } from '../components/Brand';
import {
  ArrowRightIcon,
  EyeOffIcon,
  GitHubIcon,
  GlobeIcon,
  KeyIcon,
  LockIcon,
  ScanIcon,
  ShieldIcon,
} from '../components/icons';
import styles from './Landing.module.css';

const steps = [
  {
    icon: ScanIcon,
    title: 'Scan',
    body: 'Scan the QR code with the swiyu Wallet to begin verification.',
  },
  {
    icon: ShieldIcon,
    title: 'Verify',
    body: 'Present your e-ID; the verifier confirms your identity.',
  },
  {
    icon: KeyIcon,
    title: 'Unlock',
    body: 'Your vault key is released and your files decrypt locally.',
  },
];

const features = [
  {
    icon: LockIcon,
    title: 'Client-side encryption',
    body: 'Files are encrypted in your browser before they ever leave your device.',
  },
  {
    icon: EyeOffIcon,
    title: 'Zero-knowledge',
    body: 'Your master key stays in your hands, so the host can never read your files.',
  },
  {
    icon: ShieldIcon,
    title: 'Swiss e-ID',
    body: 'Identity verified through the Swiss e-ID (swiyu) trust infrastructure.',
  },
];

export const Landing = () => (
  <div className={styles.page}>
    <header className={styles.nav}>
      <Link to="/" className={styles.navBrand}>
        <Brand />
      </Link>
      <nav className={styles.navLinks}>
        <Link to="/info" className={styles.navLink}>
          About
        </Link>
        <Link to="/unlock" className={styles.navCta}>
          Unlock
        </Link>
      </nav>
    </header>

    <main className={styles.hero}>
      <span className={styles.badge}>Swiss e-ID · zero-knowledge · beta</span>
      <h1 className={styles.title}>
        Your files, encrypted.
        <br />
        <span className={styles.titleAccent}>Unlocked by your e-ID.</span>
      </h1>
      <p className={styles.subtitle}>
        An encrypted cloud vault where your identity — not a password — is the key. No accounts, no
        shared secrets, no server-readable plaintext.
      </p>
      <div className={styles.ctas}>
        <Link to="/unlock" className={styles.primary}>
          Unlock with e-ID
          <ArrowRightIcon size={18} />
        </Link>
        <Link to="/info" className={styles.secondary}>
          How it works
        </Link>
      </div>
    </main>

    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Three steps to your vault</h2>
      <div className={styles.grid}>
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className={styles.card}>
              <span className={styles.cardIcon}>
                <Icon size={22} />
              </span>
              <h3 className={styles.cardTitle}>{step.title}</h3>
              <p className={styles.cardBody}>{step.body}</p>
            </div>
          );
        })}
      </div>
    </section>

    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Private by design</h2>
      <div className={styles.grid}>
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className={styles.card}>
              <span className={styles.cardIcon}>
                <Icon size={22} />
              </span>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardBody}>{feature.body}</p>
            </div>
          );
        })}
      </div>
    </section>

    <footer className={styles.footer}>
      <Brand />
      <p className={styles.footerNote}>Beta · Sandbox Wallet · not a production service</p>
      <nav className={styles.footerLinks} aria-label="Links">
        <a
          href="https://swiyu.admin.ch/en"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
        >
          <GlobeIcon size={15} />
          swiyu — Swiss e-ID
        </a>
        <a
          href="https://github.com/simon-dev-1/eid-cloud-portal"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
        >
          <GitHubIcon size={15} />
          Portal source
        </a>
        <a
          href="https://github.com/simon-dev-1/eid-cloud-service"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
        >
          <GitHubIcon size={15} />
          Service source
        </a>
      </nav>
    </footer>
  </div>
);
