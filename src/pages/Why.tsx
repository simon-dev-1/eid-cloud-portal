import { Link } from 'react-router';

import { Brand } from '../components/Brand';
import { KeyIcon, LockIcon, ShieldIcon } from '../components/icons';
import styles from './Why.module.css';

const principles = [
  {
    icon: LockIcon,
    title: 'Store what you would otherwise lose',
    body: "Master passwords, MFA recovery codes, backup codes — the 'break glass' drawer of your digital life, encrypted and out of reach until you need it.",
  },
  {
    icon: KeyIcon,
    title: 'Identity is the key',
    body: 'No extra password to remember, no recovery phrase to guard. You regain access by proving who you are with the state-issued e-ID.',
  },
  {
    icon: ShieldIcon,
    title: 'Identification, not login',
    body: 'The e-ID is a proof of identity, not a login. It is used once to identify you — the app then manages its own session.',
  },
];

export const Why = () => (
  <div className={styles.page}>
    <header className={styles.topbar}>
      <Link to="/" className={styles.brandLink}>
        <Brand />
      </Link>
      <Link to="/" className={styles.back}>
        ← Back home
      </Link>
    </header>

    <main className={styles.container}>
      <h1 className={styles.title}>Your identity is the one key you can&apos;t lose.</h1>
      <p className={styles.subtitle}>
        eid-cloud is a vault for the secrets that would otherwise lock you out of your digital life
        — recovered by proving who you are with the Swiss e-ID.
      </p>

      <section className={styles.block}>
        <h2 className={styles.heading}>The problem</h2>
        <p className={styles.body}>
          Most of your digital life is protected by a password — or worse, by a handful of secrets
          you are told to write down and never lose: your password manager&apos;s master password,
          your MFA recovery codes, your backup codes. Lose those, and there is no &quot;forgot
          password&quot; button. You are simply locked out.
        </p>
      </section>

      <section className={styles.block}>
        <h2 className={styles.heading}>The idea</h2>
        <p className={styles.body}>
          There is exactly one thing you cannot misplace: who you are. The Swiss e-ID lets you prove
          your identity cryptographically, anywhere, backed by the state. eid-cloud turns that into
          a recovery key for everything else — you unlock your vault not with a password you might
          forget, but by proving your identity with the e-ID.
        </p>
      </section>

      <section className={styles.block}>
        <h2 className={styles.heading}>What eid-cloud is for</h2>
        <div className={styles.grid}>
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <div key={principle.title} className={styles.card}>
                <span className={styles.cardIcon}>
                  <Icon size={22} />
                </span>
                <h3 className={styles.cardTitle}>{principle.title}</h3>
                <p className={styles.cardBody}>{principle.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className={styles.ctaWrap}>
        <Link to="/unlock" className={styles.cta}>
          Try the sandbox
        </Link>
      </div>
    </main>
  </div>
);
