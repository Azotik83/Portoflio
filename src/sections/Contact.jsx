import { motion } from 'framer-motion';
import Button from '../components/Button';
import Section from '../components/Section';
import { Mail, Download } from 'lucide-react';

export default function Contact() {
  return (
    <Section id="contact" style={{ padding: 'clamp(4rem, 10vw, 8rem) 1.5rem', textAlign: 'center' }}>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass"
        style={{
          padding: '4rem 2rem',
          borderRadius: '32px',
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', marginBottom: '1rem', lineHeight: 1.1 }}>
            Prêt à collaborer ?
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', padding: '0 1rem' }}>
            Je suis à la recherche d'une <strong>alternance</strong>. Si mon profil vous intéresse, n'hésitez pas à me contacter !
          </p>

          <a 
            href="mailto:axel.algarinscemama@yahoo.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              fontSize: 'clamp(1rem, 4vw, 1.5rem)',
              fontWeight: 600,
              color: 'var(--text-color)',
              marginBottom: '3rem',
              borderBottom: '2px solid var(--accent-color)',
              paddingBottom: '4px',
              transition: 'color 0.3s',
              wordBreak: 'break-all'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-color)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-color)'}
          >
            <Mail size={28} />
            axel.algarinscemama@yahoo.com
          </a>

          <div>
            <Button variant="primary" style={{ display: 'inline-flex', gap: '8px' }} href="/assets/cv/cv_axel.pdf" download="CV_Axel_Algarin_Scemama.pdf">
              <Download size={20} />
              Télécharger mon CV
            </Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
