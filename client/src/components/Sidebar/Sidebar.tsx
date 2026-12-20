import { LogoutButton } from '@components/LogoutButton';
import { UserView } from '@components/UserView';
import { HomeIcon } from '@icons/HomeIcon';
import { NotesIcon } from '@icons/NotesIcon';
import clsx from 'clsx';
import { Link, useLocation } from 'react-router-dom';
import useUser from '@/hooks/useUser';
import { Loader } from '../Loader';
import styles from './styles.module.scss';

const Sidebar = () => {
  const location = useLocation();
  const { isLoading } = useUser();

  if (isLoading) return <Loader />;
  // if (!user) return null

  return (
    <aside className={styles.sidebar}>
      <div className={styles.content}>
        <UserView />

        <nav className={styles.nav}>
          <Link
            to="/"
            className={clsx(
              styles.link,
              location.pathname === '/' && styles.active,
            )}
          >
            <HomeIcon className={styles.icon} />
            <span>Главная</span>
            <div className={styles.activeIndicator} />
          </Link>

          <Link
            to="/notes"
            className={clsx(
              styles.link,
              location.pathname === '/notes' && styles.active,
            )}
          >
            <NotesIcon className={styles.icon} />
            <span>Заметки</span>
            <div className={styles.activeIndicator} />
          </Link>
          {/* Здесь позже будут ссылки на проекты */}
        </nav>

        <div className={styles.footer}>
          <LogoutButton />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
