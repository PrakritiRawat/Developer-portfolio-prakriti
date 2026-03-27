import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactTab() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Track focused inputs to cast glowing shadows
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) setSubmitted(true);
  };

  const getInputStyle = (fieldName: string): React.CSSProperties => {
    const isFocused = focusedField === fieldName;
    return {
      background: 'rgba(30, 30, 46, 0.5)',
      backdropFilter: 'blur(12px)',
      border: `1px solid ${isFocused ? 'var(--tab-active-top)' : 'rgba(255,255,255,0.08)'}`,
      borderRadius: '12px',
      color: 'var(--editor-fg)',
      fontFamily: 'inherit',
      fontSize: '14px',
      padding: '14px 18px',
      outline: 'none',
      width: '100%',
      boxSizing: 'border-box',
      boxShadow: isFocused ? '0 0 0 2px rgba(255,255,255,0.05), 0 4px 20px -5px rgba(203,166,247,0.4)' : '0 4px 10px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
    };
  };

  return (
    <div style={{ background: 'var(--editor-bg)', height: '100%', overflow: 'auto', color: 'var(--editor-fg)', fontFamily: 'inherit', position: 'relative' }}>
      
      {/* Ambient glassmorphic light matching the other tabs */}
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(203,166,247,0.06) 0%, transparent 60%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '450px', height: '450px', background: 'radial-gradient(circle, rgba(137,220,235,0.04) 0%, transparent 65%)', borderRadius: '50%', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ maxWidth: '640px', margin: '0', padding: '32px 48px 56px', position: 'relative', zIndex: 1, paddingLeft: '48px' }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ marginBottom: '32px' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-h1)', fontWeight: 700, margin: '0 0 12px', color: 'var(--editor-fg)', letterSpacing: '-0.02em' }}>
            Get in Touch
          </h1>
          <p style={{ margin: 0, fontSize: '15px', color: 'var(--editor-line-num)', lineHeight: 1.7, maxWidth: '500px' }}>
            Interested in collaborating, have a question, or just want to say hi? Drop a message below and I'll get back to you.
          </p>
        </motion.div>

        {/* Quick links (Glassmorphic Pills) */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}
          style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {[
            { label: 'prakriti.rawat.work@gmail.com', href: 'mailto:prakriti.rawat.work@gmail.com', icon: '📬', color: 'var(--s-function)' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/prakriti-rawat', icon: '💼', color: 'var(--tab-active-top)' },
            { label: 'GitHub', href: 'https://github.com/PrakritiRawat', icon: '🐙', color: 'var(--s-string)' },
          ].map((link) => (
            <motion.a 
              key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
              whileHover={{ 
                scale: 1.05, y: -4, backgroundColor: 'rgba(255,255,255,0.06)',
                borderColor: link.color,
                boxShadow: `0 8px 24px -5px ${link.color}40`,
                color: '#fff'
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 18px', borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.06)', 
                background: 'rgba(30, 30, 46, 0.4)',
                backdropFilter: 'blur(8px)',
                color: 'var(--editor-fg)', textDecoration: 'none', fontSize: '13px',
                fontWeight: 500,
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'color 0.3s ease'
              }}
            >
              <span style={{ fontSize: '15px' }}>{link.icon}</span>
              <span>{link.label}</span>
            </motion.a>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.4 }}
          style={{ height: '1px', background: 'linear-gradient(90deg, rgba(255,255,255,0.1), transparent)', marginBottom: '32px' }} 
        />

        {/* Form Container */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.5 }}>
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              style={{
                textAlign: 'center', padding: '56px 40px',
                background: 'rgba(30, 30, 46, 0.4)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                boxShadow: '0 20px 40px -10px rgba(0,0,0,0.4), 0 0 30px rgba(203,166,247,0.1)',
                position: 'relative', overflow: 'hidden'
              }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, rgba(137,220,235,0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: '48px', marginBottom: '16px', filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.4))' }}>✨</div>
                <div style={{ fontSize: '20px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--editor-fg)', marginBottom: '8px' }}>
                  Successfully Transmitted!
                </div>
                <div style={{ fontSize: '14px', color: 'var(--editor-line-num)', marginBottom: '32px', lineHeight: 1.6 }}>
                  Thank you for reaching out, {name}. I'll read your message and get back to you as soon as I can.
                </div>
                <motion.button 
                  onClick={() => { setName(''); setEmail(''); setMessage(''); setSubmitted(false); }}
                  whileHover={{ scale: 1.05, filter: 'brightness(1.1)' }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    background: 'var(--sidebar-bg)', color: 'var(--editor-fg)',
                    border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', 
                    padding: '10px 24px', cursor: 'pointer', fontSize: '13px', 
                    fontFamily: 'inherit', fontWeight: 600,
                  }}
                >
                  Send another message
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--sidebar-header)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Name
                </label>
                <input 
                  type="text" value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name" style={getInputStyle('name')} required
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--sidebar-header)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Email Address
                </label>
                <input 
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com" style={getInputStyle('email')} required
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--sidebar-header)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Message
                </label>
                <textarea 
                  value={message} onChange={(e) => setMessage(e.target.value)}
                  placeholder="What's on your mind?..." rows={6}
                  style={{ ...getInputStyle('message'), resize: 'vertical', minHeight: '130px' }} required
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>

              <motion.button 
                type="submit" 
                whileHover={{ 
                  scale: 1.02, y: -2,
                  boxShadow: '0 10px 20px -10px rgba(203,166,247,0.5)'
                }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: 'linear-gradient(90deg, var(--tab-active-top), var(--s-function))', 
                  color: '#fff',
                  border: 'none', borderRadius: '12px', padding: '14px 32px',
                  cursor: 'pointer', fontSize: '14px', fontFamily: 'inherit',
                  fontWeight: 600, alignSelf: 'flex-start', marginTop: '8px',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                  display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                Send Message
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
