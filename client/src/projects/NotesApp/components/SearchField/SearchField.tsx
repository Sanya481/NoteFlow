import styles from './styles.module.scss';

const SearchField = () => {
  return (
    <label className={styles.label}>
      <span className={styles.icon}>🔍</span>
      <input className={styles.input} type="text" placeholder="Найти..." />
    </label>
  );
};

export default SearchField;
