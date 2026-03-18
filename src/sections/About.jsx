import { motion } from 'framer-motion';
import Section from '../components/Section';
import { Share2, Video, PenTool } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export default function About() {
  // The 'pillars' array is no longer used directly in the render,
  // its content is moved inline into the new motion.div structure.
  // Keeping it commented out or removing it is an option, but for faithful
  // reproduction of the instruction, I'll assume the instruction implies
  // the new structure replaces the old one, making this array obsolete.
  // const pillars = [
  //   {
  //     title: "Social Media",
  //     description: "Stratégie, création de contenu (ex: @ako.day) et engagement de communauté.",
  //     icon: <Share2 size={32} color="var(--accent-color)" />
  //   },
  //   {
  //     title: "Montage Vidéo",
  //     description: "Post-production, rythme et storytelling visuel pour des formats courts ou longs.",
  //     icon: <Video size={32} color="var(--accent-color)" />
  //   },
  //   {
  //     title: "Design",
  //     description: "Identité visuelle, illustration et création graphique impactante.",
  //     icon: <PenTool size={32} color="var(--accent-color)" />
  //   }
  // ];

  return (
    <Section id="about" style={{ padding: 'clamp(4rem, 10vw, 8rem) 1.5rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '4rem' }}>
        
        <div style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <motion.img 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            src="/assets/profile/axel.jpg" 
            alt="Axel Algarin Scemama" 
            style={{ 
              width: 'clamp(100px, 20vw, 150px)', height: 'clamp(100px, 20vw, 150px)', 
              borderRadius: '50%', objectFit: 'cover', 
              marginBottom: '2rem', border: '3px solid var(--accent-color)',
              background: 'var(--card-bg)',
              color: 'transparent'
            }} 
          />
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Hybride par nature, <br/>
            <span style={{ color: 'var(--text-muted)' }}>créatif par passion.</span>
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
            Mon profil est orienté vers les Réseaux Sociaux et la Vidéo, avec un fort attrait et de solides compétences en Design. J'aime concevoir des expériences visuelles globales allant de la charte graphique globale (Brandboard) au contenu vidéo dynamique prêt pour les réseaux.
          </p>
        </div>

        {/* Les 3 piliers avec effet Stagger */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', width: '100%', marginTop: '2rem' }}
        >
          {[
            { title: 'Social Media', desc: "Stratégie, création de contenu et gestion de communauté.", icon: '📱' },
            { title: 'Vidéo', desc: "Cadrage, montage dynamique et sound design immersif.", icon: '🎬' },
            { title: 'Design', desc: "Identité visuelle, UI/UX et création graphique impactante.", icon: '✨' }
          ].map((skill, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="glass"
              style={{
                padding: '2.5rem 1.5rem',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '1rem'
              }}
              whileHover={{ y: -5, borderColor: 'var(--accent-color)' }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{skill.icon}</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0 }}>{skill.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>{skill.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </Section>
  );
}
