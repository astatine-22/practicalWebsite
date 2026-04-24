export default function Q3Page() {
  return (
    <div className="placeholder-page" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h1 className="placeholder-title placeholder-title-jmeter">
        Q3: Performance Testing{' '}
        <span>(JMeter)</span>
      </h1>

      <div
        style={{
          flex: 1,
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid var(--border-color)',
          background: 'var(--bg-card)',
          minHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Toolbar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 16px',
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-color)',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>⚡</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
              Apache JMeter — Performance Testing
            </span>
            <span
              style={{
                fontSize: 10,
                padding: '2px 8px',
                borderRadius: 20,
                background: 'rgba(16,185,129,0.12)',
                border: '1px solid rgba(16,185,129,0.25)',
                color: '#34d399',
                fontWeight: 600,
              }}
            >
              PDF
            </span>
          </div>
          <a
            href="/Jmetr.pdf"
            download="Jmetr.pdf"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 12px',
              borderRadius: 8,
              background: 'rgba(124,106,247,0.12)',
              border: '1px solid rgba(124,106,247,0.25)',
              color: '#a89ef9',
              fontSize: 12,
              fontWeight: 500,
              textDecoration: 'none',
            }}
          >
            ⬇ Download PDF
          </a>
        </div>

        {/* PDF Embed */}
        <iframe
          src="/Jmetr.pdf"
          title="Q3 JMeter Performance Testing"
          style={{
            flex: 1,
            width: '100%',
            minHeight: '75vh',
            border: 'none',
            background: '#1a1a2e',
          }}
        />
      </div>
    </div>
  );
}
