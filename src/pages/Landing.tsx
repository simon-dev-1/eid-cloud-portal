import { Link } from 'react-router';

import { Brand } from '../components/Brand';
import {
  ArrowRightIcon,
  EyeOffIcon,
  GitHubIcon,
  GlobeIcon,
  KeyIcon,
  LockIcon,
  LockOpenIcon,
  ScanIcon,
  ShieldIcon,
} from '../components/icons';
import styles from './Landing.module.css';

const howItWorks = [
  {
    number: '01',
    icon: KeyIcon,
    tone: 'toneBlue',
    title: 'Request',
    body: "Tap 'Unlock with e-ID'. The app starts a verification with the Swiss e-ID verifier.",
  },
  {
    number: '02',
    icon: ScanIcon,
    tone: 'toneViolet',
    title: 'Scan',
    body: 'A QR code appears. Scan it with the swiyu Wallet app.',
  },
  {
    number: '03',
    icon: ShieldIcon,
    tone: 'toneRed',
    title: 'Approve',
    body: "The wallet shows exactly what's requested — only your name — and asks you to approve.",
  },
  {
    number: '04',
    icon: EyeOffIcon,
    tone: 'toneGreen',
    title: 'Verify',
    body: 'The verifier checks your e-ID against the Swiss trust infrastructure: issuer, status, and holder binding.',
  },
  {
    number: '05',
    icon: LockOpenIcon,
    tone: 'toneAmber',
    title: 'Unlock',
    body: 'On success, your vault key is released to your browser and your files decrypt locally.',
  },
];

const features = [
  {
    icon: LockIcon,
    tone: 'toneBlue',
    title: 'Client-side encryption',
    body: 'Files are encrypted in your browser before they ever leave your device.',
  },
  {
    icon: EyeOffIcon,
    tone: 'toneViolet',
    title: 'Zero-knowledge',
    body: 'Your master key stays in your hands, so the host can never read your files.',
  },
  {
    icon: ShieldIcon,
    tone: 'toneRed',
    title: 'Swiss e-ID',
    body: 'Identity verified through the Swiss e-ID (swiyu) trust infrastructure.',
  },
];

export const Landing = () => (
  <div className={styles.page}>
    <header className={styles.nav}>
      <Brand />
      <nav className={styles.navLinks}>
        <a href="#how-it-works" className={styles.navLink}>
          How it works
        </a>
        <a href="#features" className={styles.navLink}>
          Why eid-cloud
        </a>
        <Link to="/unlock" className={styles.navCta}>
          Unlock
        </Link>
      </nav>
    </header>

    <main className={styles.hero}>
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
        <a href="#how-it-works" className={styles.secondary}>
          How it works
        </a>
      </div>
    </main>

    <section id="how-it-works" className={styles.section}>
      <h2 className={styles.sectionTitle}>How it works</h2>
      <div className={styles.timeline}>
        {howItWorks.map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.number} className={styles.step}>
              <span className={styles.stepNumber}>{step.number}</span>
              <span className={`${styles.stepIcon} ${styles[step.tone]}`}>
                <Icon size={20} />
              </span>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>

    <section id="features" className={styles.section}>
      <h2 className={styles.sectionTitle}>Private by design</h2>
      <div className={styles.grid}>
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className={styles.card}>
              <span className={`${styles.cardIcon} ${styles[feature.tone]}`}>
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
