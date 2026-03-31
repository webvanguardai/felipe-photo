'use client';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #111', padding: '32px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
      <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#333', letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 700 }}>FELIPE</span>
      <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#222' }}>© 2026 — DUBAI, UAE</span>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        {[
          { name: 'INSTAGRAM', url: 'https://instagram.com/felipe' },
          { name: 'EMAIL', url: 'mailto:felipe@felipephoto.com' },
        ].map(s => (
          <a key={s.name} href={s.url} target={s.url.startsWith('mailto') ? undefined : '_blank'} rel={s.url.startsWith('mailto') ? undefined : 'noopener noreferrer'} style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#333', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#E8FF00')}
            onMouseLeave={e => (e.currentTarget.style.color = '#333')}>
            {s.name}
          </a>
        ))}
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '14px', color: '#E8FF00' }}>●</span>
      </div>
    </footer>
  );
}
