import { LoginForm } from '@components/LoginForm';
import { RegisterForm } from '@components/RegisterForm';
import { useState } from 'react';

import styles from './styles.module.scss';

export const AuthForm = () => {
  const [authType, setAuthType] = useState<string>('register');

  const handleClick = () => {
    setAuthType((prevState) =>
      prevState === 'register' ? 'auth' : 'register',
    );
  };

  return (
    <div className={styles.authForm}>
      <p className={styles.authFormTitle}>
        {authType === 'register' ? 'Регистрация' : 'Авторизация'}
      </p>
      {authType === 'register' ? <RegisterForm /> : <LoginForm />}
      <div className={styles.authFormInfo}>
        <span>
          {authType === 'register' ? 'Уже есть аккаунт?' : 'Ещё нет аккаунта?'}
        </span>
        <button
          type="button"
          className={styles.authFormButton}
          onClick={handleClick}
        >
          {authType === 'register' ? 'Войти' : 'Создать аккаунт'}
        </button>
      </div>
    </div>
  );
};
