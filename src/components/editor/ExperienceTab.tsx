'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { experience } from '@/lib/content/experience';

const TYPE_COLOR: Record<string, string> = {
  'full-time':  'var(--s-function)',
  'internship': 'var(--s-const)',
  'contract':   'var(--s-string)',
  'research':   'var(--s-type)',
  'freelance':  'var(--s-number)',
};

export default function ExperienceTab() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Staggering the timeline items for a smooth entrance
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 30, x: -10, filter: 'blur(8px)' },
    show: { 
      opacity: 1, y: 0, x: 0, filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 80, damping: 14 } as const
    }
  };

  return (
    <div style={{ background: 'var(--editor-bg)', height: '100%', overflow: 'auto', color: 'var(--editor-fg)', fontFamily: 'inherit', position: 'relative' }}>
      
      {/* Ambient glassmorphic light matching the Projects/Skills tabs */}
      <div style={{ position: 'absolute', top: '10%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(203,166,247,0.05) 0%, transparent 60%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '15%', right: '-5%', width: '450px', height: '450px', background: 'radial-gradient(circle, rgba(137,220,235,0.04) 0%, transparent 65%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '32px 36px 48px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ marginBottom: '40px' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-h1)', fontWeight: 700, margin: '0 0 12px', color: 'var(--editor-fg)', letterSpacing: '-0.02em' }}>
            Experience
          </h1>
          <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--editor-line-num)', lineHeight: 1.6, maxWidth: '500px' }}>
            Professional timeline across AI research, full stack development, and cloud computing.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <motion.div variants={containerVars} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {experience.map((job, i) => {
            const isHovered = hoveredCard === job.id;
            const isLast = i === experience.length - 1;

            return (
              <motion.div
                key={job.id}
                variants={itemVars}
                onHoverStart={() => setHoveredCard(job.id)}
                onHoverEnd={() => setHoveredCard(null)}
                style={{ display: 'flex', gap: '28px', position: 'relative' }}
              >
                {/* Timeline line & dot */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: '16px', position: 'relative', zIndex: 2 }}>
                  <motion.div 
                    animate={{ 
                      boxShadow: isHovered || job.current ? '0 0 12px var(--tab-active-top), 0 0 20px rgba(203,166,247,0.4)' : 'none',
                      borderColor: job.current || isHovered ? 'var(--tab-active-top)' : 'rgba(255,255,255,0.2)',
                      backgroundColor: job.current ? 'var(--tab-active-top)' : 'var(--editor-bg)',
                      scale: isHovered ? 1.2 : 1
                    }}
                    style={{
                      width: '14px', height: '14px', borderRadius: '50%', flexShrink: 0, marginTop: '28px',
                      border: '2px solid transparent',
                      transition: 'border-color 0.3s ease, background-color 0.3s ease'
                    }} 
                  />
                  {!isLast && (
                    <motion.div 
                      animate={{ 
                        background: isHovered 
                          ? 'linear-gradient(to bottom, var(--tab-active-top), rgba(255,255,255,0.1))' 
                          : 'linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                        boxShadow: isHovered ? '0 0 8px rgba(203,166,247,0.3)' : 'none'
                      }}
                      style={{ 
                        width: '2px', flex: 1, marginTop: '8px', minHeight: '40px',
                        borderRadius: '1px',
                        transition: 'background 0.4s ease, box-shadow 0.4s ease'
                      }} 
                    />
                  )}
                </div>

                {/* Glassmorphic Experience Card */}
                <motion.div 
                  whileHover={{ x: 6, scale: 1.01 }}
                  style={{
                    flex: 1, padding: '24px 28px', marginBottom: '8px',
                    position: 'relative', overflow: 'hidden',
                    background: 'rgba(30, 30, 46, 0.4)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '16px',
                    cursor: 'default',
                    boxShadow: isHovered 
                      ? '0 20px 40px -10px rgba(0,0,0,0.5), 0 0 20px rgba(203,166,247,0.1)' 
                      : '0 4px 6px -1px rgba(0,0,0,0.1)',
                    transition: 'box-shadow 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                  }}
                >
                  {/* Dynamic animated glow line at top (simulating left border or top border glow) */}
                  <motion.div 
                    initial={{ width: '0%', opacity: 0 }}
                    animate={{ 
                      width: isHovered ? '100%' : job.current ? '40px' : '0%',
                      opacity: isHovered || job.current ? 1 : 0,
                      background: 'linear-gradient(90deg, var(--tab-active-top), #ff2fb3, var(--s-function))'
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
                          background: 'radial-gradient(circle at 0% 0%, rgba(203,166,247,0.06) 0%, transparent 60%)',
                          pointerEvents: 'none', zIndex: 0
                        }}
                      />
                    )}
                  </AnimatePresence>

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    {/* Header: Company + period */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '8px', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <motion.span 
                          animate={{ color: isHovered ? '#fff' : 'var(--editor-fg)' }}
                          style={{ fontSize: '20px', fontWeight: 700, fontFamily: 'var(--font-heading)', transition: 'color 0.3s ease' }}
                        >
                          {job.company}
                        </motion.span>
                        {job.current && (
                          <motion.span 
                            animate={{ boxShadow: isHovered ? '0 0 10px rgba(203,166,247,0.4)' : 'none' }}
                            style={{
                              fontSize: '10px', fontWeight: 700, textTransform: 'uppercase',
                              letterSpacing: '0.06em', color: 'var(--tab-active-top)',
                              background: 'rgba(203,166,247,0.1)', border: '1px solid rgba(203,166,247,0.3)', 
                              borderRadius: '6px', padding: '3px 8px',
                            }}
                          >
                            Current
                          </motion.span>
                        )}
                      </div>
                      <span style={{ fontSize: '13px', color: 'var(--editor-line-num)', whiteSpace: 'nowrap', fontFamily: 'var(--font-code)', marginTop: '4px' }}>
                        {job.period}
                      </span>
                    </div>

                    {/* Meta: Role + location */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--s-function)' }}>{job.role}</span>
                      <span style={{ color: 'rgba(255,255,255,0.1)' }}>|</span>
                      <span style={{ fontSize: '13px', color: 'var(--editor-line-num)' }}>📍 {job.location}</span>
                      <span style={{ color: 'rgba(255,255,255,0.1)' }}>|</span>
                      <span style={{
                        fontSize: '12px', color: TYPE_COLOR[job.type] ?? 'var(--editor-line-num)',
                        textTransform: 'capitalize', fontWeight: 500
                      }}>
                        {job.type}
                      </span>
                    </div>

                    {/* Description bullets */}
                    <ul style={{ margin: '0 0 20px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {job.description.map((desc, di) => (
                        <li key={di} style={{ 
                          fontSize: '14px', color: 'var(--editor-fg)', lineHeight: '1.7', 
                          opacity: isHovered ? 0.95 : 0.75, transition: 'opacity 0.3s ease'
                        }}>
                          {desc}
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {job.tech.map((t, index) => (
                        <motion.span 
                          key={t + job.id} 
                          initial={{ opacity: 0.8 }}
                          animate={{ 
                            opacity: isHovered ? 1 : 0.8,
                            borderColor: isHovered ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)',
                            background: isHovered ? 'rgba(255,255,255,0.03)' : 'transparent'
                          }}
                          transition={{ duration: 0.2, delay: isHovered ? index * 0.02 : 0 }}
                          style={{
                            fontSize: '11px', color: 'var(--s-string)', fontFamily: 'var(--font-code)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '6px', padding: '4px 10px',
                          }}
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Education section - Upgraded to match new aesthetic */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }}
          style={{ marginTop: '40px' }}>
          <div style={{
            fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-heading)', textTransform: 'uppercase',
            letterSpacing: '0.12em', color: 'var(--sidebar-header)',
            marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '16px',
            opacity: 0.6
          }}>
            Education
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(255,255,255,0.1), transparent)' }} />
          </div>

          <motion.div 
            whileHover={{ y: -4, scale: 1.01, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5), 0 0 20px rgba(203,166,247,0.05)' }}
            style={{
              padding: '24px 28px', background: 'rgba(30, 30, 46, 0.4)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px',
              position: 'relative', overflow: 'hidden', cursor: 'default',
              transition: 'box-shadow 0.4s ease'
            }}
          >
            {/* Ambient glow inside education card */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 100% 100%, rgba(203,166,247,0.04) 0%, transparent 60%)', pointerEvents: 'none', zIndex: 0 }} />
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
                <span style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--editor-fg)' }}>UPES Dehradun</span>
                <span style={{ fontSize: '13px', color: 'var(--editor-line-num)', fontFamily: 'var(--font-code)' }}>Jul 2022 – Present</span>
              </div>
              <div style={{ fontSize: '14px', color: 'var(--s-function)', marginBottom: '6px', fontWeight: 500 }}>
                B.Tech Computer Science (CCVT)
              </div>
              <div style={{ fontSize: '14px', color: 'var(--editor-line-num)', opacity: 0.8 }}>
                CGPA: <span style={{ color: 'var(--s-number)' }}>8.2</span> / 10
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}
