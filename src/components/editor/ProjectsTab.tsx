'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/lib/content/projects';

export default function ProjectsTab() {
  const [hovered, setHovered] = useState<number | null>(null);

  // Modern spring physics for the grid entrance
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30, scale: 0.95, filter: 'blur(10px)' },
    show: { 
      opacity: 1, y: 0, scale: 1, filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 100, damping: 15 } as const
    }
  };

  return (
    <div style={{ background: 'var(--editor-bg)', height: '100%', overflow: 'auto', color: 'var(--editor-fg)', fontFamily: 'inherit' }}>
      {/* Subtle ambient light behind the grid */}
      <div style={{ position: 'absolute', top: '10%', right: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(203,166,247,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '32px 36px 48px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ marginBottom: '36px' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-h1)', fontWeight: 700, margin: '0 0 12px', color: 'var(--editor-fg)', letterSpacing: '-0.02em' }}>
            Projects
          </h1>
          <p style={{ margin: 0, fontSize: '15px', color: 'var(--editor-line-num)', lineHeight: 1.6, maxWidth: '500px' }}>
            A selection of AI systems, cloud platforms, and research work. Hover over the cards to see them come alive.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div 
          variants={container} 
          initial="hidden" 
          animate="show"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}
        >
          {projects.map((project, i) => {
            const isHovered = hovered === project.id;

            return (
              <motion.div
                key={project.id}
                variants={item}
                onHoverStart={() => setHovered(project.id)}
                onHoverEnd={() => setHovered(null)}
                whileHover={{ y: -6, scale: 1.01 }}
                style={{
                  position: 'relative',
                  background: 'rgba(30, 30, 46, 0.4)', // Glassmorphic dark base
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '16px',
                  padding: '24px',
                  display: 'flex', flexDirection: 'column',
                  overflow: 'hidden',
                  cursor: 'default',
                  boxShadow: isHovered 
                    ? '0 20px 40px -10px rgba(0,0,0,0.5), 0 0 20px rgba(203,166,247,0.1)' 
                    : '0 4px 6px -1px rgba(0,0,0,0.1)',
                  transition: 'box-shadow 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
              >
                {/* Dynamic animated glow line at top */}
                <motion.div 
                  initial={{ width: '40px', opacity: 0.5 }}
                  animate={{ 
                    width: isHovered ? '100%' : '40px',
                    opacity: isHovered ? 1 : 0.5,
                    background: isHovered 
                      ? 'linear-gradient(90deg, var(--tab-active-top), #ff2fb3, var(--s-function))' 
                      : 'linear-gradient(90deg, var(--s-const), transparent)'
                  }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  style={{
                    position: 'absolute', top: 0, left: 0, height: '3px',
                    boxShadow: isHovered ? '0 2px 10px rgba(255, 47, 179, 0.4)' : 'none',
                  }}
                />

                {/* Ambient glow inside card on hover */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        background: 'radial-gradient(circle at 50% 0%, rgba(203,166,247,0.08) 0%, transparent 60%)',
                        pointerEvents: 'none', zIndex: 0
                      }}
                    />
                  )}
                </AnimatePresence>

                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  {/* Title row */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' }}>
                    <motion.h3 
                      animate={{ color: isHovered ? '#fff' : 'var(--s-function)' }}
                      style={{ 
                        margin: 0, fontFamily: 'var(--font-heading)', fontSize: '24px', 
                        fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.2,
                        transition: 'color 0.3s ease'
                      }}
                    >
                      {project.name}
                    </motion.h3>
                    {project.featured && (
                      <motion.span 
                        animate={{ 
                          boxShadow: isHovered ? '0 0 10px rgba(203,166,247,0.4)' : 'none',
                          y: isHovered ? -2 : 0 
                        }}
                        style={{
                          fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em',
                          color: 'var(--tab-active-top)', background: 'rgba(203,166,247,0.1)',
                          border: '1px solid rgba(203,166,247,0.3)',
                          borderRadius: '6px', padding: '4px 8px', flexShrink: 0,
                        }}
                      >
                        Featured
                      </motion.span>
                    )}
                  </div>

                  {/* Description */}
                  <p style={{ margin: '0 0 20px', fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--editor-fg)', lineHeight: '1.7', opacity: isHovered ? 0.95 : 0.75, flex: 1, transition: 'opacity 0.3s ease' }}>
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                    {project.tech.map((t, index) => (
                      <motion.span 
                        key={t} 
                        initial={{ opacity: 0.8 }}
                        animate={{ 
                          opacity: isHovered ? 1 : 0.8,
                          borderColor: isHovered ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)',
                          background: isHovered ? 'rgba(255,255,255,0.03)' : 'transparent'
                        }}
                        transition={{ duration: 0.2, delay: isHovered ? index * 0.03 : 0 }}
                        style={{
                          fontSize: '11px', color: 'var(--s-string)', fontFamily: 'var(--font-code)',
                          border: '1px solid rgba(255,255,255,0.05)',
                          borderRadius: '6px', padding: '3px 8px',
                        }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>

                  {/* Links */}
                  {(project.github || project.live) && (
                    <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                      {project.github && (
                        <motion.a 
                          href={project.github} target="_blank" rel="noopener noreferrer" 
                          whileHover={{ scale: 1.05, background: 'rgba(203,166,247,0.15)', borderColor: 'var(--s-const)' }}
                          whileTap={{ scale: 0.95 }}
                          style={{
                            fontSize: '13px', fontWeight: 500, color: 'var(--editor-fg)', textDecoration: 'none',
                            padding: '8px 16px', border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px', background: 'rgba(0,0,0,0.2)',
                            display: 'flex', alignItems: 'center', gap: '6px',
                            transition: 'color 0.2s',
                          }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                          Repository
                        </motion.a>
                      )}
                      {project.live && (
                        <motion.a 
                          href={project.live} target="_blank" rel="noopener noreferrer" 
                          whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(203,166,247,0.4)', filter: 'brightness(1.1)' }}
                          whileTap={{ scale: 0.95 }}
                          style={{
                            fontSize: '13px', fontWeight: 500, color: 'var(--btn-fg)', textDecoration: 'none',
                            padding: '8px 16px', borderRadius: '8px', background: 'var(--btn-bg)',
                            display: 'flex', alignItems: 'center', gap: '6px',
                            border: '1px solid transparent',
                          }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>
                          </svg>
                          Live Demo
                        </motion.a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
