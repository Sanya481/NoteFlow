import type { ReactNode } from 'react';
import styles from './styles.module.scss';

interface IFormFieldProps {
  label: string;
  children: ReactNode;
  errorMessage?: string;
  htmlFor: string;
}

export const FormField = ({
  children,
  label,
  errorMessage,
  htmlFor,
}: IFormFieldProps) => {
  return (
    <label className={styles.formField} htmlFor={htmlFor}>
      <span className={styles.formFieldLabel}>{label}</span>
      {children}
      {errorMessage && (
        <span className={styles.formFieldErrorText}>{errorMessage}</span>
      )}
    </label>
  );
};
