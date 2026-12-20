import styles from './styles.module.scss';

export const Loader = () => (
  <div className={styles.loader}>
    <div className={styles.loaderItem}></div>
    <div className={styles.loaderItem}></div>
    <div className={styles.loaderItem}></div>
  </div>
);
