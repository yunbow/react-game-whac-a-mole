import styles from './Mole.module.css';

interface MoleProps {
  isActive: boolean;
  isWhacked: boolean;
  onClick: () => void;
}

export const Mole = ({ isActive, isWhacked, onClick }: MoleProps) => {
  const className = [
    styles.mole,
    isActive && styles.active,
    isWhacked && styles.whacked,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={className} onClick={onClick} />;
};