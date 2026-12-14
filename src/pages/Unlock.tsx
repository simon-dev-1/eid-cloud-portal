import { useEffect } from 'react';

import { Link, useNavigate } from 'react-router';

import { Brand } from '../components/Brand';
import { QrCode } from '../components/QrCode';
import { ShieldIcon } from '../components/icons';
import { useUnlock } from '../context/unlock-context';
import { useEidUnlock } from '../hooks/useEidUnlock';
import styles from './Unlock.module.css';

export const Unlock = () => {
  const navigate = useNavigate();
  const { isUnlocked, unlock } = useUnlock();
  const { status, deeplink, result, error, handlers } = useEidUnlock();

  useEffect(() => {
    if (isUnlocked) {
      navigate('/vault');
    }
  }, [isUnlocked, navigate]);

  useEffect(() => {
    if (status === 'success' && result?.vaultId && result?.displayName && result?.masterKey) {
      unlock({
        vaultId: result.vaultId,
        displayName: result.displayName,
        masterKey: result.masterKey,
      });
      navigate('/vault');
    }
  }, [status, result, unlock, navigate]);

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <Brand />
      </header>

      <main className={styles.container}>
        <h1 className={styles.title}>Unlock your vault</h1>
        <p className={styles.subtitle}>Verify your identity with the Swiss e-ID to continue.</p>

        {status === 'idle' && (
          <div className={styles.panel}>
            <ShieldIcon size={28} className={styles.panelIcon} />
            <button type="button" className={styles.cta} onClick={() => void handlers.start()}>
              Unlock with e-ID
            </button>
          </div>
        )}

        {status === 'pending' && (
          <div className={styles.qrWrap}>
            <div className={styles.qrCard}>
              {deeplink ? (
                <QrCode value={deeplink} size={224} />
              ) : (
                <p className={styles.hint}>Preparing…</p>
              )}
            </div>
            <p className={styles.hint}>Scan with the swiyu Wallet and approve.</p>
            <p className={styles.hintMuted}>Waiting for verification…</p>
          </div>
        )}

        {status === 'error' && (
          <div className={styles.errorWrap}>
            <p className={styles.error}>{error}</p>
            <button type="button" className={styles.cta} onClick={() => void handlers.reset()}>
              Try again
            </button>
          </div>
        )}

        <Link to="/" className={styles.back}>
          ← Back home
        </Link>
      </main>
    </div>
  );
};
