import styles from './styles.module.scss';

interface IPageSelectorProps {
  currentPage: number;
  canSelectNext: boolean;
  canSelectPrev: boolean;
  onNextClick: () => void;
  onPrevClick: () => void;
}

export const PageSelector = ({
  currentPage,
  onNextClick,
  onPrevClick,
  canSelectNext,
  canSelectPrev,
}: IPageSelectorProps) => {
  return (
    <div className={styles.pageSelector}>
      <button
        type="button"
        disabled={!canSelectPrev}
        className={`${styles.pageSelectorButton} ${!canSelectPrev ? styles.pageSelectorButtonDisabled : ''}`}
        onClick={onPrevClick}
      >
        {'<'}
      </button>
      <span className={styles.pageSelectorPage}>{currentPage}</span>

      <button
        type="button"
        disabled={!canSelectNext}
        className={`${styles.pageSelectorButton} ${!canSelectNext ? styles.pageSelectorButtonDisabled : ''}`}
        onClick={onNextClick}
      >
        {'>'}
      </button>
    </div>
  );
};
