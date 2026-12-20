import type { HTMLAttributes } from 'react';
import { Loader } from '@/components/Loader';

import styles from './styles.module.scss';

// extends автоматически объединяет свойства из HTMLAttributes и нашего интерфейса
interface IButtonProps extends HTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  isDisabled?: boolean;
  kind?: 'primary' | 'secondary';
  type?: 'submit' | 'reset' | 'button';
}

export const Button = ({
  isLoading,
  // Умная блокировка - Кнопка блокируется автоматически при загрузке
  isDisabled = isLoading,
  children,
  kind = 'primary',
  type,
  ...props
}: IButtonProps) => {
  return (
    <button
      disabled={isDisabled}
      aria-busy={isLoading}
      type={type}
      className={`${styles.button} ${isDisabled ? styles.buttonDisabled : ''} ${kind === 'primary' ? styles.primary : styles.secondary}`}
      {...props}
    >
      {isLoading ? <Loader /> : children}
    </button>
  );
};

/*
*aria-busy="true" указывает, что элемент или его содержимое в данный момент загружается или обновляется.
?Для чего нужен?
Скринридеры озвучивают состояние элемента, например:
"Загрузка, busy" (когда aria-busy="true"),
и перестают озвучивать, когда aria-busy="false".

*data-kind={kind} - пользовательский data-атрибут (HTML5), который не имеет стандартного поведения в браузере. Он используется разработчиками для своих нужд.
*/
