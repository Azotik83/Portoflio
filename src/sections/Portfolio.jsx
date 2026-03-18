import { useState } from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';
import ProjectModal from '../components/ProjectModal';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Création d'un Brandboard",
    category: "Identité visuelle & Design",
    hook: "Création d'un branding minimaliste et géométrique reflétant ma propre identité créative.",
    context: "Projet personnel visant à concevoir de zéro mon propre « brandboard » (planche de marque) et mon logo. L'objectif était d'obtenir une identité visuelle épurée, mémorable et déclinable sur tous mes supports.",
    process: "J'ai imaginé le logo en déstructurant les lettres de mon prénom (Axel), en traçant des lignes fortes pour aboutir à une forme asymétrique. J'ai opté pour une palette de couleurs stricte (Noir Onyx et Blanc) rehaussée d'une couleur d'accentuation (Orange vibrant) pour dynamiser les interfaces, bien qu'absente du logo lui-même.",
    result: "Une identité visuelle affirmée et résolument moderne, qui pose parfaitement les bases de mon univers graphique et de l'UI de ce portfolio.",
    image: '/assets/projects/brandboard.png'
  },
  {
    id: 2,
    title: "Affiche alternative The Batman",
    category: "Design graphique / Illustration",
    hook: "Interprétation visuelle chaotique et mélancolique de l'univers du Chevalier Noir.",
    context: "Projet de fan-art de design graphique consistant à créer une affiche de film alternative pour The Batman (2022) capturant fidèlement son atmosphère.",
    process: "J'ai structuré la chromie autour du Noir (autorité, mélancolie) et du Rouge (danger permanent). J'ai combiné la police classique des anciens films avec une typo secondaire destructurée. L'intégration s'est faite avec un gros travail de textures (trames de comics, poussière, brume) sur Photoshop, avec Gotham City en fond.",
    result: "Une affiche texturée, lourde et étouffante au rendu brut, qui retranscrit parfaitement l'ambiance torturée et très sombre du long-métrage.",
    image: '/assets/projects/batman.png'
  },
  {
    id: 3,
    title: "Compte Instagram @ako.day",
    category: "Création de contenu / Social Media",
    hook: "Stratégie de croissance organique autour du lifestyle étudiant et du développement personnel.",
    context: "Lancement d'un compte Instagram créatif, de l'élaboration de la ligne éditoriale jusqu'à la publication, dans le but de fédérer une communauté.",
    process: "Établissement d'un rythme de publication particulièrement soutenu (une vidéo par jour à l'apogée), écriture des scripts, tournage, et montage dynamique de Reels engageants en soignant particulièrement la rétention.",
    result: "Atteinte de 159 abonnés qualifiés en 28 vidéos et un cumul de plus de 50 000 vues organiques. Le format le plus performant a généré à lui seul 23K vues, 328 likes et attiré 32 nouveaux followers en un seul post.",
    image: '/assets/projects/instagram.png'
  },
  {
    id: 4,
    title: "La Dernière Rencontre",
    category: "Montage vidéo / Post-production",
    hook: "Expérience sous tension misant tout sur le rythme visuel et un sound design horrifique.",
    context: "Évaluation scolaire sous forte contrainte : mon groupe devait assurer le montage intégral d'un film tourné par une autre équipe (un rendez-vous galant virant au cauchemar face à un trouble de la personnalité).",
    process: "Le plus grand défi au montage résidait dans le sound design. Au lieu de me reposer uniquement sur l'image, j'ai construit l'ambiance de tension angoissante par le mixage sonore, jouant sur des nappes oppressantes calibrées pour faire ressentir la pression monter jusqu'à l'explosion.",
    result: "Un montage salué pour l'atmosphère pesante qu'il dégage, respectant parfaitement l'intention du scénario initial grâce à la précision du travail sur le son.",
    image: '/assets/projects/court-metrage.png'
  }
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <Section id="projects" style={{ padding: 'clamp(4rem, 10vw, 8rem) 1.5rem' }}>
      <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '3rem', textAlign: 'center' }}>
        Projets <span style={{ color: 'var(--accent-color)' }}>Sélectionnés</span>
      </h2>

      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="glass"
            style={{
              padding: '2rem',
              borderRadius: '24px',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              alignItems: 'center',
              textAlign: 'center',
              minHeight: '350px',
              transition: 'all 0.4s ease'
            }}
            whileHover={{ 
              y: -10, 
              borderColor: 'var(--accent-color)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)' 
            }}
            onClick={() => setSelectedProject(project)}
          >
            {/* Background Image & Overlay */}
            {project.image ? (
              <>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url(${project.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  zIndex: -2,
                }} />
                {/* Dark gradient overlay to ensure text readability */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(17, 17, 17, 0.95) 0%, rgba(17, 17, 17, 0.2) 100%)',
                  zIndex: -1,
                }} />
              </>
            ) : (
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'var(--border-color)',
                zIndex: -1,
                opacity: 0.3
              }} />
            )}

            <div style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              background: 'var(--bg-color)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-color)'
            }}>
              <ArrowUpRight size={20} />
            </div>

            <div>
              <span style={{ color: 'var(--accent-color)', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '0.5rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                {project.category}
              </span>
              <h3 style={{ fontSize: '1.8rem', lineHeight: 1.2, marginBottom: '0.5rem', color: '#ffffff', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{project.title}</h3>
            </div>
            
          </motion.div>
        ))}
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </Section>
  );
}
