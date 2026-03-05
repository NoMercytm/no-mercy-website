import Nav from '../components/Nav';
import Ticker from '../components/Ticker';
import Head from 'next/head';
import { useState } from 'react';

const products = [
  { name: 'Oversized Tee — Black', price: '$45 USD', sizes: 'XS S M L XL', badge: 'New', badgeRed: true, ghost: 'NM', cat: 'Tee' },
  { name: 'Oversized Tee — White', price: '$45 USD', sizes: 'XS S M L XL', ghost: 'NM', cat: 'Tee' },
  { name: 'Crewneck Sweatshirt — Black', price: '$95 USD', sizes: 'XS S M L XL', badge: 'New', badgeRed: true, ghost: 'NM', cat: 'Sweatshirt' },
  { name: 'Crewneck Sweatshirt — White', price: '$95 USD', sizes: 'XS S M L XL', ghost: 'NM', cat: 'Sweatshirt' },
  { name: 'Crewneck Sweatshirt — Navy', price: '$95 USD', sizes: 'XS S M L XL', ghost: 'NM', cat: 'Sweatshirt' },
  { name: 'Cargo Pants — Onyx', price: '$110 USD', sizes: '28 30 32 34', badge: 'Limited', ghost: 'NM', cat: 'Pants' },
  { name: 'Cargo Pants — Ecru', price: '$110 USD', sizes: '28 30 32 34', ghost: 'NM', cat: 'Pants' },
  { name: 'Tote Bag', price: '$38 USD', sizes: 'One Size', ghost: 'NM', cat: 'Tote Bag' },
];

export default function Shop() {
  const [active, setActive] = useState('All');
  const tabs = ['All', 'Tee', 'Sweatshirt', 'Pants', 'Tote Bag'];
  const filtered = active === 'All' ? products : products.filter(p => p.cat === active);

  return (
    <>
      <Head><title>Collections — No MERCY™</title></Head>
      <Nav />
      <div style={{ paddingTop: '72px' }}>
        <Ticker />
        <section style={{ padding: '80px 80px' }} className="section-pad">
          <div style={{ marginBottom: '60px', paddingBottom: '24px', borderBottom: '1px solid var(--border)' }}>
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '12px' }}>// Collections</p>
            <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(2.5rem,5vw,4.5rem)', lineHeight: 1 }}>SS '26 Drop</h1>
          </div>

          {/* Filter tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActive(tab)} style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.62rem',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: active === tab ? 'var(--black)' : 'var(--mid)',
                background: 'none', border: 'none', padding: '12px 24px', cursor: 'pointer',
                borderBottom: active === tab ? '2px solid var(--black)' : '2px solid transparent',
                marginBottom: '-1px'
              }}>{tab}</button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2px' }} className="shop-grid">
            {filtered.map((p, i) => (
              <div key={i} className="product-card" style={{ cursor: 'pointer', overflow: 'hidden' }}>
                <div className="product-img" style={{ aspectRatio: '3/4', background: 'var(--grey)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', transition: 'background 0.3s' }}>
                  <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '7rem', color: 'rgba(10,10,10,0.05)' }}>{p.ghost}</span>
                  <div className="product-quick" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--black)', color: 'var(--white)', fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', textAlign: 'center', padding: '14px', transform: 'translateY(100%)', transition: 'transform 0.3s' }}>+ Quick Add</div>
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
      </div>
      <style>{`
        .product-card:hover .product-quick { transform: translateY(0) !important; }
        .product-card:hover .product-img { background: #E8E5DF !important; }
        @media (max-width: 768px) {
          .section-pad { padding: 60px 24px !important; }
          .shop-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </>
  );
}
