"use client";
import { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState('en'); // ڈیفالٹ انگریزی
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  
  const [staffName, setStaffName] = useState('');
  const [staffPhone, setStaffPhone] = useState('');
  const [staffList, setStaffList] = useState([]);

  const t = {
    en: {
      appName: "Distribution App",
      welcome: "Welcome Back",
      email: "Email (admin@test.com)",
      password: "Password (123456)",
      login: "Login",
      logout: "Logout",
      dashTitle: "Distributor Dashboard",
      addStaff: "Add New Staff (Order Booker)",
      staffName: "Staff Name",
      staffPhone: "Phone Number",
      addBtn: "Add Staff",
      staffListTitle: "Staff List",
      noStaff: "No staff added yet.",
      errorMsg: "Wrong email or password!",
      successMsg: "Success!"
    },
    ur: {
      appName: "ڈسٹری بیوشن ایپ",
      welcome: "خوش آمدید",
      email: "ای میل (admin@test.com)",
      password: "پاس ورڈ (123456)",
      login: "لاگ ان",
      logout: "لاگ آؤٹ",
      dashTitle: "ڈسٹری بیوٹر ڈیش بورڈ",
      addStaff: "نیا اسٹاف (آرڈر بکر) شامل کریں",
      staffName: "اسٹاف کا نام",
      staffPhone: "فون نمبر",
      addBtn: "شامل کریں",
      staffListTitle: "اسٹاف کی لسٹ",
      noStaff: "ابھی کوئی اسٹاف شامل نہیں کیا گیا۔",
      errorMsg: "غلط ای میل یا پاس ورڈ!",
      successMsg: "کامیابی!"
    }
  };

  const text = t[lang];

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@test.com' && password === '123456') {
      setMessage(text.successMsg);
      setTimeout(() => {
        setIsLoggedIn(true);
        setMessage('');
      }, 1000);
    } else {
      setMessage(text.errorMsg);
    }
  };

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!staffName || !staffPhone) return;
    setStaffList([...staffList, { name: staffName, phone: staffPhone }]);
    setStaffName('');
    setStaffPhone('');
  };

  const toggleLang = () => setLang(lang === 'en' ? 'ur' : 'en');

  // لاگ ان اسکرین
  if (!isLoggedIn) {
    return (
      <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f3f4f6', fontFamily: 'sans-serif' }}>
        <div style={{ background: '#fff', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
            <button onClick={toggleLang} style={{ padding: '5px 10px', background: '#e5e7eb', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
              {lang === 'en' ? 'اردو' : 'English'}
            </button>
          </div>
          <h1 style={{ textAlign: 'center', marginBottom: '10px', color: '#1f2937' }}>🚚 {text.appName}</h1>
          <p style={{ textAlign: 'center', marginBottom: '30px', color: '#6b7280' }}>{text.welcome}</p>
          
          {message && <p style={{ textAlign: 'center', marginBottom: '15px', color: message.includes(text.successMsg) ? 'green' : 'red' }}>{message}</p>}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              type="email" 
              placeholder={text.email} 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ padding: '12px', borderRadius: '5px', border: '1px solid #d1d5db' }}
            />
            <input 
              type="password" 
              placeholder={text.password} 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ padding: '12px', borderRadius: '5px', border: '1px solid #d1d5db' }}
            />
            <button 
              type="submit"
              style={{ padding: '12px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer' }}
            >
              {text.login}
            </button>
          </form>
        </div>
      </main>
    );
  }

  // ڈیش بورڈ اسکرین
  return (
    <main style={{ padding: '20px', fontFamily: 'sans-serif', background: '#0f172a', color: '#fff', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #334155', paddingBottom: '10px' }}>
        <h1>📊 {text.dashTitle}</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={toggleLang} style={{ padding: '8px 15px', background: '#e5e7eb', color: '#000', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
            {lang === 'en' ? 'اردو' : 'English'}
          </button>
          <button onClick={() => setIsLoggedIn(false)} style={{ padding: '8px 15px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            {text.logout}
          </button>
        </div>
      </div>
      
      <div style={{ marginTop: '20px', background: '#1e293b', padding: '20px', borderRadius: '10px' }}>
        <h2>➕ {text.addStaff}</h2>
        <form onSubmit={handleAddStaff} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
          <input 
            type="text" 
            placeholder={text.staffName} 
            value={staffName}
            onChange={(e) => setStaffName(e.target.value)}
            style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
          />
          <input 
            type="text" 
            placeholder={text.staffPhone} 
            value={staffPhone}
            onChange={(e) => setStaffPhone(e.target.value)}
            style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
          />
          <button 
            type="submit"
            style={{ padding: '10px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            {text.addBtn}
          </button>
        </form>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h2>👥 {text.staffListTitle}</h2>
        {staffList.length === 0 ? (
          <p style={{ color: '#94a3b8' }}>{text.noStaff}</p>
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
