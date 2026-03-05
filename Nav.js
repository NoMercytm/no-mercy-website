import Link from 'next/link';
import { useState } from 'react';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 60px', height: '72px',
        background: 'rgba(250,250,248,0.94)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)'
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: "'Instrument Serif', serif", fontSize: '1.1rem', color: 'var(--black)' }}>
            N
            <img src="/images/sword-icon.png" alt="" style={{ height: '36px', width: 'auto' }} onError={(e) => { e.target.style.display = 'none'; }} />
            M
          </div>
          <div style={{ lineHeight: 1 }}>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '0.68rem', color: 'var(--red)', display: 'block', marginLeft: '1px' }}>No</span>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.4rem', color: 'var(--black)', lineHeight: 1 }}>
              MERCY<sup style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.4rem', color: 'var(--red)' }}>™</sup>
            </span>
          </div>
        </Link>

        {/* Links */}
        <ul style={{ display: 'flex', gap: '40px', listStyle: 'none' }} className="nav-links">
          {[['/', 'Home'], ['/shop', 'Collections'], ['/lookbook', 'Lookbook'], ['/about', 'About']].map(([href, label]) => (
            <li key={href}>
              <Link href={href} style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.62rem',
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'var(--mid)', textDecoration: 'none'
              }}>{label}</Link>
            </li>
          ))}
        </ul>

        <button style={{
          fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.62rem',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--black)', background: 'none',
          border: '1px solid var(--border)', padding: '8px 20px', cursor: 'pointer'
        }}>Bag (0)</button>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </>
  );
}
