'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useIsMobile } from '@/hooks/useIsMobile';

const ROLES = [
  'AI Researcher',
  'Full Stack Developer',
  'LLM Engineer',
  'Cloud Architect',
  'Open Source Contributor',
];

const STATS = [
  { value: '3+', label: 'Years Coding' },
  { value: '5+', label: 'Projects Built' },
  { value: '1', label: 'IEEE Paper' },
  { value: '🥉', label: 'IBM ICE Day' },
];

export default function WelcomeTab() {
  const isMobile = useIsMobile();
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = ROLES[roleIdx];
    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIdx]);

  return (
    <div style={{ background: 'var(--editor-bg)', color: 'var(--editor-fg)', height: '100%', overflow: 'auto', fontFamily: 'inherit' }}>

      {/* Hero */}
      <div style={{
        padding: isMobile ? '20px 20px 16px' : '28px 40px 24px',
        borderBottom: '1px solid var(--border-color)',
        background: 'linear-gradient(135deg, var(--editor-bg) 0%, var(--sidebar-bg) 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle, var(--border-color) 1px, transparent 1px)',
          backgroundSize: '32px 32px', opacity: 0.4, pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ fontSize: '12px', color: 'var(--s-comment)', marginBottom: '12px', fontStyle: 'italic' }}>
              {'// welcome to my interactive portfolio'}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--s-keyword)', marginBottom: '6px' }}>
              {'const developer = {'}
            </div>
            <div style={{ paddingLeft: isMobile ? '12px' : '28px' }}>
              <div style={{ fontSize: '13px', marginBottom: '4px', display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '0' }}>
                <span style={{ color: 'var(--s-property)' }}>name</span>
                <span style={{ color: 'var(--s-punct)' }}>: </span>
                <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                  <span className="hero-name-top" style={{ color: 'var(--s-string)', fontFamily: "'Limelight', cursive", fontSize: isMobile ? '34px' : '60px', fontWeight: 400, letterSpacing: '-0.02em' }}>
                    &quot;Prakriti
                  </span>
                  <span className="hero-name-bottom" style={{ color: '#ff2fb3', fontFamily: "'Limelight', cursive", fontSize: isMobile ? '46px' : '80px', fontWeight: 400, letterSpacing: '-0.02em' }}>
                    Rawat&quot;
                  </span>
                </span>
                <span style={{ color: 'var(--s-punct)' }}>,</span>
              </div>
              <div style={{ fontSize: '13px', marginBottom: '4px', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ color: 'var(--s-property)' }}>role</span>
                <span style={{ color: 'var(--s-punct)' }}>:&nbsp;</span>
                <span style={{ color: 'var(--s-string)' }}>&quot;</span>
                <span style={{ color: 'var(--s-string)', minWidth: isMobile ? '140px' : '240px' }}>{displayed}</span>
                <span className="animate-blink" style={{ display: 'inline-block', width: '2px', height: '15px', background: 'var(--s-string)', marginLeft: '1px', verticalAlign: 'middle' }} />
                <span style={{ color: 'var(--s-string)' }}>&quot;</span>
                <span style={{ color: 'var(--s-punct)' }}>,</span>
              </div>
              <div style={{ fontSize: '13px', marginBottom: '4px' }}>
                <span style={{ color: 'var(--s-property)' }}>status</span>
                <span style={{ color: 'var(--s-punct)' }}>: </span>
                <span style={{ color: 'var(--s-string)' }}>&quot;open to opportunities — AI &amp; Full Stack&quot;</span>
                <span style={{ color: 'var(--s-punct)' }}>,</span>
              </div>
              <div style={{ fontSize: '13px' }}>
                <span style={{ color: 'var(--s-property)' }}>coffee</span>
                <span style={{ color: 'var(--s-punct)' }}>: </span>
                <span style={{ color: 'var(--s-const)' }}>true</span>
                <span style={{ color: 'var(--s-punct)' }}>,</span>
              </div>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--s-keyword)', marginTop: '6px' }}>{'}'}</div>
          </motion.div>
        </div>
      </div>

      <div style={{ padding: isMobile ? '16px 20px' : '24px 40px', maxWidth: '960px' }}>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }}
          style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
          {STATS.map((s) => (
            <div key={s.label} style={{
              flex: '1 1 80px',
              background: 'var(--sidebar-bg)', border: '1px solid var(--border-color)',
              borderRadius: '8px', padding: '12px 8px', textAlign: 'center',
              transition: 'border-color 0.2s, transform 0.2s, box-shadow 0.2s',
              cursor: 'default',
            }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--tab-active-top)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-color)';
                (e.currentTarget as HTMLElement).style.transform = 'none';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}>
              <div style={{ fontSize: isMobile ? '20px' : '24px', fontWeight: 300, color: 'var(--s-const)', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '10px', color: 'var(--editor-line-num)', marginTop: '6px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
