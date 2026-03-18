import { motion } from 'framer-motion';

export default function Section({ children, id, className = '', delay = 0, style = {} }) {
  return (
    <motion.section
      id={id}
      className={`container ${className}`}
      style={{ padding: '6rem 2rem', ...style }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay: delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}
