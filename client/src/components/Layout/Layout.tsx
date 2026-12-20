import type { ReactNode } from 'react';
import styles from './styles.module.scss';

interface ILayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: ILayoutProps) => {
  return <div className={styles.layout}>{children}</div>;
};
