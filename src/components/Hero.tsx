'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  return (
    <section
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 40px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background image — street/product shot */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-10%',
          y: imgY,
          zIndex: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600&q=80&auto=format&fit=crop"
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 30%',
            filter: 'grayscale(100%) brightness(0.18)',
          }}
        />
      </motion.div>

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to bottom, transparent 0%, transparent 35%, rgba(0,0,0,0.6) 60%, #000 85%)',
        pointerEvents: 'none',
      }} />

      {/* Scanline effect */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 4px)',
        pointerEvents: 'none',
      }} />

      {/* Accent line — top */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '2px', background: '#E8FF00', zIndex: 3,
      }} />

      <motion.div style={{ y, opacity, position: 'relative', zIndex: 4 }}>
        {/* Index counter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
          <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#555', letterSpacing: '0.2em' }}>001</span>
          <div style={{ flex: 1, height: 1, background: '#222' }} />
          <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#555', letterSpacing: '0.2em' }}>PRODUCT · STREET · DUBAI</span>
        </div>

        {/* Glitch headline */}
        <div style={{ position: 'relative', marginBottom: 24 }}>
          <h1
            className="glitch-text"
            data-text="FELIPE."
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 'clamp(5rem, 15vw, 16rem)',
              fontWeight: 700,
              lineHeight: 0.9,
              letterSpacing: '-0.03em',
              color: '#fff',
              display: 'block',
            }}
          >
            FELIPE.
          </h1>
        </div>

        {/* Subtitle — broken grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, maxWidth: 800, marginBottom: 48 }}>
          <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '12px', color: '#555', lineHeight: 1.8, letterSpacing: '0.05em', borderTop: '1px solid #1a1a1a', paddingTop: 16 }}>
            PRODUCT PHOTOGRAPHER<br />
            STREET DOCUMENTARY<br />
            VISUAL STORYTELLER
          </p>
          <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '12px', color: '#444', lineHeight: 1.8, letterSpacing: '0.05em', borderTop: '1px solid #111', paddingTop: 16, paddingLeft: 32 }}>
            Available for commercial<br />
            campaigns, editorial work &amp;<br />
            brand projects.
          </p>
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
          <button
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              fontFamily: 'Space Mono, monospace', fontSize: '11px', letterSpacing: '0.2em',
              color: '#000', background: '#E8FF00', padding: '14px 28px',
              border: 'none', cursor: 'pointer', textTransform: 'uppercase', fontWeight: 700,
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#000'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#E8FF00'; e.currentTarget.style.color = '#000'; }}
          >
            [VIEW WORK]
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              fontFamily: 'Space Mono, monospace', fontSize: '11px', letterSpacing: '0.2em',
              color: '#555', background: 'transparent', border: 'none', cursor: 'pointer', textTransform: 'uppercase',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#E8FF00')}
            onMouseLeave={e => (e.currentTarget.style.color = '#555')}
          >
            [COMMISSION] →
          </button>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', right: 40, bottom: 60, display: 'flex', alignItems: 'center', gap: 12, zIndex: 4 }}>
        <div style={{ width: 40, height: 1, background: '#222' }} />
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#444', letterSpacing: '0.3em', writingMode: 'vertical-rl', textTransform: 'uppercase' }}>
          SCROLL
        </span>
      </div>
    </section>
  );
}
