"use client";
import { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  
  // ٹیبز کی حالت (کون سا ٹیب کھلا ہے)
  const [activeTab, setActiveTab] = useState('staff');

  // ڈیٹا کی حالت
  const [staffList, setStaffList] = useState([]);
  const [shopList, setShopList] = useState([]);
  const [productList, setProductList] = useState([]);

  // فارم کی حالت
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [price, setPrice] = useState('');

  const t = {
    en: {
      appName: "Distribution App", login: "Login", logout: "Logout",
      dashTitle: "Distributor Dashboard",
      tabs: { staff: "Staff (Bookers)", shops: "Shops", products: "Products" },
      addStaff: "Add New Staff", addShop: "Add New Shop", addProduct: "Add New Product",
      name: "Name", phone: "Phone", address: "Address", price: "Price",
      addBtn: "Add", listTitle: "Current List", noData: "No data added yet."
    },
    ur: {
      appName: "ڈسٹری بیوشن ایپ", login: "لاگ ان", logout: "لاگ آؤٹ",
      dashTitle: "ڈسٹری بیوٹر ڈیش بورڈ",
      tabs: { staff: "اسٹاف (بکر)", shops: "دکاندار", products: "پروڈکٹس" },
      addStaff: "نیا اسٹاف شامل کریں", addShop: "نیا دکاندار شامل کریں", addProduct: "نیا پروڈکٹ شامل کریں",
      name: "نام", phone: "فون", address: "پتہ", price: "قیمت",
      addBtn: "شامل کریں", listTitle: "موجودہ لسٹ", noData: "ابھی کوئی ڈیٹا شامل نہیں کیا گیا۔"
    }
  };

  const text = t[lang];

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@test.com' && password === '123456') {
      setIsLoggedIn(true);
    } else {
      setMessage('Wrong email or password!');
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (activeTab === 'staff' && name && phone) {
      setStaffList([...staffList, { name, phone }]);
    } else if (activeTab === 'shops' && name && address) {
      setShopList([...shopList, { name, address }]);
    } else if (activeTab === 'products' && name && price) {
      setProductList([...productList, { name, price }]);
    }
    setName(''); setPhone(''); setAddress(''); setPrice('');
  };

  const toggleLang = () => setLang(lang === 'en' ? 'ur' : 'en');

  if (!isLoggedIn) {
    return (
      <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f3f4f6', fontFamily: 'sans-serif' }}>
        <div style={{ background: '#fff', padding: '40px', borderRadius: '10px', width: '100%', maxWidth: '400px' }}>
          <div style={{ textAlign: 'right', marginBottom: '10px' }}>
            <button onClick={toggleLang} style={{ padding: '5px', background: '#eee', border: 'none', cursor: 'pointer' }}>{lang === 'en' ? 'اردو' : 'English'}</button>
          </div>
          <h1 style={{ textAlign: 'center' }}>🚚 {text.appName}</h1>
          {message && <p style={{ color: 'red', textAlign: 'center' }}>{message}</p>}
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input type="email" placeholder="admin@test.com" value={email} onChange={e => setEmail(e.target.value)} style={{ padding: '10px' }} />
            <input type="password" placeholder="123456" value={password} onChange={e => setPassword(e.target.value)} style={{ padding: '10px' }} />
            <button type="submit" style={{ padding: '10px', background: '#2563eb', color: '#fff', border: 'none' }}>{text.login}</button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main style={{ padding: '20px', fontFamily: 'sans-serif', background: '#0f172a', color: '#fff', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #334155', paddingBottom: '10px' }}>
        <h1>📊 {text.dashTitle}</h1>
        <div>
          <button onClick={toggleLang} style={{ padding: '8px', marginRight: '10px', background: '#eee', color: '#000', border: 'none' }}>{lang === 'en' ? 'اردو' : 'English'}</button>
          <button onClick={() => setIsLoggedIn(false)} style={{ padding: '8px', background: '#ef4444', color: '#fff', border: 'none' }}>{text.logout}</button>
        </div>
      </div>

      {/* ٹیبز کے بٹن */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <button onClick={() => setActiveTab('staff')} style={{ flex: 1, padding: '10px', background: activeTab === 'staff' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.staff}</button>
        <button onClick={() => setActiveTab('shops')} style={{ flex: 1, padding: '10px', background: activeTab === 'shops' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.shops}</button>
        <button onClick={() => setActiveTab('products')} style={{ flex: 1, padding: '10px', background: activeTab === 'products' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.products}</button>
      </div>

      {/* فارم */}
      <div style={{ marginTop: '20px', background: '#1e293b', padding: '20px', borderRadius: '10px' }}>
        <h2>{activeTab === 'staff' ? text.addStaff : activeTab === 'shops' ? text.addShop : text.addProduct}</h2>
        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
          <input type="text" placeholder={text.name} value={name} onChange={e => setName(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
          
          {activeTab === 'staff' && <input type="text" placeholder={text.phone} value={phone} onChange={e => setPhone(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />}
          {activeTab === 'shops' && <input type="text" placeholder={text.address} value={address} onChange={e => setAddress(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />}
          {activeTab === 'products' && <input type="text" placeholder={text.price} value={price} onChange={e => setPrice(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />}
          
          <button type="submit" style={{ padding: '10px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.addBtn}</button>
        </form>
      </div>

      {/* لسٹ */}
      <div style={{ marginTop: '20px' }}>
        <h2>{text.listTitle}</h2>
        {activeTab === 'staff' && staffList.map((item, i) => <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px' }}>👤 {item.name} - 📞 {item.phone}</li>)}
        {activeTab === 'shops' && shopList.map((item, i) => <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px' }}>🏪 {item.name} - 📍 {item.address}</li>)}
        {activeTab === 'products' && productList.map((item, i) => <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px' }}>📦 {item.name} - 💰 {item.price}</li>)}
      </div>
    </main>
  );
        }
