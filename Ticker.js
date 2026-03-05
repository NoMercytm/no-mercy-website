export default function Ticker() {
  const items = ['No MERCY™', 'SS 2026 Collection', 'The Standard', 'Uncompromised', 'Wear Your Truth', 'No MERCY™', 'SS 2026 Collection', 'The Standard', 'Uncompromised', 'Wear Your Truth'];

  return (
    <div style={{
      borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
      padding: '11px 0', overflow: 'hidden', whiteSpace: 'nowrap', background: 'var(--white)'
    }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', animation: 'ticker 28s linear infinite' }}>
        {items.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center' }}>
            <span style={{
              fontFamily: "'Instrument Serif', serif", fontSize: '0.95rem',
              letterSpacing: '0.08em', color: 'var(--black)',
              marginRight: '44px', fontStyle: 'italic'
            }}>{item}</span>
            <img
              src="/images/sword-icon.png"
              alt="◆"
              style={{ height: '20px', width: 'auto', marginRight: '44px', opacity: 0.6 }}
              onError={(e) => {
                e.target.outerHTML = '<span style="color:#8B1A1A;margin-right:44px;font-size:0.5rem">◆</span>';
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
