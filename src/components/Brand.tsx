import { LockIcon } from './icons';
import styles from './Brand.module.css';

export const Brand = () => (
  <span className={styles.brand}>
    <span className={styles.mark}>
      <LockIcon size={18} />
    </span>
    <span className={styles.name}>
      eid<span className={styles.nameAccent}>-cloud</span>
    </span>
  </span>
);
