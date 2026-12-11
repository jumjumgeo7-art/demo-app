"use client";
import { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  
  // ٹیبز
  const [activeTab, setActiveTab] = useState('staff');

  // لسٹس
  const [staffList, setStaffList] = useState([]);
  const [shopList, setShopList] = useState([]);
  const [productList, setProductList] = useState([]);
  const [orderList, setOrderList] = useState([]);

  // فارم کے خانے (اسٹاف)
  const [staffName, setStaffName] = useState('');
  const [staffPhone, setStaffPhone] = useState('');
  const [staffArea, setStaffArea] = useState('');
  const [staffRole, setStaffRole] = useState('Order Booker');

  // فارم کے خانے (دکاندار)
  const [shopName, setShopName] = useState('');
  const [shopPhone, setShopPhone] = useState('');
  const [shopAddress, setShopAddress] = useState('');
  const [shopArea, setShopArea] = useState('');
  const [shopType, setShopType] = useState('Cash');
  const [shopBalance, setShopBalance] = useState('');

  // فارم کے خانے (پروڈکٹ)
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodUnit, setProdUnit] = useState('KG');
  const [prodCategory, setProdCategory] = useState('');
  const [prodExpiry, setProdExpiry] = useState('');

  const t = {
    en: {
      appName: "Distribution App", login: "Login", logout: "Logout",
      dashTitle: "Distributor Dashboard",
      tabs: { staff: "Staff", shops: "Shops", products: "Products", orders: "Orders" },
      addStaff: "Add New Staff", addShop: "Add New Shop", addProduct: "Add New Product", addOrder: "Place New Order",
      name: "Name", phone: "Phone", address: "Address", price: "Price", area: "Area / Route", role: "Role", shopType: "Shop Type", balance: "Opening Balance", unit: "Unit", category: "Category", expiry: "Expiry Date", quantity: "Quantity", date: "Date", addBtn: "Add", listTitle: "Current List"
    },
    ur: {
      appName: "ڈسٹری بیوشن ایپ", login: "لاگ ان", logout: "لاگ آؤٹ",
      dashTitle: "ڈسٹری بیوٹر ڈیش بورڈ",
      tabs: { staff: "اسٹاف", shops: "دکاندار", products: "پروڈکٹس", orders: "آرڈرز" },
      addStaff: "نیا اسٹاف شامل کریں", addShop: "نیا دکاندار شامل کریں", addProduct: "نیا پروڈکٹ شامل کریں", addOrder: "نیا آرڈر لکھیں",
      name: "نام", phone: "فون", address: "پتہ", price: "قیمت", area: "علاقہ / روٹ", role: "کردار", shopType: "دکان کی قسم", balance: "ابتدائی بقایا", unit: "یونٹ", category: "کیٹاگری", expiry: "ایکسپائری تاریخ", quantity: "مقدار", date: "تاریخ", addBtn: "شامل کریں", listTitle: "موجودہ لسٹ"
    }
  };
  const text = t[lang];

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@test.com' && password === '123456') setIsLoggedIn(true);
    else setMessage('Wrong email or password!');
  };

  const getTodayDate = () => new Date().toLocaleDateString('en-GB');

  const handleAdd = (e) => {
    e.preventDefault();
    const date = getTodayDate();

    if (activeTab === 'staff' && staffName && staffPhone) {
      setStaffList([...staffList, { name: staffName, phone: staffPhone, area: staffArea, role: staffRole, date }]);
      setStaffName(''); setStaffPhone(''); setStaffArea('');
    } else if (activeTab === 'shops' && shopName && shopAddress) {
      setShopList([...shopList, { name: shopName, phone: shopPhone, address: shopAddress, area: shopArea, type: shopType, balance: shopBalance, date }]);
      setShopName(''); setShopPhone(''); setShopAddress(''); setShopArea(''); setShopBalance('');
    } else if (activeTab === 'products' && prodName && prodPrice) {
      setProductList([...productList, { name: prodName, price: prodPrice, unit: prodUnit, category: prodCategory, expiry: prodExpiry, date }]);
      setProdName(''); setProdPrice(''); setProdCategory(''); setProdExpiry('');
    } else if (activeTab === 'orders') {
      // آرڈر کا لاجک بعد میں آئے گا
      alert("آرڈر کا سسٹم جلد آ رہا ہے!");
    }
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

      {/* ٹیبز */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexWrap: 'wrap' }}>
        <button onClick={() => setActiveTab('staff')} style={{ flex: 1, minWidth: '80px', padding: '10px', background: activeTab === 'staff' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.staff}</button>
        <button onClick={() => setActiveTab('shops')} style={{ flex: 1, minWidth: '80px', padding: '10px', background: activeTab === 'shops' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.shops}</button>
        <button onClick={() => setActiveTab('products')} style={{ flex: 1, minWidth: '80px', padding: '10px', background: activeTab === 'products' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.products}</button>
        <button onClick={() => setActiveTab('orders')} style={{ flex: 1, minWidth: '80px', padding: '10px', background: activeTab === 'orders' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.orders}</button>
      </div>

      {/* فارم */}
      <div style={{ marginTop: '20px', background: '#1e293b', padding: '20px', borderRadius: '10px' }}>
        <h2>{activeTab === 'staff' ? text.addStaff : activeTab === 'shops' ? text.addShop : activeTab === 'products' ? text.addProduct : text.addOrder}</h2>
        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
          
          {activeTab === 'staff' && (
            <>
              <input type="text" placeholder={text.name} value={staffName} onChange={e => setStaffName(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <input type="text" placeholder={text.phone} value={staffPhone} onChange={e => setStaffPhone(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <input type="text" placeholder={text.area} value={staffArea} onChange={e => setStaffArea(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <select value={staffRole} onChange={e => setStaffRole(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }}>
                <option value="Order Booker">Order Booker</option>
                <option value="Salesman">Salesman</option>
              </select>
            </>
          )}

          {activeTab === 'shops' && (
            <>
              <input type="text" placeholder={text.name} value={shopName} onChange={e => setShopName(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <input type="text" placeholder={text.phone} value={shopPhone} onChange={e => setShopPhone(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <input type="text" placeholder={text.address} value={shopAddress} onChange={e => setShopAddress(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <input type="text" placeholder={text.area} value={shopArea} onChange={e => setShopArea(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <select value={shopType} onChange={e => setShopType(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }}>
                <option value="Cash">Cash (نقد)</option>
                <option value="Credit">Credit (ادھار)</option>
              </select>
              <input type="number" placeholder={text.balance} value={shopBalance} onChange={e => setShopBalance(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
            </>
          )}

          {activeTab === 'products' && (
            <>
              <input type="text" placeholder={text.name} value={prodName} onChange={e => setProdName(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <input type="number" placeholder={text.price} value={prodPrice} onChange={e => setProdPrice(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <select value={prodUnit} onChange={e => setProdUnit(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }}>
                <option value="KG">KG (کلو)</option>
                <option value="Bag">Bag (بوری)</option>
                <option value="Piece">Piece (عدد)</option>
                <option value="Liter">Liter (لیٹر)</option>
              </select>
              <input type="text" placeholder={text.category} value={prodCategory} onChange={e => setProdCategory(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <input type="date" value={prodExpiry} onChange={e => setProdExpiry(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
            </>
          )}

          {activeTab === 'orders' && (
            <p style={{ color: '#94a3b8' }}>آرڈر کا سسٹم جلد شامل کیا جائے گا (ڈیٹا بیس کے ساتھ)۔</p>
          )}

          {activeTab !== 'orders' && (
            <button type="submit" style={{ padding: '10px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.addBtn}</button>
          )}
        </form>
      </div>

      {/* لسٹ */}
      <div style={{ marginTop: '20px' }}>
        <h2>{text.listTitle}</h2>
        {activeTab === 'staff' && staffList.map((item, i) => (
          <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
            <span>👤 {item.name} ({item.role}) - 📞 {item.phone} - 📍 {item.area}</span>
            <span style={{ color: '#94a3b8', fontSize: '12px' }}>📅 {item.date}</span>
          </li>
        ))}
        {activeTab === 'shops' && shopList.map((item, i) => (
          <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
            <span>🏪 {item.name} ({item.type}) - 📍 {item.area} - 💰 Bal: {item.balance}</span>
            <span style={{ color: '#94a3b8', fontSize: '12px' }}>📅 {item.date}</span>
          </li>
        ))}
        {activeTab === 'products' && productList.map((item, i) => (
          <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
            <span>📦 {item.name} ({item.unit}) - 💰 {item.price} - 🏷️ {item.category} - ⏳ {item.expiry}</span>
            <span style={{ color: '#94a3b8', fontSize: '12px' }}>📅 {item.date}</span>
          </li>
        ))}
      </div>
    </main>
  );
    }
