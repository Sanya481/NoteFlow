import styles from './styles.module.scss';

export interface ErrorMessageProps {
  error?: {
    message?: string;
    field?: string;
    suggestions?: string[];
  };
}

const ErrorMessage = ({ error }: ErrorMessageProps) => {
  if (!error) return null;
  return (
    <div className={styles.errorMessage}>
      {error.suggestions?.length && (
        <>
          <p className={styles.errorMessageTitle}>
            Возможные варианты решения:
          </p>
          {error.suggestions?.map((suggestion) => (
            <p key={suggestion}>{suggestion}</p>
          ))}
        </>
      )}
    </div>
  );
};

export default ErrorMessage;
