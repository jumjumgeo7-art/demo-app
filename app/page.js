"use client";
import { useState } from 'react';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  
  const [activeTab, setActiveTab] = useState('staff');
  const [searchTerm, setSearchTerm] = useState(''); // سرچ کا خانہ

  // لسٹس
  const [staffList, setStaffList] = useState([]);
  const [shopList, setShopList] = useState([]);
  const [productList, setProductList] = useState([]);
  const [inventoryList, setInventoryList] = useState([]);
  const [orderList, setOrderList] = useState([]);

  // اسٹاف فارم
  const [staffName, setStaffName] = useState('');
  const [staffPhone, setStaffPhone] = useState('');
  const [staffArea, setStaffArea] = useState('');
  const [staffRole, setStaffRole] = useState('Order Booker');

  // دکاندار فارم
  const [shopName, setShopName] = useState('');
  const [shopPhone, setShopPhone] = useState('');
  const [shopAddress, setShopAddress] = useState('');
  const [shopArea, setShopArea] = useState('');
  const [shopType, setShopType] = useState('Cash');
  const [shopBalance, setShopBalance] = useState('');
  const [shopDiscount, setShopDiscount] = useState('0'); // ڈسکاؤنٹ

  // پروڈکٹ فارم
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodUnit, setProdUnit] = useState('KG');
  const [prodCategory, setProdCategory] = useState('');
  const [prodExpiry, setProdExpiry] = useState('');
  const [prodQty, setProdQty] = useState('');
  const [prodGst, setProdGst] = useState('0'); // جی ایس ٹی

  // اسٹاک فارم
  const [invProduct, setInvProduct] = useState('');
  const [invQty, setInvQty] = useState('');
  const [invPurchasePrice, setInvPurchasePrice] = useState('');
  const [invDate, setInvDate] = useState('');

  // آرڈر فارم
  const [ordShop, setOrdShop] = useState('');
  const [ordProduct, setOrdProduct] = useState('');
  const [ordQty, setOrdQty] = useState('');

  const t = {
    en: {
      appName: "Distribution App", login: "Login", logout: "Logout",
      dashTitle: "Distributor Dashboard",
      tabs: { staff: "Staff", shops: "Shops", products: "Products", inventory: "Inventory", orders: "Orders" },
      addStaff: "Add New Staff", addShop: "Add New Shop", addProduct: "Add New Product", addInventory: "Add Stock (Purchase)", addOrder: "Place New Order",
      name: "Name", phone: "Phone", address: "Address", price: "Price", area: "Area", role: "Role", shopType: "Shop Type", balance: "Opening Balance", unit: "Unit", category: "Category", expiry: "Expiry", quantity: "Quantity", date: "Date", addBtn: "Add", listTitle: "Current List",
      purchasePrice: "Purchase Price", selectProduct: "Select Product", search: "Search...", discount: "Discount %", gst: "GST %", selectShop: "Select Shop", orderDetails: "Order Details", total: "Total Amount"
    },
    ur: {
      appName: "ڈسٹری بیوشن ایپ", login: "لاگ ان", logout: "لاگ آؤٹ",
      dashTitle: "ڈسٹری بیوٹر ڈیش بورڈ",
      tabs: { staff: "اسٹاف", shops: "دکاندار", products: "پروڈکٹس", inventory: "اسٹاک", orders: "آرڈرز" },
      addStaff: "نیا اسٹاف شامل کریں", addShop: "نیا دکاندار شامل کریں", addProduct: "نیا پروڈکٹ شامل کریں", addInventory: "اسٹاک / خریداری شامل کریں", addOrder: "نیا آرڈر لکھیں",
      name: "نام", phone: "فون", address: "پتہ", price: "قیمت", area: "علاقہ", role: "کردار", shopType: "دکان کی قسم", balance: "ابتدائی بقایا", unit: "یونٹ", category: "کیٹاگری", expiry: "ایکسپائری", quantity: "تعداد", date: "تاریخ", addBtn: "شامل کریں", listTitle: "موجودہ لسٹ",
      purchasePrice: "خریداری کی قیمت", selectProduct: "پروڈکٹ منتخب کریں", search: "تلاش کریں...", discount: "ڈسکاؤنٹ فیصد", gst: "جی ایس ٹی فیصد", selectShop: "دکاندار منتخب کریں", orderDetails: "آرڈر کی تفصیل", total: "کل رقم"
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
      setShopList([...shopList, { name: shopName, phone: shopPhone, address: shopAddress, area: shopArea, type: shopType, balance: shopBalance, discount: shopDiscount, date }]);
      setShopName(''); setShopPhone(''); setShopAddress(''); setShopArea(''); setShopBalance(''); setShopDiscount('0');
    } else if (activeTab === 'products' && prodName && prodPrice) {
      setProductList([...productList, { name: prodName, price: prodPrice, unit: prodUnit, category: prodCategory, expiry: prodExpiry, qty: prodQty, gst: prodGst, date }]);
      setProdName(''); setProdPrice(''); setProdCategory(''); setProdExpiry(''); setProdQty(''); setProdGst('0');
    } else if (activeTab === 'inventory' && invProduct && invQty) {
      setInventoryList([...inventoryList, { product: invProduct, qty: invQty, purchasePrice: invPurchasePrice, date: invDate || date }]);
      setInvProduct(''); setInvQty(''); setInvPurchasePrice(''); setInvDate('');
    } else if (activeTab === 'orders' && ordShop && ordProduct && ordQty) {
      const selectedProd = productList.find(p => p.name === ordProduct);
      const price = selectedProd ? Number(selectedProd.price) : 0;
      const gst = selectedProd ? Number(selectedProd.gst) : 0;
      const subTotal = price * Number(ordQty);
      const gstAmount = (subTotal * gst) / 100;
      const total = subTotal + gstAmount;
      
      setOrderList([...orderList, { shop: ordShop, product: ordProduct, qty: ordQty, price, gst, total, date }]);
      setOrdShop(''); setOrdProduct(''); setOrdQty('');
    }
  };

  const toggleLang = () => setLang(lang === 'en' ? 'ur' : 'en');

  // سرچ فنکشن
  const filterList = (list) => {
    if (!searchTerm) return list;
    return list.filter(item => 
      (item.name && item.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.product && item.product.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.shop && item.shop.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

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

      <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexWrap: 'wrap' }}>
        <button onClick={() => { setActiveTab('staff'); setSearchTerm(''); }} style={{ flex: 1, minWidth: '80px', padding: '10px', background: activeTab === 'staff' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.staff}</button>
        <button onClick={() => { setActiveTab('shops'); setSearchTerm(''); }} style={{ flex: 1, minWidth: '80px', padding: '10px', background: activeTab === 'shops' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.shops}</button>
        <button onClick={() => { setActiveTab('products'); setSearchTerm(''); }} style={{ flex: 1, minWidth: '80px', padding: '10px', background: activeTab === 'products' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.products}</button>
        <button onClick={() => { setActiveTab('inventory'); setSearchTerm(''); }} style={{ flex: 1, minWidth: '80px', padding: '10px', background: activeTab === 'inventory' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.inventory}</button>
        <button onClick={() => { setActiveTab('orders'); setSearchTerm(''); }} style={{ flex: 1, minWidth: '80px', padding: '10px', background: activeTab === 'orders' ? '#3b82f6' : '#1e293b', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.tabs.orders}</button>
      </div>

      {/* سرچ بار */}
      <div style={{ marginTop: '20px' }}>
        <input 
          type="text" 
          placeholder={text.search} 
          value={searchTerm} 
          onChange={e => setSearchTerm(e.target.value)} 
          style={{ width: '100%', padding: '10px', borderRadius: '5px', border: 'none', background: '#1e293b', color: '#fff' }} 
        />
      </div>

      <div style={{ marginTop: '20px', background: '#1e293b', padding: '20px', borderRadius: '10px' }}>
        <h2>{activeTab === 'staff' ? text.addStaff : activeTab === 'shops' ? text.addShop : activeTab === 'products' ? text.addProduct : activeTab === 'inventory' ? text.addInventory : text.addOrder}</h2>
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
              <input type="number" placeholder={text.discount} value={shopDiscount} onChange={e => setShopDiscount(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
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
              <input type="number" placeholder={text.quantity} value={prodQty} onChange={e => setProdQty(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <select value={prodGst} onChange={e => setProdGst(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }}>
                <option value="0">GST 0%</option>
                <option value="5">GST 5%</option>
                <option value="17">GST 17%</option>
              </select>
            </>
          )}

          {activeTab === 'inventory' && (
            <>
              <select value={invProduct} onChange={e => setInvProduct(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }}>
                <option value="">{text.selectProduct}</option>
                {productList.map((p, i) => <option key={i} value={p.name}>{p.name}</option>)}
              </select>
              <input type="number" placeholder={text.quantity} value={invQty} onChange={e => setInvQty(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <input type="number" placeholder={text.purchasePrice} value={invPurchasePrice} onChange={e => setInvPurchasePrice(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
              <input type="date" value={invDate} onChange={e => setInvDate(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
            </>
          )}

          {activeTab === 'orders' && (
            <>
              <select value={ordShop} onChange={e => setOrdShop(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }}>
                <option value="">{text.selectShop}</option>
                {shopList.map((s, i) => <option key={i} value={s.name}>{s.name}</option>)}
              </select>
              <select value={ordProduct} onChange={e => setOrdProduct(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }}>
                <option value="">{text.selectProduct}</option>
                {productList.map((p, i) => <option key={i} value={p.name}>{p.name} (Rs. {p.price})</option>)}
              </select>
              <input type="number" placeholder={text.quantity} value={ordQty} onChange={e => setOrdQty(e.target.value)} style={{ padding: '10px', borderRadius: '5px', border: 'none' }} />
            </>
          )}

          <button type="submit" style={{ padding: '10px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '5px' }}>{text.addBtn}</button>
        </form>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h2>{text.listTitle}</h2>
        {activeTab === 'staff' && filterList(staffList).map((item, i) => (
          <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
            <span>👤 {item.name} ({item.role}) - 📞 {item.phone} - 📍 {item.area}</span>
            <span style={{ color: '#94a3b8', fontSize: '12px' }}>📅 {item.date}</span>
          </li>
        ))}
        {activeTab === 'shops' && filterList(shopList).map((item, i) => (
          <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
            <span>🏪 {item.name} ({item.type}) - 📍 {item.area} - 💰 Bal: {item.balance} - Disc: {item.discount}%</span>
            <span style={{ color: '#94a3b8', fontSize: '12px' }}>📅 {item.date}</span>
          </li>
        ))}
        {activeTab === 'products' && filterList(productList).map((item, i) => (
          <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
            <span>📦 {item.name} ({item.unit}) - 💰 {item.price} - Qty: {item.qty} - GST: {item.gst}%</span>
            <span style={{ color: '#94a3b8', fontSize: '12px' }}>📅 {item.date}</span>
          </li>
        ))}
        {activeTab === 'inventory' && filterList(inventoryList).map((item, i) => (
          <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
            <span>📥 {item.product} - Qty: {item.qty} - Purchase: {item.purchasePrice}</span>
            <span style={{ color: '#94a3b8', fontSize: '12px' }}>📅 {item.date}</span>
          </li>
        ))}
        {activeTab === 'orders' && filterList(orderList).map((item, i) => (
          <li key={i} style={{ background: '#1e293b', padding: '10px', marginBottom: '5px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between' }}>
            <span>🛒 {item.shop} - {item.product} x {item.qty} - Total: Rs. {item.total}</span>
            <span style={{ color: '#94a3b8', fontSize: '12px' }}>📅 {item.date}</span>
          </li>
        ))}
      </div>
    </main>
  );
}
