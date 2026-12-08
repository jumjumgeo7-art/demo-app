export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'sans-serif',
      background: '#0f172a',
      color: '#fff'
    }}>
      <h1 style={{ fontSize: '2.5rem', margin: 0 }}>
        🚚 Hello Distribution
      </h1>
      <p style={{ color: '#94a3b8', marginTop: '1rem' }}>
        میرا پہلا ڈیمو چل گیا!
      </p>
      <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
        Next.js + Vercel — مفت
      </p>
    </main>
  );
}
