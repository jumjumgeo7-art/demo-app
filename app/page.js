"use client";
import { useState } from 'react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  // اسٹاف کا ڈیٹا
  const [staffName, setStaffName] = useState('');
  const [staffPhone, setStaffPhone] = useState('');
  const [staffList, setStaffList] = useState([]);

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

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!staffName || !staffPhone) return;
    setStaffList([...staffList, { name: staffName, phone: staffPhone }]);
    setStaffName('');
    setStaffPhone('');
  };

  // اگر لاگ ان ہو گیا ہے تو ڈیش بورڈ دکھائیں
  if (isLoggedIn) {
    return (
      <main style={{ padding: '20px', fontFamily: 'sans-serif', background: '#0f172a', color: '#fff', minHeight: '100vh' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #334155', paddingBottom: '10px' }}>
          <h1>📊 ڈسٹری بیوٹر ڈیش بورڈ</h1>
          <button 
            onClick={() => setIsLoggedIn(false)}
            style={{ padding: '8px 15px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            لاگ آؤٹ
          </button>
        </div>
        
        <div style={{ marginTop: '20px', background: '#1e293b', padding: '20px', borderRadius: '10px' }}>
          <h2>➕ نیا اسٹاف (آرڈر بکر) شامل کریں</h2>
          <form onSubmit={handleAddStaff} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
            <input 
              type="text" 
              placeholder="اسٹاف کا نام" 
              value={staffName}
              onChange={(e) => setStaffName(e.target.value)}
              style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
            />
            <input 
              type="text" 
              placeholder="فون نمبر" 
              value={staffPhone}
              onChange={(e) => setStaffPhone(e.target.value)}
              style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
            />
            <button 
              type="submit"
              style={{ padding: '10px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              شامل کریں
            </button>
          </form>
        </div>

        <div style={{ marginTop: '20px' }}>
          <h2>👥 اسٹاف کی لسٹ</h2>
          {staffList.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>ابھی کوئی اسٹاف شامل نہیں کیا گیا۔</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {staffList.map((staff, index) => (
                <li key={index} style={{ background: '#1e293b', padding: '15px', marginBottom: '10px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>👤 {staff.name}</span>
                  <span style={{ color: '#94a3b8' }}>📞 {staff.phone}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    );
  }

  // لاگ ان کا صفحہ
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
