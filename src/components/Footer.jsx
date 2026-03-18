import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer style={{ padding: '2rem 0', borderTop: '1px solid var(--border-color)', marginTop: '4rem' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        
        <div>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '1.2rem' }}>
            Axel Algarin Scemama
          </span>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
            © {new Date().getFullYear()} - Tous droits réservés.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <motion.a 
            whileHover={{ y: -2, color: 'var(--accent-color)' }}
            href="https://www.linkedin.com/in/axel-algarin-scemama-5293923ab/" 
            target="_blank" 
            rel="noreferrer"
            style={{ color: 'var(--text-color)', fontWeight: 500, textDecoration: 'none' }}
          >
            LinkedIn
          </motion.a>
          <motion.a 
            whileHover={{ y: -2, color: 'var(--accent-color)' }}
            href="https://www.instagram.com/ako.day/" 
            target="_blank" 
            rel="noreferrer"
            style={{ color: 'var(--text-color)', fontWeight: 500, textDecoration: 'none' }}
          >
            Instagram
          </motion.a>
        </div>

      </div>
    </footer>
  );
}
