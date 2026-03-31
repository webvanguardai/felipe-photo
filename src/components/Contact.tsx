'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('https://formspree.io/f/xrgbbpwv', {
        method: 'POST', body: new FormData(e.currentTarget), headers: { Accept: 'application/json' },
      });
      if (res.ok) setSubmitted(true);
    } catch { /* silent */ } finally { setSending(false); }
  };

  return (
    <section id="contact" style={{ padding: '120px 40px', borderTop: '1px solid #111' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 80 }}>
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#333', letterSpacing: '0.3em' }}>004</span>
        <div style={{ width: 40, height: 1, background: '#222' }} />
        <h2 style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#666', letterSpacing: '0.3em', textTransform: 'uppercase' }}>COMMISSION</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <h3 style={{ fontFamily: 'Space Mono, monospace', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 700, lineHeight: 1.1, color: '#fff', marginBottom: 40, letterSpacing: '-0.02em' }}>
            GOT A<br />PROJECT?<br />
            <span style={{ color: '#E8FF00' }}>LET'S CREATE.</span>
          </h3>

          <div style={{ marginBottom: 32 }}>
            <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#444', letterSpacing: '0.2em', marginBottom: 8 }}>EMAIL</p>
            <a href="mailto:felipe@felipephoto.com"
              style={{ fontFamily: 'Space Mono, monospace', fontSize: '13px', color: '#E8FF00', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = '#E8FF00')}>
              felipe@felipephoto.com
            </a>
          </div>

          <a href="https://instagram.com/felipe" target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              fontFamily: 'Space Mono, monospace', fontSize: '11px',
              color: '#E8FF00', border: '1px solid #222', padding: '12px 20px',
              textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700,
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#E8FF00'; e.currentTarget.style.background = 'rgba(232,255,0,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#222'; e.currentTarget.style.background = 'transparent'; }}>
            [@FELIPE]
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
          {submitted ? (
            <div style={{ paddingTop: 20 }}>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '20px', fontWeight: 700, color: '#E8FF00', marginBottom: 16 }}>// RECEIVED.</p>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '12px', color: '#444' }}>I'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { label: 'NAME', name: 'name', type: 'text' },
                { label: 'EMAIL', name: 'email', type: 'email' },
              ].map(f => (
                <div key={f.name} style={{ borderBottom: '1px solid #111', padding: '16px 0' }}>
                  <label style={{ display: 'block', fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '0.2em', color: '#333', marginBottom: 8, textTransform: 'uppercase' }}>{f.label}</label>
                  <input type={f.type} name={f.name} required
                    style={{ width: '100%', background: 'transparent', border: 'none', fontFamily: 'Space Mono, monospace', fontSize: '14px', color: '#fff', outline: 'none' }}
                    placeholder="—"
                  />
                </div>
              ))}

              <div style={{ borderBottom: '1px solid #111', padding: '16px 0' }}>
                <label style={{ display: 'block', fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '0.2em', color: '#333', marginBottom: 8, textTransform: 'uppercase' }}>PROJECT TYPE</label>
                <select name="type" style={{ width: '100%', background: '#000', border: 'none', fontFamily: 'Space Mono, monospace', fontSize: '14px', color: '#fff', outline: 'none', cursor: 'pointer', appearance: 'none' }}>
                  <option value="product">PRODUCT PHOTOGRAPHY</option>
                  <option value="street">STREET DOCUMENTARY</option>
                  <option value="commercial">COMMERCIAL CAMPAIGN</option>
                  <option value="editorial">EDITORIAL</option>
                  <option value="other">OTHER</option>
                </select>
              </div>

              <div style={{ borderBottom: '1px solid #111', padding: '16px 0' }}>
                <label style={{ display: 'block', fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '0.2em', color: '#333', marginBottom: 8, textTransform: 'uppercase' }}>TELL ME ABOUT IT</label>
                <textarea name="message" required rows={4}
                  style={{ width: '100%', background: 'transparent', border: 'none', fontFamily: 'Space Mono, monospace', fontSize: '14px', color: '#fff', outline: 'none', resize: 'none' }}
                  placeholder="—"
                />
              </div>

              <div style={{ paddingTop: 32 }}>
                <button type="submit" disabled={sending}
                  style={{
                    fontFamily: 'Space Mono, monospace', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700,
                    color: '#000', background: '#E8FF00', padding: '14px 32px',
                    border: 'none', cursor: 'pointer', opacity: sending ? 0.6 : 1, transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#000'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#E8FF00'; e.currentTarget.style.color = '#000'; }}
                >
                  {sending ? '[SENDING...]' : '[SEND]'}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
