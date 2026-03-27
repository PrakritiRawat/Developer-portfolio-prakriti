'use client';

import { motion } from 'framer-motion';
import { aboutContent } from '@/lib/content/about';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
});

const staggerChild = (i: number) => ({
  initial: { opacity: 0, x: -10 },
  animate: { opacity: 1, x: 0 },
  transition: { delay: 0.15 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
});

const INTEREST_COLORS = [
  { bg: 'rgba(203,166,247,0.1)', border: 'rgba(203,166,247,0.3)', text: '#cba6f7' },
  { bg: 'rgba(137,180,250,0.1)', border: 'rgba(137,180,250,0.3)', text: '#89b4fa' },
  { bg: 'rgba(166,227,161,0.1)', border: 'rgba(166,227,161,0.3)', text: '#a6e3a1' },
  { bg: 'rgba(249,226,175,0.1)', border: 'rgba(249,226,175,0.3)', text: '#f9e2af' },
  { bg: 'rgba(243,139,168,0.1)', border: 'rgba(243,139,168,0.3)', text: '#f38ba8' },
];

const FACT_ACCENTS = [
  'var(--s-const)', 'var(--s-function)', 'var(--s-string)',
  'var(--tab-active-top)', 'var(--s-number)',
];

export default function AboutTab() {
  const { name, role, location, bio, interests, links } = aboutContent;

  return (
    <div style={{
      background: 'var(--editor-bg)',
      height: '100%',
      overflow: 'auto',
      color: 'var(--editor-fg)',
      fontFamily: 'var(--font-body)',
    }}>
      {/* Ambient orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div className="animate-orb" style={{
          position: 'absolute', top: '-60px', right: '8%',
          width: '300px', height: '300px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(203,166,247,0.07) 0%, transparent 70%)',
        }} />
        <div className="animate-orb" style={{
          position: 'absolute', bottom: '15%', left: '-40px',
          width: '260px', height: '260px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(137,180,250,0.06) 0%, transparent 70%)',
          animationDelay: '-3s',
        }} />
      </div>

      <div style={{ padding: 'var(--sp-6) var(--sp-6) var(--sp-7)', position: 'relative', zIndex: 1 }}>

        {/* ── NAME + ROLE ── */}
        <motion.div {...fadeUp(0)} style={{ marginBottom: 'var(--sp-6)' }}>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '48px',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            margin: '0 0 var(--sp-2)',
            lineHeight: 1.15,
            background: 'linear-gradient(90deg, var(--editor-fg) 0%, var(--s-const) 50%, var(--tab-active-top) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {name}
          </h1>

          {/* Role badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--sp-2)',
            padding: 'var(--sp-2) var(--sp-3)',
            borderRadius: '20px', marginBottom: 'var(--sp-3)',
            background: 'rgba(203,166,247,0.1)',
            border: '1px solid rgba(203,166,247,0.25)',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-body)',
            fontWeight: 500,
            color: 'var(--s-const)',
          }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: 'var(--s-const)', display: 'inline-block',
            }} className="animate-glow" />
            {role}
          </div>

          {/* Location + email */}
          <div style={{ display: 'flex', gap: 'var(--sp-5)', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-small)', color: 'var(--editor-line-num)', display: 'flex', alignItems: 'center', gap: '5px' }}>
              📍 {location}
            </span>
            <a href={`mailto:${links.email}`} style={{
              fontFamily: 'var(--font-body)', fontSize: 'var(--text-small)',
              color: 'var(--s-function)', textDecoration: 'none',
              display: 'flex', alignItems: 'center', gap: '5px',
              transition: 'color 0.2s',
            }}
              onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--tab-active-top)'}
              onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--s-function)'}
            >
              ✉️ {links.email}
            </a>
          </div>
        </motion.div>

        {/* Gradient divider */}
        <motion.div {...fadeUp(0.05)} style={{
          height: '1px', marginBottom: 'var(--sp-6)',
          background: 'linear-gradient(90deg, var(--tab-active-top) 0%, var(--s-const) 40%, transparent 100%)',
          opacity: 0.4,
        }} />

        {/* ── ABOUT ME ── */}
        <motion.div {...fadeUp(0.1)} style={{ marginBottom: 'var(--sp-6)' }}>
          <SectionLabel label="About Me" />
          <div style={{
            padding: 'var(--sp-5)',
            borderRadius: '10px',
            background: 'var(--sidebar-bg)',
            border: '1px solid var(--border-color)',
            borderLeft: '3px solid var(--s-const)',
            display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)',
          }}>
            {bio.map((para, i) => (
              <motion.p key={i} {...staggerChild(i)} style={{
                margin: 0,
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-body)',
                fontWeight: 400,
                lineHeight: 1.75,
                color: 'var(--editor-fg)',
                opacity: 0.88,
              }}>
                {para}
              </motion.p>
            ))}
          </div>
        </motion.div>

        {/* ── CONNECT ── */}
        <motion.div {...fadeUp(0.18)} style={{ marginBottom: 'var(--sp-6)' }}>
          <SectionLabel label="Connect" />
          <div style={{ display: 'flex', gap: 'var(--sp-3)', flexWrap: 'wrap' }}>
            {[
              { label: 'GitHub',   href: links.github,              icon: '🐙', accent: 'var(--editor-fg)' },
              { label: 'LinkedIn', href: links.linkedin,            icon: '💼', accent: '#0a66c2' },
              { label: 'Email',    href: `mailto:${links.email}`,   icon: '📬', accent: 'var(--s-function)' },
            ].map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--sp-2)',
                  padding: 'var(--sp-2) var(--sp-4)',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--sidebar-bg)',
                  color: 'var(--editor-fg)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-body)',
                  fontWeight: 500,
                  transition: 'all 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = link.accent;
                  el.style.transform = 'translateY(-2px)';
                  el.style.boxShadow = `0 6px 20px rgba(0,0,0,0.2)`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = 'var(--border-color)';
                  el.style.transform = 'none';
                  el.style.boxShadow = 'none';
                }}
              >
                <span style={{ fontSize: '15px' }}>{link.icon}</span>
                {link.label}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* ── INTERESTS ── */}
        <motion.div {...fadeUp(0.26)} style={{ marginBottom: 'var(--sp-6)' }}>
          <SectionLabel label="Interests" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-2)' }}>
            {interests.map((tag, i) => {
              const c = INTEREST_COLORS[i % INTEREST_COLORS.length];
              return (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.05, duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
                  whileHover={{ y: -2, scale: 1.04, transition: { duration: 0.15 } }}
                  style={{
                    padding: 'var(--sp-2) var(--sp-3)',
                    borderRadius: '20px',
                    background: c.bg,
                    border: `1px solid ${c.border}`,
                    color: c.text,
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-small)',
                    fontWeight: 500,
                    cursor: 'default',
                    letterSpacing: '0.01em',
                  }}
                >
                  {tag}
                </motion.span>
              );
            })}
          </div>
        </motion.div>

        {/* ── QUICK FACTS ── */}
        <motion.div {...fadeUp(0.34)}>
          <SectionLabel label="Quick Facts" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)' }}>
            {[
              { icon: '🎓', label: 'Education',   value: 'B.Tech CS @ UPES Dehradun — CGPA 8.2/10' },
              { icon: '🔬', label: 'Research',    value: 'DINOv3 Brain Tumor Analysis — Under IEEE Review' },
              { icon: '🥉', label: 'Achievement', value: 'Bronze Medal — IBM ICE Day (Meal Match)' },
              { icon: '☁️', label: 'Certs',       value: 'AWS Certified Cloud Practitioner · AWS Academy Graduate' },
              { icon: '💼', label: 'Open to',     value: 'Full-time AI/ML roles, research collabs, open source' },
            ].map((fact, i) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.38 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
                whileHover={{ x: 4, transition: { duration: 0.18 } }}
                style={{
                  display: 'flex', gap: 'var(--sp-3)', alignItems: 'center',
                  padding: 'var(--sp-3) var(--sp-4)',
                  borderRadius: '8px',
                  background: 'var(--sidebar-bg)',
                  border: '1px solid var(--border-color)',
                  borderLeft: `3px solid ${FACT_ACCENTS[i % FACT_ACCENTS.length]}`,
                  transition: 'border-color 0.2s',
                  cursor: 'default',
                }}
              >
                <span style={{ fontSize: '16px', flexShrink: 0 }}>{fact.icon}</span>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '10px',
                    fontWeight: 500,
                    color: FACT_ACCENTS[i % FACT_ACCENTS.length],
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: '2px',
                  }}>
                    {fact.label}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-body)',
                    fontWeight: 400,
                    color: 'var(--editor-fg)',
                    opacity: 0.9,
                  }}>
                    {fact.value}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 'var(--sp-3)',
      marginBottom: 'var(--sp-3)',
    }}>
      <h3 style={{
        margin: 0,
        fontFamily: "'Limelight', cursive",
        fontSize: '40px',
        fontWeight: 400,
        letterSpacing: '-0.01em',
        color: 'var(--editor-fg)',
      }}>
        {label}
      </h3>
      <div style={{
        flex: 1, height: '1px',
        background: 'linear-gradient(90deg, var(--border-color), transparent)',
      }} />
    </div>
  );
}
