'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '@/lib/content/skills';

const ALL = 'All';

// Flatten all skills for the "All" view
const allSkills = skillCategories.flatMap((cat) =>
  cat.skills.map((s) => ({ ...s, category: cat.category }))
);

// Category accent colors
const CAT_COLORS: Record<string, string> = {
  'AI / ML & Generative AI': 'var(--s-const)',
  'Cloud & DevOps':          'var(--s-function)',
  'Backend & APIs':          'var(--s-string)',
  'Data & Tools':            'var(--s-number)',
};

export default function SkillsTab() {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [search, setSearch] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const categories = [ALL, ...skillCategories.map((c) => c.category)];

  const visibleSkills = useMemo(() => {
    const base =
      activeCategory === ALL
        ? allSkills
        : allSkills.filter((s) => s.category === activeCategory);

    if (!search.trim()) return base;
    return base.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [activeCategory, search]);

  const accentColor =
    activeCategory === ALL ? 'var(--tab-active-top)' : CAT_COLORS[activeCategory] ?? 'var(--tab-active-top)';

  return (
    <div style={{
      background: 'var(--editor-bg)', height: '100%', overflow: 'auto',
      color: 'var(--editor-fg)', fontFamily: 'inherit', position: 'relative'
    }}>
      {/* Ambient glassmorphic light matching the Projects tab */}
      <div style={{ position: 'absolute', top: '15%', left: '5%', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(203,166,247,0.06) 0%, transparent 60%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(137,220,235,0.04) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 36px 48px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ marginBottom: '24px' }}
        >
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-h1)', fontWeight: 700, margin: '0 0 12px', color: 'var(--editor-fg)', letterSpacing: '-0.02em' }}>
            Skills Catalog
          </h1>
          <p style={{ margin: 0, fontSize: '15px', color: 'var(--editor-line-num)', lineHeight: 1.6, maxWidth: '500px' }}>
            {allSkills.length} technologies spanning {skillCategories.length} core domains. Filter by category or enter a specific tool below.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}
          style={{ marginBottom: '20px', position: 'relative' }}
        >
          <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: isSearchFocused ? accentColor : 'var(--border-color)', transition: 'color 0.3s', pointerEvents: 'none' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <motion.div
            animate={{ boxShadow: isSearchFocused ? `0 0 0 2px rgba(255,255,255,0.05), 0 4px 20px -5px ${accentColor}40` : '0 4px 10px rgba(0,0,0,0.1)' }}
            style={{ borderRadius: '12px', transition: 'box-shadow 0.3s ease' }}
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              placeholder="Search dependencies, tools, or languages..."
              style={{
                width: '100%', boxSizing: 'border-box',
                background: 'rgba(30, 30, 46, 0.5)',
                backdropFilter: 'blur(10px)',
                border: `1px solid ${isSearchFocused ? accentColor : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '12px', color: 'var(--editor-fg)',
                fontFamily: 'inherit', fontSize: '14px',
                padding: '14px 16px 14px 44px', outline: 'none',
                transition: 'border-color 0.3s ease, background 0.3s ease',
              }}
            />
          </motion.div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const color = cat === ALL ? 'var(--tab-active-top)' : CAT_COLORS[cat] ?? 'var(--tab-active-top)';
            
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={!isActive ? { scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' } : {}}
                whileTap={{ scale: 0.95 }}
                animate={{
                  backgroundColor: isActive ? `${color}20` : 'rgba(30, 30, 46, 0.4)',
                  borderColor: isActive ? color : 'rgba(255,255,255,0.05)',
                  color: isActive ? color : 'var(--editor-line-num)',
                  boxShadow: isActive ? `0 0 16px ${color}30` : 'none'
                }}
                style={{
                  padding: '8px 20px', borderRadius: '30px', fontSize: '13px',
                  fontWeight: isActive ? 600 : 500, fontFamily: 'inherit',
                  border: '1px solid transparent',
                  backdropFilter: 'blur(8px)',
                  cursor: 'pointer', outline: 'none',
                  display: 'flex', alignItems: 'center', gap: '8px',
                  transition: 'color 0.3s ease'
                }}
              >
                {cat !== ALL && (
                  <span style={{ 
                    display: 'block', width: '8px', height: '8px', borderRadius: '50%',
                    backgroundColor: isActive ? color : CAT_COLORS[cat],
                    boxShadow: isActive ? `0 0 8px ${color}` : 'none',
                    opacity: isActive ? 1 : 0.5
                  }} />
                )}
                {cat}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skill Chips / Grid */}
        <motion.div
          layout
          style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', minHeight: '80px', alignContent: 'flex-start' }}
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{ color: 'var(--activity-inactive)', fontSize: '14px', fontStyle: 'italic', padding: '20px', width: '100%', textAlign: 'center' }}
              >
                No technological matches found for "{search}".
              </motion.div>
            ) : (
              visibleSkills.map((skill, i) => {
                const color = CAT_COLORS[skill.category] ?? 'var(--tab-active-top)';
                
                return (
                  <motion.div
                    layout
                    key={skill.name + skill.category}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ 
                      layout: { type: 'spring', stiffness: 200, damping: 20 },
                      opacity: { duration: 0.2 },
                      scale: { duration: 0.2 }
                    }}
                    whileHover={{ 
                      scale: 1.05, 
                      y: -4,
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      borderColor: color,
                      boxShadow: `0 8px 24px -5px ${color}40`,
                      color: '#fff'
                    }}
                    style={{
                      padding: '10px 20px', borderRadius: '12px', fontSize: '14px', fontWeight: 500,
                      border: '1px solid rgba(255,255,255,0.04)',
                      background: 'rgba(30,30,46,0.5)',
                      backdropFilter: 'blur(8px)',
                      color: 'var(--editor-fg)',
                      cursor: 'default',
                      display: 'flex', alignItems: 'center', gap: '10px',
                      userSelect: 'none',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                      transition: 'color 0.3s ease'
                    }}
                  >
                    {/* Pulsing indicator dot on hover handled by framer animation variants on the parent if needed, but we can just use a simple dot */}
                    <span style={{
                      display: 'inline-block', width: '6px', height: '6px',
                      borderRadius: '50%', background: color,
                      boxShadow: `0 0 6px ${color}`,
                      opacity: 0.8
                    }} />
                    {skill.name}
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
}
