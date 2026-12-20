import { useScrollLock } from '@hooks/useScrollLock';
import clsx from 'clsx';
import styles from './styles.module.scss';

type ModalProps = {
  children?: React.ReactNode;
  onClose?: () => void;
  isOpen?: boolean;
};

const ModalWrapper = (props: ModalProps) => {
  const { children, onClose, isOpen = false } = props;
  useScrollLock(isOpen);

  const overlayClassNames = clsx(styles.overlay, {
    [styles.isOpen]: isOpen,
  });

  const handleKeyDown = (evt: React.KeyboardEvent) => {
    if (evt.key === 'Escape') {
      onClose?.();
    }
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: overlay закрывает модалку по клику
    // biome-ignore lint/a11y/noStaticElementInteractions: overlay закрывает модалку по клику
    <div className={overlayClassNames} onClick={onClose}>
      <div
        className={styles.content}
        role="dialog"
        onClick={(evt) => evt.stopPropagation()}
        onKeyDown={handleKeyDown}
        tabIndex={-1}
      >
        {children}
        <button
          className={styles.closeBtn}
          type="button"
          aria-label="Закрыть"
          onClick={onClose}
          // onChange={onChange}
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default ModalWrapper;
