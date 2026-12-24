import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import useToast from '@/hooks/useToast';
import { Button } from '@/projects/NotesApp/components/Button';
import styles from './styles.module.scss';

export const LogoutButton = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:4000/logout', {
        method: 'POST',
        credentials: 'include',
      });

      // Очищаем кеш и устанавливаем null
      queryClient.setQueryData(['users', 'me'], null);

      addToast({ message: 'Выход выполнен успешно!', type: 'success' });
      navigate('/register', { replace: true });
    } catch (error) {
      console.error('Ошибка при выходе:', error);
      addToast({ message: 'Ошибка при выходе', type: 'error' });
    }
  };

  return (
    <div className={styles.logoutBtnWrapper}>
      <Button type="button" kind="secondary" onClick={handleLogout}>
        Выйти
      </Button>
    </div>
  );
};
