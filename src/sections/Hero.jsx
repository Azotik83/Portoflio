import { motion } from 'framer-motion';
import Button from '../components/Button';
import Section from '../components/Section';
import VideoText from '../components/VideoText';

export default function Hero() {
  return (
    <Section id="home" className="hero-section" style={{ position: 'relative', minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 1.5rem 40px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', zIndex: 20 }}>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            padding: '0.5rem 1rem',
            borderRadius: '100px',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            fontWeight: 500,
            letterSpacing: '0.5px',
            display: 'inline-block'
          }}
        >
          👋 Bienvenue dans mon univers
        </motion.div>

        <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', letterSpacing: '-1px' }}>
          Créateur de contenu, <br />
          <VideoText text="Vidéaste" videoSrc="/assets/projects/reel.mp4" /> et Designer.
        </h1>

        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', lineHeight: 1.8 }}>
          Étudiant en Bachelor Web et Multimédia à MyDigitalSchool Grenoble. 
          Je suis activement à la recherche d'une <strong>alternance</strong> pour fusionner créativité et technique.
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', justifyContent: 'center' }}>
          <Button href="#projects" variant="primary">Découvrir mon univers</Button>
          <Button href="#contact" variant="secondary">Me contacter</Button>
        </div>

      </div>
    </Section>
  );
}
