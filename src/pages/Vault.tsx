import { useEffect } from 'react';

import { useNavigate } from 'react-router';

import { Brand } from '../components/Brand';
import { FileList } from '../components/FileList';
import { UploadForm } from '../components/UploadForm';
import { LockIcon } from '../components/icons';
import { useUnlock } from '../context/unlock-context';
import { useFileList } from '../hooks/useFileList';
import styles from './Vault.module.css';

const initials = (name: string | null): string =>
  name
    ? name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : '';

const VaultContent = () => {
  const { displayName, lock } = useUnlock();
  const { data, isLoading, error, handlers } = useFileList();

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <Brand />
        <div className={styles.actions}>
          <div className={styles.user}>
            <span className={styles.avatar}>{initials(displayName)}</span>
            <span className={styles.welcome}>{displayName}</span>
          </div>
          <button type="button" className={styles.lock} onClick={lock}>
            <LockIcon size={16} />
            Lock
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <UploadForm onUploaded={() => void handlers.refresh()} />
        <FileList files={data} isLoading={isLoading} error={error} onDelete={handlers.remove} />
      </main>
    </div>
  );
};

export const Vault = () => {
  const navigate = useNavigate();
  const { isUnlocked } = useUnlock();

  useEffect(() => {
    if (!isUnlocked) {
      navigate('/unlock');
    }
  }, [isUnlocked, navigate]);

  if (!isUnlocked) {
    return null;
  }

  return <VaultContent />;
};
