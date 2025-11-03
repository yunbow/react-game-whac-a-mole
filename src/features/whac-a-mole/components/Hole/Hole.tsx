import styles from './Hole.module.css';

interface HoleProps {
  children: React.ReactNode;
}

export const Hole = ({ children }: HoleProps) => {
  return <div className={styles.hole}>{children}</div>;
};