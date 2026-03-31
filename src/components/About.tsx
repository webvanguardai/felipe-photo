'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" style={{ padding: '120px 40px', borderTop: '1px solid #111', position: 'relative', overflow: 'hidden' }}>
      {/* Big background number */}
      <div style={{ position: 'absolute', right: -20, top: '50%', transform: 'translateY(-50%)', fontFamily: 'Space Mono, monospace', fontSize: '30vw', fontWeight: 700, color: 'rgba(232,255,0,0.02)', lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>
        003
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 80 }}>
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#333', letterSpacing: '0.3em' }}>003</span>
        <div style={{ width: 40, height: 1, background: '#222' }} />
        <h2 style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#666', letterSpacing: '0.3em', textTransform: 'uppercase' }}>ABOUT</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <h3 style={{ fontFamily: 'Space Mono, monospace', fontSize: 'clamp(2rem, 4vw, 4rem)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#fff', marginBottom: 40 }}>
            I AM<br />FELIPE.
          </h3>
          <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '12px', lineHeight: 2, color: '#444', marginBottom: 24, letterSpacing: '0.03em' }}>
            I shoot what others walk past.<br />
            <br />
            Dubai-based photographer with an obsession for light, texture, and the stories hiding in plain sight. From polished product campaigns to raw street moments — every frame is intentional.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {[['5+', 'YEARS'], ['200+', 'PROJECTS'], ['3', 'CONTINENTS']].map(([val, label]) => (
              <div key={label}>
                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '1.5rem', fontWeight: 700, color: '#E8FF00' }}>{val}</p>
                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#444', letterSpacing: '0.2em', marginTop: 4 }}>{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          style={{ position: 'relative', height: 400 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700&q=80&auto=format&fit=crop"
            alt="Felipe"
            fill
            className="object-cover"
            style={{ filter: 'grayscale(100%) contrast(1.1)' }}
          />
          {/* Accent line */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: '#E8FF00' }} />
        </motion.div>
      </div>
    </section>
  );
}
