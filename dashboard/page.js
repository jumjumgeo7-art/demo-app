export default function Dashboard() {
  return (
    <main style={{ padding: '20px', fontFamily: 'sans-serif', background: '#0f172a', color: '#fff', minHeight: '100vh' }}>
      <h1>📊 Dashboard</h1>
      <p style={{ color: '#4ade80' }}>✔️ آپ کامیابی سے لاگ ان ہو گئے ہیں!</p>
      <p>یہاں ہم ڈسٹری بیٹر، اسٹاف اور رپورٹس کا ڈیٹا دیکھیں گے۔</p>
      <a href="/login" style={{ display: 'inline-block', marginTop: '20px', padding: '10px 20px', background: '#2563eb', color: '#fff', textDecoration: 'none', borderRadius: '5px' }}>
        ← واپس لاگ ان پر جائیں
      </a>
    </main>
  );
}
