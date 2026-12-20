import clsx from 'clsx';
import styles from './styles.module.scss';

export type ToastsType = 'success' | 'error' | 'warning' | 'info';

type ToastProps = {
  message: string;
  type: ToastsType;
  onRemove: () => void;
} & React.HTMLAttributes<HTMLParagraphElement>;

const Toast = (props: ToastProps) => {
  const { message, type, onRemove, ...rest } = props;

  const classNamesToast = clsx(styles.toast, {
    [styles.toastSuccess]: type === 'success',
    [styles.toastError]: type === 'error',
    [styles.toastWarning]: type === 'warning',
    [styles.toastInfo]: type === 'info',
  });

  return (
    <p className={classNamesToast} {...rest}>
      <span className={styles.toastTitle}>{message}</span>
      <button
        type="button"
        className={styles.closeToast}
        onClick={onRemove}
        aria-label="Убрать тост"
      />
    </p>
  );
};

export default Toast;
