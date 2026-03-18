import { motion } from 'framer-motion';

export default function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  href,
  className = '',
  ...props 
}) {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.8rem 1.8rem',
    borderRadius: '100px',
    fontFamily: 'var(--font-heading)',
    fontWeight: '600',
    fontSize: '1rem',
    cursor: 'pointer',
    textDecoration: 'none',
    border: 'none',
    transition: 'all 0.3s ease',
  };

  const variants = {
    primary: {
      background: 'var(--accent-color)',
      color: '#ffffff', // Ensures text is always white on the accent color for both dark/light modes
      boxShadow: '0 4px 14px 0 rgba(255, 51, 102, 0.39)',
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-color)',
      border: '1px solid var(--border-color)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-color)',
      padding: '0.5rem 1rem',
    }
  };

  const style = { ...baseStyles, ...variants[variant] };

  const MotionTag = href ? motion.a : motion.button;

  return (
    <MotionTag
      href={href}
      onClick={onClick}
      style={style}
      className={className}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
