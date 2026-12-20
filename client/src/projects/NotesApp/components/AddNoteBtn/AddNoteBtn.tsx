import styles from './styles.module.scss';

type AddNoteBtnProps = {
  onOpen?: () => void;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const AddNoteBtn = (props: AddNoteBtnProps) => {
  const { onOpen, ...rest } = props;

  return (
    <button className={styles.btn} type="button" onClick={onOpen} {...rest}>
      <span className={styles.plusIcon}>+</span>
      <span className={styles.text}>Создать заметку</span>
    </button>
  );
};

export default AddNoteBtn;
