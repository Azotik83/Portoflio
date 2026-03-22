import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VideoText({ text, videoSrc }) {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [hasHover, setHasHover] = useState(true);

  useEffect(() => {
    setHasHover(window.matchMedia('(hover: hover)').matches);
    // Update dimensions on mount and window resize
    const updateSize = () => {
      if (containerRef.current) {
        setSize({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };
    
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [text]);

  return (
    <motion.span 
      ref={containerRef} 
      style={{ 
        position: 'relative', 
        display: 'inline-flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        lineHeight: 1,
        cursor: 'pointer',
        zIndex: isHovered ? 50 : 1
      }}
      onMouseEnter={() => { if (hasHover) setIsHovered(true); }}
      onMouseLeave={() => { if (hasHover) setIsHovered(false); }}
      // onPointerDown is completely removed to prevent mobile taps from getting stuck in exploded view
    >
      {/* 1. Texte invisible pour la structure de base */}
      <span style={{ visibility: 'hidden', padding: '0 5px' }}>{text}</span>
      
      {/* 2. Vidéo Révélée en Grand (Hover) */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.8, rotate: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              position: 'absolute',
              width: '280px',
              height: '420px',
              borderRadius: '24px',
              overflow: 'hidden',
              zIndex: -1,
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
              pointerEvents: 'none'
            }}
          >
            <video 
              src={videoSrc} autoPlay loop muted playsInline 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {/* Overlay sombre pour que le texte reste lisible par-dessus */}
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(17, 17, 17, 0.4)' }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Le Texte Plein (Visible uniquement au Hover, par-dessus la grande vidéo) */}
      <motion.span
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0, color: '#ffffff' }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 900,
          pointerEvents: 'none',
          textShadow: '0 4px 15px rgba(0,0,0,0.5)'
        }}
      >
        {text}
      </motion.span>

      {/* 4. Le Masque Standard (Visible uniquement quand NON survolé) */}
      {/* Sur iOS, le masquage SVG sur un élément <foreignObject> est souvent cassé.
          Correction robuste : on place la vidéo HTML normalement, puis on superpose
          par-dessus un SVG rempli de la couleur de fond (var(--bg-color)) avec
          un trou transparent au milieu (le texte), laissant apparaître la vidéo ! */}
      {size.width > 0 && (
        <motion.div 
          initial={false}
          animate={{ opacity: isHovered ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}
        >
          {/* La vidéo joue en arrière-plan */}
          <video 
            src={videoSrc} 
            autoPlay 
            loop 
            muted 
            playsInline 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />

          {/* L'overlay SVG vient cacher les bords de la vidéo avec la couleur de fond du site */}
          <svg style={{ position: 'absolute', inset: 0 }} width="100%" height="100%">
            <defs>
              <mask id={`mask-hole-${text.replace(/\s+/g, '-')}`}>
                {/* Blanc = Opaque (on garde le fond), Noir = Transparent (on perce le trou) */}
                <rect width="100%" height="100%" fill="white" />
                <text 
                  x="50%" y="54%" 
                  dominantBaseline="middle" 
                  textAnchor="middle" 
                  fill="black"
                  fontWeight="900"
                  fontSize={size.height * 0.9}
                  style={{ fontFamily: 'inherit' }}
                >
                  {text}
                </text>
              </mask>
            </defs>
            <rect 
              width="100%" 
              height="100%" 
              fill="var(--bg-color)" 
              mask={`url(#mask-hole-${text.replace(/\s+/g, '-')})`} 
            />
          </svg>
        </motion.div>
      )}
    </motion.span>
  );
}
