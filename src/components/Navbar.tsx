'use client';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        padding: '20px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #111',
      }}>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ fontFamily: 'Space Mono, monospace', fontSize: '13px', letterSpacing: '0.3em', color: '#E8FF00', textTransform: 'uppercase', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}
        >
          FELIPE
        </button>

        <div className="hidden md:flex items-center gap-12">
          {[['work', 'WORK'], ['about', 'ABOUT'], ['contact', 'CONTACT']].map(([id, label]) => (
            <button key={id} onClick={() => go(id)}
              style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', letterSpacing: '0.2em', color: '#666', textTransform: 'uppercase', transition: 'color 0.2s', background: 'none', border: 'none', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = '#666')}>
              [{label}]
            </button>
          ))}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}
          style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#fff', letterSpacing: '0.2em', background: 'none', border: 'none', cursor: 'pointer' }}>
          {open ? '[CLOSE]' : '[MENU]'}
        </button>
      </nav>

      {open && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 40, background: '#000',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 48
        }}>
          {[['work', 'WORK'], ['about', 'ABOUT'], ['contact', 'CONTACT']].map(([id, label]) => (
            <button key={id} onClick={() => go(id)}
              style={{ fontFamily: 'Space Mono, monospace', fontSize: '2.5rem', fontWeight: 700, color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', background: 'none', border: 'none', cursor: 'pointer' }}>
              {label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
