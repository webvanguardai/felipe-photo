'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const projects = [
  {
    id: '001',
    title: 'ROLEX CAMPAIGN',
    type: 'PRODUCT',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&q=80&auto=format&fit=crop',
    size: 'large',
  },
  {
    id: '002',
    title: 'FRAGRANCE SERIES',
    type: 'PRODUCT',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80&auto=format&fit=crop',
    size: 'small',
  },
  {
    id: '003',
    title: 'URBAN MOMENTS',
    type: 'STREET',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80&auto=format&fit=crop',
    size: 'small',
  },
  {
    id: '004',
    title: 'SNEAKER CULTURE',
    type: 'PRODUCT',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1000&q=80&auto=format&fit=crop',
    size: 'large',
  },
  {
    id: '005',
    title: 'DUBAI STREETS',
    type: 'STREET',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=800&q=80&auto=format&fit=crop',
    size: 'small',
  },
  {
    id: '006',
    title: 'LIGHT & SHADOW',
    type: 'STREET',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80&auto=format&fit=crop',
    size: 'small',
  },
];

export default function Work() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'PRODUCT' | 'STREET'>('ALL');

  const filtered = filter === 'ALL' ? projects : projects.filter(p => p.type === filter);

  return (
    <section id="work" style={{ padding: '120px 40px', borderTop: '1px solid #111' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 80, flexWrap: 'wrap', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#333', letterSpacing: '0.3em' }}>002</span>
          <div style={{ width: 40, height: 1, background: '#222' }} />
          <h2 style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#666', letterSpacing: '0.3em', textTransform: 'uppercase' }}>SELECTED WORK</h2>
        </div>
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#333' }}>({filtered.length} projects)</span>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 60, flexWrap: 'wrap' }}>
        {(['ALL', 'PRODUCT', 'STREET'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: filter === f ? '#E8FF00' : '#555',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              textTransform: 'uppercase',
              transition: 'color 0.2s',
              fontWeight: filter === f ? 700 : 400,
            }}
            onMouseEnter={e => { if (filter !== f) e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { if (filter !== f) e.currentTarget.style.color = '#555'; }}
          >
            [{f}]
          </button>
        ))}
      </div>

      {/* Asymmetric grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 12 }}>
        {/* Row 1 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ gridColumn: 'span 7', position: 'relative', cursor: 'pointer' }}
          onMouseEnter={() => setHovered('001')}
          onMouseLeave={() => setHovered(null)}
        >
          <div style={{ position: 'relative', height: 500, overflow: 'hidden' }}>
            <Image src={projects[0].img} alt={projects[0].title} fill className="object-cover"
              style={{ transition: 'transform 0.7s', transform: hovered === '001' ? 'scale(1.05)' : 'scale(1)' }} />
            <div style={{ position: 'absolute', inset: 0, background: hovered === '001' ? 'rgba(232,255,0,0.05)' : 'rgba(0,0,0,0)' , transition: 'background 0.3s' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 24px', background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)' }}>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#E8FF00', letterSpacing: '0.2em', marginBottom: 6 }}>{projects[0].id} — {projects[0].type}</p>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '20px', fontWeight: 700, color: '#fff', letterSpacing: '0.05em' }}>{projects[0].title}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          style={{ gridColumn: 'span 5', position: 'relative', cursor: 'pointer' }}
          onMouseEnter={() => setHovered('002')}
          onMouseLeave={() => setHovered(null)}
        >
          <div style={{ position: 'relative', height: 500, overflow: 'hidden' }}>
            <Image src={projects[1].img} alt={projects[1].title} fill className="object-cover"
              style={{ transition: 'transform 0.7s', transform: hovered === '002' ? 'scale(1.05)' : 'scale(1)' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 24px', background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)' }}>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#E8FF00', letterSpacing: '0.2em', marginBottom: 6 }}>{projects[1].id} — {projects[1].type}</p>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '18px', fontWeight: 700, color: '#fff' }}>{projects[1].title}</p>
            </div>
          </div>
        </motion.div>

        {/* Row 2 — broken alignment */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{ gridColumn: 'span 4', gridRow: 'span 1', position: 'relative', cursor: 'pointer', marginTop: -60 }}
          onMouseEnter={() => setHovered('003')}
          onMouseLeave={() => setHovered(null)}
        >
          <div style={{ position: 'relative', height: 380, overflow: 'hidden' }}>
            <Image src={projects[2].img} alt={projects[2].title} fill className="object-cover"
              style={{ transition: 'transform 0.7s', transform: hovered === '003' ? 'scale(1.05)' : 'scale(1)' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 20px', background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)' }}>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#E8FF00', marginBottom: 4, letterSpacing: '0.2em' }}>{projects[2].id}</p>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '15px', fontWeight: 700, color: '#fff' }}>{projects[2].title}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ gridColumn: 'span 8', position: 'relative', cursor: 'pointer' }}
          onMouseEnter={() => setHovered('004')}
          onMouseLeave={() => setHovered(null)}
        >
          <div style={{ position: 'relative', height: 440, overflow: 'hidden' }}>
            <Image src={projects[3].img} alt={projects[3].title} fill className="object-cover"
              style={{ transition: 'transform 0.7s', transform: hovered === '004' ? 'scale(1.05)' : 'scale(1)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(232,255,0,0)', transition: 'background 0.3s', ...(hovered === '004' ? { background: 'rgba(232,255,0,0.03)' } : {}) }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 28px', background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)' }}>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#E8FF00', letterSpacing: '0.2em', marginBottom: 8 }}>{projects[3].id} — {projects[3].type}</p>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '22px', fontWeight: 700, color: '#fff', letterSpacing: '0.05em' }}>{projects[3].title}</p>
            </div>
          </div>
        </motion.div>

        {/* Row 3 */}
        {[projects[4], projects[5]].map((p, i) => (
          <motion.div key={p.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            style={{ gridColumn: 'span 6', position: 'relative', cursor: 'pointer' }}
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <div style={{ position: 'relative', height: 320, overflow: 'hidden' }}>
              <Image src={p.img} alt={p.title} fill className="object-cover"
                style={{ transition: 'transform 0.7s', transform: hovered === p.id ? 'scale(1.05)' : 'scale(1)' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 20px', background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)' }}>
                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#E8FF00', marginBottom: 4, letterSpacing: '0.2em' }}>{p.id} — {p.type}</p>
                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '16px', fontWeight: 700, color: '#fff' }}>{p.title}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
