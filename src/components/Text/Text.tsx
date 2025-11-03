import styles from './Text.module.css';

interface TextProps {
  children: React.ReactNode;
  variant?: 'title' | 'score' | 'time' | 'body';
  className?: string;
}

export const Text = ({ children, variant = 'body', className = '' }: TextProps) => {
  return (
    <span className={`${styles.text} ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};