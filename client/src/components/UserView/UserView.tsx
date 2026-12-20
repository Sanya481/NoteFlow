import useUser from '@/hooks/useUser';
import styles from './style.module.scss';

export const UserView = () => {
  // console.log('userView', user)
  const { user } = useUser();

  if (!user) return null;

  return (
    <div className={styles.userView}>
      <div className={styles.logo}>
        {user.username.slice(0, 1).toUpperCase()}
      </div>
      <span className={styles.name}>{user.username}</span>
      <span className={styles.email}>{user.email}</span>
    </div>
  );
};
