import Nav from '../components/Nav';
import Head from 'next/head';
import Link from 'next/link';

export default function About() {
  return (
    <>
      <Head><title>About — No MERCY™</title></Head>
      <Nav />
      <div style={{ paddingTop: '72px' }}>

        {/* Hero statement */}
        <div style={{ padding: '100px 80px 80px', borderBottom: '1px solid var(--border)', background: 'var(--grey)' }} className="section-pad">
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '36px' }}>// About</p>
          <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 1.02, letterSpacing: '-0.01em', maxWidth: '900px' }}>
            Born from the refusal<br />to <em style={{ fontStyle: 'italic', color: 'var(--red)' }}>settle.</em>
          </h1>
        </div>

        {/* Story */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', minHeight: '600px' }} className="about-grid">
          {/* Text left */}
          <div style={{ padding: '80px 80px 80px 80px', borderRight: '1px solid var(--border)' }} className="about-text">
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '32px' }}>// Our Story</p>

            <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.5rem', lineHeight: 1.5, color: 'var(--black)', marginBottom: '32px', letterSpacing: '-0.01em' }}>
              "No MERCY" is not a threat.<br />It is a standard.
            </p>

            <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.9, color: 'var(--mid)', marginBottom: '20px' }}>
              The word Mercy — <em>ဂရုဏာ</em> — speaks of compassion, of leniency. We withhold it. Not from others, but from mediocrity. From compromise. From settling for less than what we know is possible.
            </p>

            <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.9, color: 'var(--mid)', marginBottom: '20px' }}>
              No MERCY™ was founded in 2025 on a single conviction — that every piece of clothing you wear is a statement. Not just of taste, but of who you are. Of what you demand. Of how you move through the world.
            </p>

            <p style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.9, color: 'var(--mid)', marginBottom: '40px' }}>
              We build for the relentless. For those who wake up with purpose and wear it on their back. Every silhouette is considered. Every stitch deliberate. There is no accidental detail in a No MERCY™ garment.
            </p>

            <Link href="/shop" style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.62rem',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--white)', background: 'var(--black)',
              border: '1px solid var(--black)', padding: '14px 32px',
              textDecoration: 'none', display: 'inline-block'
            }}>Shop the Collection</Link>
          </div>

          {/* Visual right */}
          <div style={{ background: '#E2DFD9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px', gap: '2px' }}>
            {/* Big logo */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: "'Instrument Serif', serif", fontSize: '3.5rem', color: 'var(--black)', lineHeight: 1 }}>
                N
                <img src="/images/sword.jpg" alt="sword" style={{ height: '110px', width: 'auto', objectFit: 'contain' }} onError={e => e.target.style.display='none'} />
                M
              </div>
              <div style={{ lineHeight: 1, marginTop: '4px' }}>
                <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.3rem', color: 'var(--red)', display: 'block', marginLeft: '3px' }}>No</span>
                <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '4rem', letterSpacing: '0.02em', color: 'var(--black)', lineHeight: 1 }}>
                  MERCY<sup style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.8rem', color: 'var(--red)' }}>™</sup>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', width: '100%' }}>
              {[
                { n: '∞', unit: '+', label: 'No Limits' },
                { n: '00', unit: '%', label: 'Compromise' },
                { n: '01', unit: '', label: 'Standard' },
                { n: 'SS', unit: '\'26', label: 'Collection' },
              ].map((s, i) => (
                <div key={i} style={{ background: 'var(--white)', padding: '28px 24px', borderTop: '2px solid transparent', transition: 'border-color 0.2s' }} className="stat-box">
                  <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '2.4rem', lineHeight: 1 }}>
                    {s.n}<span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '1rem', color: 'var(--red)' }}>{s.unit}</span>
                  </div>
                  <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.58rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--mid)', marginTop: '8px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div style={{ padding: '100px 80px', borderTop: '1px solid var(--border)' }} className="section-pad">
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '60px' }}>// What We Stand For</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2px' }} className="values-grid">
            {[
              { title: 'Uncompromised Quality', body: 'Every garment is built to outlast trends. Premium materials, considered construction, zero shortcuts.' },
              { title: 'The Standard', body: 'We do not chase what is popular. We define what is excellent and hold to it — in every drop, every season.' },
              { title: 'Worn With Purpose', body: 'No MERCY™ is not decoration. It is armor. Worn by those who know exactly who they are and where they are going.' },
            ].map((v, i) => (
              <div key={i} style={{ padding: '48px 40px', background: 'var(--grey)', borderTop: '3px solid transparent', transition: 'border-color 0.2s' }} className="value-box">
                <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.5rem', marginBottom: '16px', lineHeight: 1.2 }}>{v.title}</div>
                <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.8, color: 'var(--mid)' }}>{v.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .stat-box:hover { border-top-color: var(--red) !important; }
        .value-box:hover { border-top-color: var(--red) !important; }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
          .section-pad { padding: 60px 24px !important; }
          .about-text { padding: 60px 24px !important; border-right: none !important; }
          .values-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
