import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

export default function Navbar({ theme, toggleTheme }) {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        padding: '1.5rem 0',
        zIndex: 100,
        background: 'var(--bg-color)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src="/logo.jpg" alt="Logo de Axel" className="logo-img" />
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '1.2rem' }}>
            Axel
          </span>
        </a>

        {/* Links */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#projects" style={{ fontWeight: 500 }} className="nav-link">Projets</a>
          <a href="#about" style={{ fontWeight: 500 }} className="nav-link">À propos</a>
          <a href="#contact" style={{ fontWeight: 500 }} className="nav-link">Contact</a>
          
          <button 
            onClick={toggleTheme}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-color)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8px',
              borderRadius: '50%',
              transition: 'background 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--card-bg)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

      </div>
    </motion.nav>
  );
}
