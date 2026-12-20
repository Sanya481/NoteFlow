import { Link } from 'react-router-dom';
import styles from './styles.module.scss';

const projects = [
  {
    id: 1,
    title: 'Заметки',
    description: 'Ваши личные заметки с тегами и поиском',
    path: '/notes',
    color: '#6366f1',
    icon: '📝',
  },
];

const Welcome = () => {
  return (
    <div className={styles.welcome}>
      <div className={styles.header}>
        <h2 className={styles.title}>Рабочее пространство</h2>
        <p className={styles.subtitle}>Выберите приложение для работы</p>
      </div>
      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <Link key={project.id} to={project.path} className={styles.card}>
            <div className={styles.cardIcon}>{project.icon}</div>
            <h3 className={styles.cardTitle}>{project.title}</h3>
            <p className={styles.cardDescription}>{project.description}</p>
            <div className={styles.cardArrow}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Welcome;
