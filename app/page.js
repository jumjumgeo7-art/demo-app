"use client";
import { useState } from 'react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@test.com' && password === '123456') {
      setMessage('✔️ کامیابی!');
      setTimeout(() => {
        setIsLoggedIn(true);
      }, 1000);
    } else {
      setMessage('❌ غلط ای میل یا پاس ورڈ!');
    }
  };

  // اگر لاگ ان ہو گیا ہے تو ڈیش بورڈ دکھائیں
  if (isLoggedIn) {
    return (
      <main style={{ padding: '20px', fontFamily: 'sans-serif', background: '#0f172a', color: '#fff', minHeight: '100vh' }}>
        <h1>📊 Dashboard</h1>
        <p style={{ color: '#4ade80' }}>✔️ آپ کامیابی سے لاگ ان ہو گئے ہیں!</p>
        <p>یہاں ہم ڈسٹری بیوٹر، اسٹاف اور رپورٹس کا ڈیٹا دیکھیں گے۔</p>
        <button 
          onClick={() => setIsLoggedIn(false)}
          style={{ marginTop: '20px', padding: '10px 20px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          ← واپس لاگ ان پر جائیں
        </button>
      </main>
    );
  }

  // اگر لاگ ان نہیں ہوا تو لاگ ان کا صفحہ دکھائیں
  return (
    <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f3f4f6' }}>
      <div style={{ background: '#fff', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '10px', color: '#1f2937' }}>🚚 Distribution App</h1>
        <p style={{ textAlign: 'center', marginBottom: '30px', color: '#6b7280' }}>Welcome Back</p>
        
        {message && <p style={{ textAlign: 'center', marginBottom: '15px', color: message.includes('کامیابی') ? 'green' : 'red' }}>{message}</p>}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            type="email" 
            placeholder="Email (admin@test.com)" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: '12px', borderRadius: '5px', border: '1px solid #d1d5db' }}
          />
          <input 
            type="password" 
            placeholder="Password (123456)" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: '12px', borderRadius: '5px', border: '1px solid #d1d5db' }}
          />
          <button 
            type="submit"
            style={{ padding: '12px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer' }}
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
    }
