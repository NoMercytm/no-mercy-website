import Nav from '../components/Nav';
import Head from 'next/head';

const looks = [
  { num: '01', title: 'The Standard', sub: 'Oversized Tee + Cargo Pants', mood: 'NM' },
  { num: '02', title: 'No Compromise', sub: 'Crewneck + Cargo Pants', mood: 'SS' },
  { num: '03', title: 'Fearless', sub: 'Coach Jacket + Tee', mood: '26' },
  { num: '04', title: 'Raw', sub: 'Oversized Tee + Tote Bag', mood: 'NM' },
  { num: '05', title: 'Refined', sub: 'Full Look — SS \'26', mood: '™' },
];

export default function Lookbook() {
  return (
    <>
      <Head><title>Lookbook — No MERCY™</title></Head>
      <Nav />
      <div style={{ paddingTop: '72px' }}>

        {/* Header */}
        <div style={{ padding: '80px 80px 60px', borderBottom: '1px solid var(--border)' }} className="section-pad">
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '16px' }}>// Lookbook</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(2.5rem,6vw,5.5rem)', lineHeight: 1, letterSpacing: '-0.01em' }}>
              The<br /><em style={{ fontStyle: 'italic', color: 'var(--red)' }}>Uncompromised.</em>
            </h1>
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.62rem', letterSpacing: '0.2em', color: 'var(--mid)', textTransform: 'uppercase', textAlign: 'right', lineHeight: 1.8 }}>
              Spring / Summer 2026<br />Campaign
            </p>
          </div>
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: 'auto auto', gap: '2px', padding: '2px 0' }} className="look-grid">
          {/* Large hero */}
          <div className="look-card" style={{ gridRow: 'span 2', minHeight: '700px', background: '#E2DFD9', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '14rem', color: 'rgba(10,10,10,0.06)', lineHeight: 1, userSelect: 'none' }}>NM</span>
            <div className="look-overlay" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px', background: 'linear-gradient(to top, rgba(10,10,10,0.55), transparent)', opacity: 0, transition: 'opacity 0.3s' }}>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', color: 'rgba(250,250,248,0.7)' }}>Look 01</div>
              <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.4rem', color: '#FAFAF8', marginTop: '4px' }}>The Standard</div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.58rem', color: 'rgba(250,250,248,0.5)', marginTop: '4px', letterSpacing: '0.1em' }}>Oversized Tee + Cargo Pants</div>
            </div>
          </div>

          {[1,2,3,4].map(i => (
            <div key={i} className="look-card" style={{ minHeight: '340px', background: i % 2 === 0 ? '#DEDAD4' : '#E8E5DF', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '6rem', color: 'rgba(10,10,10,0.06)', userSelect: 'none' }}>{looks[i].mood}</span>
              <div className="look-overlay" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', background: 'linear-gradient(to top, rgba(10,10,10,0.5), transparent)', opacity: 0, transition: 'opacity 0.3s' }}>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.58rem', letterSpacing: '0.2em', color: 'rgba(250,250,248,0.7)' }}>Look 0{i+1}</div>
                <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.1rem', color: '#FAFAF8', marginTop: '4px' }}>{looks[i].title}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Look list */}
        <div style={{ padding: '80px 80px' }} className="section-pad">
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: '40px' }}>// All Looks</p>
          {looks.map((look, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }} className="look-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.6rem', color: 'var(--mid)', letterSpacing: '0.2em' }}>Look {look.num}</span>
                <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.4rem' }}>{look.title}</span>
              </div>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.62rem', color: 'var(--mid)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{look.sub} →</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .look-card:hover .look-overlay { opacity: 1 !important; }
        .look-row:hover span:first-child { color: var(--red) !important; }
        @media (max-width: 768px) {
          .look-grid { grid-template-columns: 1fr !important; }
          .section-pad { padding: 60px 24px !important; }
        }
      `}</style>
    </>
  );
}
