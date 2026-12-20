import { ChevronLeftIcon } from '@icons/ChevronLeftIcon';
import { ChevronRightIcon } from '@icons/ChevronRightIcon';
import clsx from 'clsx';
import styles from './styles.module.scss';

type PaginationProps = {
  pageCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

const Pagination = (props: PaginationProps) => {
  const { pageCount, currentPage, onPageChange } = props;

  const pages = Array.from({ length: pageCount }).map((_, index) => index + 1);

  return (
    <div className={styles.wrapper}>
      {pageCount > 1 && (
        <>
          <button
            className={styles.prevBtn}
            type="button"
            aria-label="Предыдущая страница"
            disabled={currentPage === 0}
            onClick={() => onPageChange(currentPage - 1)}
          >
            <ChevronLeftIcon />
          </button>
          <ul className={styles.list}>
            {pages.map((page) => (
              <li className={styles.item} key={page}>
                <button
                  className={clsx(
                    styles.button,
                    currentPage === page - 1 && styles.isActive,
                  )}
                  type="button"
                  onClick={() => onPageChange(page - 1)}
                  disabled={currentPage === page - 1}
                >
                  {page}
                </button>
              </li>
            ))}
          </ul>
          <button
            className={styles.nextBtn}
            type="button"
            aria-label="Следующая страница"
            disabled={currentPage === pageCount - 1}
            onClick={() => onPageChange(currentPage + 1)}
          >
            <ChevronRightIcon />
          </button>
        </>
      )}
    </div>
  );
};

export default Pagination;
