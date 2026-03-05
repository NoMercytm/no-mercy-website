import Nav from '../components/Nav';
import Ticker from '../components/Ticker';
import Link from 'next/link';
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>No MERCY™ — The Standard</title>
        <meta name="description" content="No MERCY™ — Fashion Without Compromise. SS 2026 Collection." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Nav />

      {/* HERO */}
      <section style={{ paddingTop: '72px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          minHeight: 'calc(100vh - 72px)'
        }} className="hero-grid">

          {/* Left */}
          <div style={{
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '80px 60px 80px 80px',
            borderRight: '1px solid var(--border)'
          }} className="hero-left">
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem',
              letterSpacing: '0.35em', textTransform: 'uppercase',
              color: 'var(--red)', marginBottom: '36px',
              animation: 'fadeUp 0.8s ease forwards 0.2s', opacity: 0
            }}>// SS 2026 — New Collection</p>

            <h1 style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: 'clamp(3.5rem, 7vw, 7rem)',
              lineHeight: 1.02, letterSpacing: '-0.01em',
              animation: 'fadeUp 0.8s ease forwards 0.4s', opacity: 0
            }}>
              Wear<br />The{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--red)' }}>Standard.</em>
            </h1>

            <p style={{
              fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.9rem',
              fontWeight: 300, lineHeight: 1.8, color: 'var(--mid)',
              maxWidth: '380px', marginTop: '32px',
              animation: 'fadeUp 0.8s ease forwards 0.6s', opacity: 0
            }}>
              Crafted without compromise. No MERCY™ is built for those who demand more — from their clothes, and from themselves.
            </p>

            <div style={{
              display: 'flex', gap: '14px', marginTop: '48px',
              animation: 'fadeUp 0.8s ease forwards 0.8s', opacity: 0
            }}>
              <Link href="/shop" style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.62rem',
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'var(--white)', background: 'var(--black)',
                border: '1px solid var(--black)', padding: '14px 32px',
                textDecoration: 'none', display: 'inline-block'
              }}>Shop Collection</Link>
              <Link href="/lookbook" style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.62rem',
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'var(--black)', background: 'transparent',
                border: '1px solid var(--border)', padding: '14px 32px',
                textDecoration: 'none', display: 'inline-block'
              }}>View Lookbook</Link>
            </div>
          </div>

          {/* Right — Logo Display */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--grey)', position: 'relative', overflow: 'hidden'
          }} className="hero-right">
            {/* Corner brackets */}
            {[['tl','top:32px;left:32px;border-top:2px solid var(--border);border-left:2px solid var(--border)'],
              ['tr','top:32px;right:32px;border-top:2px solid var(--border);border-right:2px solid var(--border)'],
              ['bl','bottom:32px;left:32px;border-bottom:2px solid var(--border);border-left:2px solid var(--border)'],
              ['br','bottom:32px;right:32px;border-bottom:2px solid var(--border);border-right:2px solid var(--border)']
            ].map(([key, s]) => (
              <div key={key} style={{ position: 'absolute', width: '24px', height: '24px', ...Object.fromEntries(s.split(';').filter(Boolean).map(p => { const [k,v]=p.split(':'); return [k.trim().replace(/-([a-z])/g,(_,c)=>c.toUpperCase()), v.trim()]; })) }} />
            ))}

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 1.2s ease forwards 0.5s', opacity: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontFamily: "'Instrument Serif', serif", fontSize: '4rem', color: 'var(--black)', letterSpacing: '0.05em', lineHeight: 1 }}>
                N
                <img src="/images/sword.jpg" alt="sword"
                  style={{ height: '160px', width: 'auto', objectFit: 'contain' }}
                  onError={(e) => { e.target.style.display='none'; }}
                />
                M
              </div>
              <div style={{ lineHeight: 1, marginTop: '8px', textAlign: 'left' }}>
                <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '2rem', color: 'var(--red)', display: 'block', marginLeft: '3px' }}>No</span>
                <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '5rem', letterSpacing: '0.02em', lineHeight: 1, color: 'var(--black)' }}>
                  MERCY<sup style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '1rem', color: 'var(--red)' }}>™</sup>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Ticker />

      {/* FEATURED PRODUCTS */}
      <section style={{ padding: '100px 80px' }} className="section-pad">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px', paddingBottom: '24px', borderBottom: '1px solid var(--border)' }}>
          <div>
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '10px' }}>// Collections</p>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(2rem,4vw,3.5rem)', lineHeight: 1 }}>SS '26 Drop</h2>
          </div>
          <Link href="/shop" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--mid)', textDecoration: 'none', borderBottom: '1px solid var(--border)', paddingBottom: '2px' }}>View All →</Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2px' }} className="shop-grid">
          {[
            { name: 'Oversized Tee', price: '$45 USD', sizes: 'XS S M L XL', badge: 'New', badgeRed: true, ghost: 'NM' },
            { name: 'Crewneck Sweatshirt', price: '$95 USD', sizes: 'XS S M L XL', ghost: 'NM' },
            { name: 'Cargo Pants', price: '$110 USD', sizes: '28 30 32 34', badge: 'Limited', ghost: 'NM' },
            { name: 'Tote Bag', price: '$38 USD', sizes: 'One Size', ghost: 'NM' },
          ].map((p, i) => (
            <div key={i} className="product-card" style={{ position: 'relative', cursor: 'pointer', overflow: 'hidden' }}>
              <div className="product-img" style={{ aspectRatio: '3/4', background: 'var(--grey)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '7rem', color: 'rgba(10,10,10,0.05)', userSelect: 'none' }}>{p.ghost}</span>
                <div className="product-quick" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--black)', color: 'var(--white)', fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', textAlign: 'center', padding: '14px', transform: 'translateY(100%)', transition: 'transform 0.3s ease' }}>+ Quick Add</div>
                {p.badge && <span style={{ position: 'absolute', top: '16px', left: '16px', fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.55rem', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '5px 10px', background: p.badgeRed ? 'var(--red)' : 'var(--black)', color: 'var(--white)' }}>{p.badge}</span>}
              </div>
              <div style={{ padding: '16px 4px 24px' }}>
                <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.05rem', marginBottom: '4px' }}>{p.name}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.72rem', color: 'var(--mid)' }}>{p.price}</span>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.55rem', color: '#C5C2BB' }}>{p.sizes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .product-card:hover .product-quick { transform: translateY(0) !important; }
        .product-card:hover .product-img { background: #E8E5DF !important; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-right { display: none !important; }
          .hero-left { padding: 60px 24px !important; }
          .section-pad { padding: 60px 24px !important; }
          .shop-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </>
  );
}
