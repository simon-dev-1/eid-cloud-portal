import { getFileDownloadUrl } from '../services/files.service';
import { FileIcon, TrashIcon } from './icons';
import styles from './FileList.module.css';

import type { FileDto } from '../services/files.service';

interface FileListProps {
  files: FileDto[];
  isLoading: boolean;
  error: string | null;
  onDelete: (id: string) => void;
}

const formatBytes = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(1)} ${units[unitIndex]}`;
};

const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' }).format(
    new Date(iso),
  );

export const FileList = ({ files, isLoading, error, onDelete }: FileListProps) => {
  if (isLoading) {
    return <p className={styles.message}>Loading…</p>;
  }

  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  if (files.length === 0) {
    return (
      <div className={styles.empty}>
        <FileIcon size={28} className={styles.emptyIcon} />
        <p className={styles.message}>No files yet. Upload one above.</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {files.map((file) => (
        <li key={file.id} className={styles.item}>
          <span className={styles.fileIcon}>
            <FileIcon size={20} />
          </span>
          <div className={styles.details}>
            <a
              href={getFileDownloadUrl(file.id)}
              download={file.originalName}
              className={styles.name}
            >
              {file.originalName}
            </a>
            <div className={styles.metaRow}>
              <span className={styles.size}>{formatBytes(file.size)}</span>
              <span className={styles.dot}>·</span>
              <span className={styles.date}>{formatDate(file.createdAt)}</span>
            </div>
          </div>
          <button
            type="button"
            className={styles.delete}
            aria-label="Delete"
            title="Delete"
            onClick={() => onDelete(file.id)}
          >
            <TrashIcon size={16} />
          </button>
        </li>
      ))}
    </ul>
  );
};
