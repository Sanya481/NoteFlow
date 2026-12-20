import useToast from '@/hooks/useToast';
import styles from './styles.module.scss';
import Toast from './Toast/Toast';

const ToastsContainer = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className={styles.toastsContainer}>
      {toasts.map((toast) => {
        return (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onRemove={() => removeToast(toast.id)}
          />
        );
      })}
    </div>
  );
};

export default ToastsContainer;
