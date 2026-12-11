"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@test.com' && password === '123456') {
      setMessage('✔️ کامیابی! ڈیش بورڈ پر جا رہے ہیں...');
      // 1 سیکنڈ بعد ڈیش بورڈ پر بھیجیں
      setTimeout(() => {
        router.push('/dashboard');
      }, 1000);
    } else {
      setMessage('❌ غلط ای میل یا پاس ورڈ!');
    }
  };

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
