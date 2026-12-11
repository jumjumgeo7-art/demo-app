"use client";
import { useState } from 'react';

export default function Dashboard() {
  const [staffName, setStaffName] = useState('');
  const [staffPhone, setStaffPhone] = useState('');
  const [staffList, setStaffList] = useState([]);

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!staffName || !staffPhone) return;
    setStaffList([...staffList, { name: staffName, phone: staffPhone }]);
    setStaffName('');
    setStaffPhone('');
  };

  return (
    <main style={{ padding: '20px', fontFamily: 'sans-serif', background: '#0f172a', color: '#fff', minHeight: '100vh' }}>
      <h1 style={{ borderBottom: '2px solid #334155', paddingBottom: '10px' }}>📊 ڈسٹری بیوٹر ڈیش بورڈ</h1>
      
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
