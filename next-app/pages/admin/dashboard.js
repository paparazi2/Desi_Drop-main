import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import products from '../../data/products';

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [mounted, setMounted] = useState(false);
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState({
    name: 'Ravindra Prasad Rai',
    email: 'ravindraprasadrai1212@gmail.com',
    avatar: 'R'
  });
  
  // Settings state
  const [storeSettings, setStoreSettings] = useState({
    storeName: 'Desi Drop',
    storeDescription: 'Premium Indian streetwear and fashion',
    storeEmail: 'ravindraprasadrai1212@gmail.com',
    storePhone: '+91 8114534555',
    storeAddress: 'Mumbai, Maharashtra, India',
    currency: 'INR',
    taxRate: 18,
    enableGuestCheckout: true,
    enableCOD: true,
    enableRazorpay: true,
    maintenanceMode: false,
    theme: 'light',
    accentColor: '#ff3e6c',
    secondaryColor: '#fb641b',
    logo: '/images/logoo.webp'
  });
  
  const [notificationSettings, setNotificationSettings] = useState({
    orderConfirmation: true,
    orderShipped: true,
    orderDelivered: true,
    lowStockAlert: true,
    newCustomerRegistration: true,
    marketingEmails: false
  });
  
  const [socialMediaLinks, setSocialMediaLinks] = useState({
    instagram: 'https://instagram.com/desidrop',
    facebook: 'https://facebook.com/desidrop',
    twitter: '',
    youtube: ''
  });
  
  const [adminUsers, setAdminUsers] = useState([
    {
      id: 1,
      name: 'Ravindra Prasad Rai',
      email: 'ravindraprasadrai1212@gmail.com',
      role: 'Owner',
      lastLogin: '2025-06-22 10:30 AM'
    },
    {
      id: 2,
      name: 'Aditya Yadav',
      email: 'aditya@desidrop.com',
      role: 'Manager',
      lastLogin: '2025-06-20 02:15 PM'
    }
  ]);
  
  const [activeSettingsTab, setActiveSettingsTab] = useState('store');
  
  // Mock orders data
  const mockOrders = [
    {
      id: 'ORD67890',
      date: '2025-06-22',
      customer: 'Raj Sharma',
      total: 4999,
      status: 'Delivered',
      items: 3
    },
    {
      id: 'ORD54321',
      date: '2025-06-21',
      customer: 'Priya Singh',
      total: 2499,
      status: 'Processing',
      items: 1
    },
    {
      id: 'ORD98765',
      date: '2025-06-20',
      customer: 'Vikram Patel',
      total: 7499,
      status: 'Shipped',
      items: 4
    },
    {
      id: 'ORD12345',
      date: '2025-06-19',
      customer: 'Ananya Gupta',
      total: 3499,
      status: 'Processing',
      items: 2
    },
    {
      id: 'ORD24680',
      date: '2025-06-18',
      customer: 'Karan Malhotra',
      total: 5999,
      status: 'Delivered',
      items: 3
    }
  ];
  
  // Product management state
  const [productList, setProductList] = useState([]);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [productFormData, setProductFormData] = useState({
    id: '',
    name: '',
    price: '',
    desc: '',
    category: 'Men',
    tags: [],
    sizes: [],
    colors: [],
    stock: '',
    img: ''
  });
  const [imagePreview, setImagePreview] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  useEffect(() => {
    setMounted(true);
    // Check if user is authenticated as admin
    const checkAuth = () => {
      // In a real app, this would verify a token or session
      // For demo, we'll just set it to true
      setIsAuthenticated(true);
    };
    
    checkAuth();
    setOrders(mockOrders);
    setProductList(products);
  }, []);
  
  // If not authenticated, redirect to login
  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push('/login');
    }
  }, [mounted, isAuthenticated, router]);
  
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };
  
  const handleLogout = () => {
    // In a real app, you would clear the auth token/session
    router.push('/login');
  };
  
  const handleStoreSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setStoreSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  const handleNotificationSettingsChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };
  
  const handleSocialMediaChange = (e) => {
    const { name, value } = e.target;
    setSocialMediaLinks(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSaveSettings = (e) => {
    e.preventDefault();
    // In a real app, you would save these settings to a database
    alert('Settings saved successfully!');
  };
  
  // Product form handlers
  const openAddProductModal = () => {
    setCurrentProduct(null);
    setProductFormData({
      id: `ts${String(productList.length + 1).padStart(3, '0')}`,
      name: '',
      price: '',
      desc: '',
      category: 'Men',
      tags: [],
      sizes: [],
      colors: [],
      stock: '',
      img: ''
    });
    setImagePreview('');
    setIsProductModalOpen(true);
  };
  
  const openEditProductModal = (product) => {
    setCurrentProduct(product);
    setProductFormData({
      id: product.id,
      name: product.name,
      price: product.price,
      desc: product.desc,
      category: product.category,
      tags: product.tags || [],
      sizes: product.sizes || [],
      colors: product.colors || [],
      stock: product.stock,
      img: product.img
    });
    setImagePreview(product.img);
    setIsProductModalOpen(true);
  };
  
  const closeProductModal = () => {
    setIsProductModalOpen(false);
    setCurrentProduct(null);
    setUploadProgress(0);
  };
  
  const handleProductFormChange = (e) => {
    const { name, value } = e.target;
    setProductFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleTagsChange = (e) => {
    const tags = e.target.value.split(',').map(tag => tag.trim()).filter(Boolean);
    setProductFormData(prev => ({
      ...prev,
      tags
    }));
  };
  
  const handleSizesChange = (size) => {
    setProductFormData(prev => {
      const sizes = [...prev.sizes];
      if (sizes.includes(size)) {
        return { ...prev, sizes: sizes.filter(s => s !== size) };
      } else {
        return { ...prev, sizes: [...sizes, size] };
      }
    });
  };
  
  const handleColorChange = (e) => {
    const colors = e.target.value.split(',').map(color => color.trim()).filter(Boolean);
    setProductFormData(prev => ({
      ...prev,
      colors
    }));
  };
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // In a real app, you would upload to a server or cloud storage
    // For demo purposes, we'll use a local URL
    const reader = new FileReader();
    reader.onloadstart = () => {
      setIsUploading(true);
      setUploadProgress(0);
    };
    
    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        const progress = Math.round((e.loaded / e.total) * 100);
        setUploadProgress(progress);
      }
    };
    
    reader.onload = (e) => {
      setImagePreview(e.target.result);
      setProductFormData(prev => ({
        ...prev,
        img: e.target.result
      }));
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(100);
      }, 500);
    };
    
    reader.readAsDataURL(file);
  };
  
  const handleProductSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!productFormData.name || !productFormData.price || !productFormData.img) {
      alert('Please fill in all required fields');
      return;
    }
    
    // Convert price to number
    const formattedProduct = {
      ...productFormData,
      price: parseFloat(productFormData.price),
      stock: parseInt(productFormData.stock, 10)
    };
    
    // Update or add product
    if (currentProduct) {
      // Update existing product
      setProductList(prev => 
        prev.map(p => p.id === currentProduct.id ? formattedProduct : p)
      );
    } else {
      // Add new product
      setProductList(prev => [...prev, formattedProduct]);
    }
    
    closeProductModal();
  };
  
  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProductList(prev => prev.filter(p => p.id !== productId));
    }
  };
  
  // Filter products based on search term
  const filteredProducts = productList.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.id.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  if (!mounted || !isAuthenticated) {
    return <div className="page-section">Loading...</div>;
  }
  
  return (
    <>
      <Head>
        <title>Admin Dashboard | Desi Drop</title>
        <meta name="description" content="Admin dashboard for Desi Drop" />
      </Head>
      
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-sidebar-header">
            <Image src="/images/logoo.webp" alt="Desi Drop Logo" width={40} height={40} />
            <h2>Admin Panel</h2>
          </div>
          
          <nav className="admin-nav">
            <button 
              className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <svg viewBox="0 0 24 24" width="18" height="18">
                <rect x="3" y="3" width="7" height="9" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="3" width="7" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="12" width="7" height="9" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="3" y="16" width="7" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              Dashboard
            </button>
            <button 
              className={`admin-nav-item ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M20 3H4a1 1 0 00-1 1v16a1 1 0 001 1h16a1 1 0 001-1V4a1 1 0 00-1-1z" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M16 10l-4-4-8 8V20h6l6-6z" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="15" cy="9" r="1" fill="currentColor" />
              </svg>
              Products
            </button>
            <button 
              className={`admin-nav-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="9" y="3" width="6" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="9" y1="12" x2="15" y2="12" stroke="currentColor" strokeWidth="2" />
                <line x1="9" y1="16" x2="15" y2="16" stroke="currentColor" strokeWidth="2" />
              </svg>
              Orders
            </button>
            <button 
              className={`admin-nav-item ${activeTab === 'customers' ? 'active' : ''}`}
              onClick={() => setActiveTab('customers')}
            >
              <svg viewBox="0 0 24 24" width="18" height="18">
                <circle cx="12" cy="7" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M5 21v-2a7 7 0 0114 0v2" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              Customers
            </button>
            <button 
              className={`admin-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <svg viewBox="0 0 24 24" width="18" height="18">
                <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              Settings
            </button>
          </nav>
          
          <div className="admin-sidebar-footer">
            <Link href="/" className="view-site-link">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M15 3h6v6" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M10 14L21 3" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              View Site
            </Link>
            <button className="logout-button" onClick={handleLogout}>
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M16 17l5-5-5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M21 12H9" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              Logout
            </button>
          </div>
        </aside>
        
        <main className="admin-content">
          <header className="admin-header">
            <div className="admin-search">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={handleSearch}
              />
              <svg viewBox="0 0 24 24" width="18" height="18">
                <circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            
            <div className="admin-profile">
              <div className="admin-info">
                <span className="admin-name">{adminUser.name}</span>
                <span className="admin-email">{adminUser.email}</span>
              </div>
              <div className="admin-avatar">
                <div className="avatar-circle">
                  {adminUser.avatar}
                </div>
              </div>
            </div>
          </header>
          
          <div className="admin-page-content">
            {activeTab === 'overview' && (
              <div className="admin-overview">
                <h1>Dashboard Overview</h1>
                
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon">
                      <svg viewBox="0 0 24 24" width="24" height="24">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7z" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="stat-content">
                      <h3>Total Orders</h3>
                      <div className="stat-value">152</div>
                      <div className="stat-trend positive">+12% this month</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">
                      <svg viewBox="0 0 24 24" width="24" height="24">
                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="stat-content">
                      <h3>Revenue</h3>
                      <div className="stat-value">₹1,24,500</div>
                      <div className="stat-trend positive">+8% this month</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">
                      <svg viewBox="0 0 24 24" width="24" height="24">
                        <circle cx="12" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M20 21v-2a8 8 0 00-16 0v2" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="stat-content">
                      <h3>Customers</h3>
                      <div className="stat-value">89</div>
                      <div className="stat-trend positive">+5% this month</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">
                      <svg viewBox="0 0 24 24" width="24" height="24">
                        <rect x="2" y="3" width="20" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M12 8v8M8 12h8" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="stat-content">
                      <h3>Products</h3>
                      <div className="stat-value">{products.length}</div>
                      <div className="stat-trend neutral">No change</div>
                    </div>
                  </div>
                </div>
                
                <div className="admin-sections">
                  <div className="admin-section">
                    <div className="section-header">
                      <h2>Recent Orders</h2>
                      <button className="view-all-btn" onClick={() => setActiveTab('orders')}>View All</button>
                    </div>
                    <div className="orders-table-container">
                      <table className="orders-table">
                        <thead>
                          <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.slice(0, 5).map(order => (
                            <tr key={order.id}>
                              <td>{order.id}</td>
                              <td>{order.customer}</td>
                              <td>{order.date}</td>
                              <td>₹{order.total.toLocaleString('en-IN')}</td>
                              <td>
                                <span className={`status-badge ${order.status.toLowerCase()}`}>
                                  {order.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  
                  <div className="admin-section">
                    <div className="section-header">
                      <h2>Top Products</h2>
                      <button className="view-all-btn" onClick={() => setActiveTab('products')}>View All</button>
                    </div>
                    <div className="top-products">
                      {products.slice(0, 4).map(product => (
                        <div key={product.id} className="top-product-card">
                          <div className="product-img">
                            <Image src={product.img} alt={product.name} width={60} height={60} />
                          </div>
                          <div className="product-info">
                            <h3>{product.name}</h3>
                            <p>₹{Math.round(product.price * 83).toLocaleString('en-IN')}</p>
                          </div>
                          <div className="product-stock">
                            <span className={product.stock > 20 ? 'in-stock' : 'low-stock'}>
                              {product.stock > 20 ? 'In Stock' : 'Low Stock'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'products' && (
              <div className="admin-products">
                <div className="section-header">
                  <h1>Products</h1>
                  <button className="add-new-btn" onClick={openAddProductModal}>
                    <svg viewBox="0 0 24 24" width="18" height="18">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    Add New Product
                  </button>
                </div>
                
                <div className="products-grid">
                  {filteredProducts.map(product => (
                    <div key={product.id} className="admin-product-card">
                      <div className="product-image">
                        <Image src={product.img} alt={product.name} width={100} height={100} />
                      </div>
                      <div className="product-details">
                        <h3>{product.name}</h3>
                        <p className="product-id">ID: {product.id}</p>
                        <p className="product-price">₹{Math.round(product.price * 83).toLocaleString('en-IN')}</p>
                        <div className="product-stock-info">
                          <span className={product.stock > 20 ? 'in-stock' : 'low-stock'}>
                            {product.stock} in stock
                          </span>
                        </div>
                      </div>
                      <div className="product-actions">
                        <button className="edit-btn" onClick={() => openEditProductModal(product)}>Edit</button>
                        <button className="delete-btn" onClick={() => handleDeleteProduct(product.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
                
                {filteredProducts.length === 0 && (
                  <p className="no-products">No products found.</p>
                )}
                
                {/* Product Modal */}
                {isProductModalOpen && (
                  <div className="modal-overlay">
                    <div className="modal-content product-modal">
                      <div className="modal-header">
                        <h2>{currentProduct ? 'Edit Product' : 'Add New Product'}</h2>
                        <button className="modal-close" onClick={closeProductModal}>
                          <svg viewBox="0 0 24 24" width="24" height="24">
                            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>
                      
                      <form onSubmit={handleProductSubmit} className="product-form">
                        <div className="form-columns">
                          <div className="form-column">
                            <div className="form-group">
                              <label htmlFor="id">Product ID*</label>
                              <input
                                type="text"
                                id="id"
                                name="id"
                                value={productFormData.id}
                                onChange={handleProductFormChange}
                                readOnly={!!currentProduct}
                                required
                              />
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="name">Product Name*</label>
                              <input
                                type="text"
                                id="name"
                                name="name"
                                value={productFormData.name}
                                onChange={handleProductFormChange}
                                required
                              />
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="price">Price (USD)*</label>
                              <input
                                type="number"
                                id="price"
                                name="price"
                                value={productFormData.price}
                                onChange={handleProductFormChange}
                                step="0.01"
                                min="0"
                                required
                              />
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="category">Category*</label>
                              <select
                                id="category"
                                name="category"
                                value={productFormData.category}
                                onChange={handleProductFormChange}
                                required
                              >
                                <option value="Men">Men</option>
                                <option value="Women">Women</option>
                                <option value="Unisex">Unisex</option>
                              </select>
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="stock">Stock*</label>
                              <input
                                type="number"
                                id="stock"
                                name="stock"
                                value={productFormData.stock}
                                onChange={handleProductFormChange}
                                min="0"
                                required
                              />
                            </div>
                          </div>
                          
                          <div className="form-column">
                            <div className="form-group">
                              <label htmlFor="desc">Description</label>
                              <textarea
                                id="desc"
                                name="desc"
                                value={productFormData.desc}
                                onChange={handleProductFormChange}
                                rows="3"
                              ></textarea>
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="tags">Tags (comma separated)</label>
                              <input
                                type="text"
                                id="tags"
                                name="tags"
                                value={productFormData.tags.join(', ')}
                                onChange={handleTagsChange}
                                placeholder="casual, basic, etc."
                              />
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="colors">Colors (comma separated)</label>
                              <input
                                type="text"
                                id="colors"
                                name="colors"
                                value={productFormData.colors.join(', ')}
                                onChange={handleColorChange}
                                placeholder="Black, White, etc."
                              />
                            </div>
                            
                            <div className="form-group">
                              <label>Available Sizes</label>
                              <div className="size-options">
                                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                                  <label key={size} className="size-option">
                                    <input
                                      type="checkbox"
                                      checked={productFormData.sizes.includes(size)}
                                      onChange={() => handleSizesChange(size)}
                                    />
                                    <span>{size}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="form-group image-upload-group">
                          <label>Product Image*</label>
                          <div className="image-upload-container">
                            <div className="image-preview">
                              {imagePreview ? (
                                <img src={imagePreview} alt="Product Preview" />
                              ) : (
                                <div className="no-image">
                                  <svg viewBox="0 0 24 24" width="48" height="48">
                                    <rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                                    <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
                                    <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="2" />
                                  </svg>
                                  <p>No image selected</p>
                                </div>
                              )}
                              
                              {isUploading && (
                                <div className="upload-progress">
                                  <div className="progress-bar">
                                    <div 
                                      className="progress-fill" 
                                      style={{ width: `${uploadProgress}%` }}
                                    ></div>
                                  </div>
                                  <span>{uploadProgress}%</span>
                                </div>
                              )}
                            </div>
                            
                            <div className="image-upload-actions">
                              <label className="upload-btn">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleImageChange}
                                  hidden
                                />
                                {imagePreview ? 'Change Image' : 'Upload Image'}
                              </label>
                              {imagePreview && (
                                <button
                                  type="button"
                                  className="remove-image-btn"
                                  onClick={() => {
                                    setImagePreview('');
                                    setProductFormData(prev => ({ ...prev, img: '' }));
                                  }}
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="modal-actions">
                          <button type="button" className="cancel-btn" onClick={closeProductModal}>
                            Cancel
                          </button>
                          <button type="submit" className="save-btn">
                            {currentProduct ? 'Update Product' : 'Add Product'}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'orders' && (
              <div className="admin-orders">
                <h1>Orders</h1>
                
                <div className="order-filters">
                  <div className="filter-group">
                    <label>Status</label>
                    <select>
                      <option value="">All</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div className="filter-group">
                    <label>Date Range</label>
                    <select>
                      <option value="7">Last 7 days</option>
                      <option value="30">Last 30 days</option>
                      <option value="90">Last 90 days</option>
                      <option value="all">All time</option>
                    </select>
                  </div>
                </div>
                
                <div className="orders-table-container">
                  <table className="orders-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map(order => (
                        <tr key={order.id}>
                          <td>{order.id}</td>
                          <td>{order.customer}</td>
                          <td>{order.date}</td>
                          <td>{order.items}</td>
                          <td>₹{order.total.toLocaleString('en-IN')}</td>
                          <td>
                            <span className={`status-badge ${order.status.toLowerCase()}`}>
                              {order.status}
                            </span>
                          </td>
                          <td>
                            <div className="table-actions">
                              <button className="view-btn">View</button>
                              <button className="edit-btn">Update</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            {activeTab === 'customers' && (
              <div className="admin-customers">
                <h1>Customers</h1>
                <p className="section-message">Customer management feature coming soon.</p>
              </div>
            )}
            
            {activeTab === 'settings' && (
              <div className="admin-settings">
                <h1>Settings</h1>
                
                <div className="settings-tabs">
                  <button 
                    className={`settings-tab ${activeSettingsTab === 'store' ? 'active' : ''}`}
                    onClick={() => setActiveSettingsTab('store')}
                  >
                    Store Settings
                  </button>
                  <button 
                    className={`settings-tab ${activeSettingsTab === 'notifications' ? 'active' : ''}`}
                    onClick={() => setActiveSettingsTab('notifications')}
                  >
                    Notifications
                  </button>
                  <button 
                    className={`settings-tab ${activeSettingsTab === 'users' ? 'active' : ''}`}
                    onClick={() => setActiveSettingsTab('users')}
                  >
                    User Management
                  </button>
                  <button 
                    className={`settings-tab ${activeSettingsTab === 'social' ? 'active' : ''}`}
                    onClick={() => setActiveSettingsTab('social')}
                  >
                    Social Media
                  </button>
                  <button 
                    className={`settings-tab ${activeSettingsTab === 'backup' ? 'active' : ''}`}
                    onClick={() => setActiveSettingsTab('backup')}
                  >
                    Backup & Export
                  </button>
                </div>
                
                <div className="settings-content">
                  <form onSubmit={handleSaveSettings}>
                    {activeSettingsTab === 'store' && (
                      <>
                        <div className="settings-section">
                          <h2>Store Information</h2>
                          
                          <div className="settings-grid">
                            <div className="form-group">
                              <label htmlFor="storeName">Store Name</label>
                              <input
                                type="text"
                                id="storeName"
                                name="storeName"
                                value={storeSettings.storeName}
                                onChange={handleStoreSettingsChange}
                              />
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="storeEmail">Store Email</label>
                              <input
                                type="email"
                                id="storeEmail"
                                name="storeEmail"
                                value={storeSettings.storeEmail}
                                onChange={handleStoreSettingsChange}
                              />
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="storePhone">Store Phone</label>
                              <input
                                type="tel"
                                id="storePhone"
                                name="storePhone"
                                value={storeSettings.storePhone}
                                onChange={handleStoreSettingsChange}
                              />
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="storeAddress">Store Address</label>
                              <input
                                type="text"
                                id="storeAddress"
                                name="storeAddress"
                                value={storeSettings.storeAddress}
                                onChange={handleStoreSettingsChange}
                              />
                            </div>
                          </div>
                          
                          <div className="form-group full-width">
                            <label htmlFor="storeDescription">Store Description</label>
                            <textarea
                              id="storeDescription"
                              name="storeDescription"
                              value={storeSettings.storeDescription}
                              onChange={handleStoreSettingsChange}
                              rows="3"
                            ></textarea>
                          </div>
                        </div>
                        
                        <div className="settings-section">
                          <h2>Payment & Checkout</h2>
                          
                          <div className="settings-grid">
                            <div className="form-group">
                              <label htmlFor="currency">Currency</label>
                              <select
                                id="currency"
                                name="currency"
                                value={storeSettings.currency}
                                onChange={handleStoreSettingsChange}
                              >
                                <option value="INR">Indian Rupee (₹)</option>
                                <option value="USD">US Dollar ($)</option>
                                <option value="EUR">Euro (€)</option>
                                <option value="GBP">British Pound (£)</option>
                              </select>
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="taxRate">Tax Rate (%)</label>
                              <input
                                type="number"
                                id="taxRate"
                                name="taxRate"
                                value={storeSettings.taxRate}
                                onChange={handleStoreSettingsChange}
                                min="0"
                                max="100"
                              />
                            </div>
                          </div>
                          
                          <div className="settings-checkboxes">
                            <div className="checkbox-group">
                              <input
                                type="checkbox"
                                id="enableGuestCheckout"
                                name="enableGuestCheckout"
                                checked={storeSettings.enableGuestCheckout}
                                onChange={handleStoreSettingsChange}
                              />
                              <label htmlFor="enableGuestCheckout">Enable Guest Checkout</label>
                            </div>
                            
                            <div className="checkbox-group">
                              <input
                                type="checkbox"
                                id="enableCOD"
                                name="enableCOD"
                                checked={storeSettings.enableCOD}
                                onChange={handleStoreSettingsChange}
                              />
                              <label htmlFor="enableCOD">Enable Cash on Delivery</label>
                            </div>
                            
                            <div className="checkbox-group">
                              <input
                                type="checkbox"
                                id="enableRazorpay"
                                name="enableRazorpay"
                                checked={storeSettings.enableRazorpay}
                                onChange={handleStoreSettingsChange}
                              />
                              <label htmlFor="enableRazorpay">Enable Razorpay</label>
                            </div>
                          </div>
                        </div>
                        
                        <div className="settings-section">
                          <h2>Appearance</h2>
                          
                          <div className="settings-grid">
                            <div className="form-group">
                              <label htmlFor="theme">Theme</label>
                              <select
                                id="theme"
                                name="theme"
                                value={storeSettings.theme}
                                onChange={handleStoreSettingsChange}
                              >
                                <option value="light">Light</option>
                                <option value="dark">Dark</option>
                                <option value="auto">Auto (System)</option>
                              </select>
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="accentColor">Accent Color</label>
                              <div className="color-picker">
                                <input
                                  type="color"
                                  id="accentColor"
                                  name="accentColor"
                                  value={storeSettings.accentColor}
                                  onChange={handleStoreSettingsChange}
                                />
                                <input
                                  type="text"
                                  value={storeSettings.accentColor}
                                  onChange={handleStoreSettingsChange}
                                  name="accentColor"
                                />
                              </div>
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="secondaryColor">Secondary Color</label>
                              <div className="color-picker">
                                <input
                                  type="color"
                                  id="secondaryColor"
                                  name="secondaryColor"
                                  value={storeSettings.secondaryColor}
                                  onChange={handleStoreSettingsChange}
                                />
                                <input
                                  type="text"
                                  value={storeSettings.secondaryColor}
                                  onChange={handleStoreSettingsChange}
                                  name="secondaryColor"
                                />
                              </div>
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="logo">Store Logo</label>
                              <div className="logo-preview">
                                <Image 
                                  src={storeSettings.logo} 
                                  alt="Store Logo" 
                                  width={100} 
                                  height={100} 
                                />
                                <button type="button" className="change-logo-btn">Change Logo</button>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="settings-section">
                          <h2>Maintenance Mode</h2>
                          
                          <div className="maintenance-toggle">
                            <div className="toggle-switch">
                              <input
                                type="checkbox"
                                id="maintenanceMode"
                                name="maintenanceMode"
                                checked={storeSettings.maintenanceMode}
                                onChange={handleStoreSettingsChange}
                              />
                              <label htmlFor="maintenanceMode"></label>
                            </div>
                            <div className="toggle-label">
                              <span>Maintenance Mode {storeSettings.maintenanceMode ? 'On' : 'Off'}</span>
                              <p>When enabled, customers will see a maintenance page instead of your store.</p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {activeSettingsTab === 'notifications' && (
                      <div className="settings-section">
                        <h2>Notification Settings</h2>
                        
                        <div className="settings-checkboxes">
                          <div className="checkbox-group">
                            <input
                              type="checkbox"
                              id="orderConfirmation"
                              name="orderConfirmation"
                              checked={notificationSettings.orderConfirmation}
                              onChange={handleNotificationSettingsChange}
                            />
                            <label htmlFor="orderConfirmation">Order Confirmation</label>
                          </div>
                          
                          <div className="checkbox-group">
                            <input
                              type="checkbox"
                              id="orderShipped"
                              name="orderShipped"
                              checked={notificationSettings.orderShipped}
                              onChange={handleNotificationSettingsChange}
                            />
                            <label htmlFor="orderShipped">Order Shipped</label>
                          </div>
                          
                          <div className="checkbox-group">
                            <input
                              type="checkbox"
                              id="orderDelivered"
                              name="orderDelivered"
                              checked={notificationSettings.orderDelivered}
                              onChange={handleNotificationSettingsChange}
                            />
                            <label htmlFor="orderDelivered">Order Delivered</label>
                          </div>
                          
                          <div className="checkbox-group">
                            <input
                              type="checkbox"
                              id="lowStockAlert"
                              name="lowStockAlert"
                              checked={notificationSettings.lowStockAlert}
                              onChange={handleNotificationSettingsChange}
                            />
                            <label htmlFor="lowStockAlert">Low Stock Alerts</label>
                          </div>
                          
                          <div className="checkbox-group">
                            <input
                              type="checkbox"
                              id="newCustomerRegistration"
                              name="newCustomerRegistration"
                              checked={notificationSettings.newCustomerRegistration}
                              onChange={handleNotificationSettingsChange}
                            />
                            <label htmlFor="newCustomerRegistration">New Customer Registration</label>
                          </div>
                          
                          <div className="checkbox-group">
                            <input
                              type="checkbox"
                              id="marketingEmails"
                              name="marketingEmails"
                              checked={notificationSettings.marketingEmails}
                              onChange={handleNotificationSettingsChange}
                            />
                            <label htmlFor="marketingEmails">Marketing Emails</label>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {activeSettingsTab === 'users' && (
                      <div className="settings-section">
                        <h2>User Management</h2>
                        
                        <div className="admin-users-table">
                          <table>
                            <thead>
                              <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Last Login</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {adminUsers.map(user => (
                                <tr key={user.id}>
                                  <td>{user.name}</td>
                                  <td>{user.email}</td>
                                  <td>{user.role}</td>
                                  <td>{user.lastLogin}</td>
                                  <td>
                                    <div className="table-actions">
                                      <button type="button" className="edit-btn">Edit</button>
                                      {user.role !== 'Owner' && (
                                        <button type="button" className="delete-btn">Remove</button>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        
                        <button type="button" className="add-new-btn">
                          <svg viewBox="0 0 24 24" width="18" height="18">
                            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" />
                          </svg>
                          Add New User
                        </button>
                      </div>
                    )}
                    
                    {activeSettingsTab === 'social' && (
                      <div className="settings-section">
                        <h2>Social Media Links</h2>
                        
                        <div className="settings-grid">
                          <div className="form-group">
                            <label htmlFor="instagram">Instagram</label>
                            <input
                              type="url"
                              id="instagram"
                              name="instagram"
                              value={socialMediaLinks.instagram}
                              onChange={handleSocialMediaChange}
                              placeholder="https://instagram.com/yourbrand"
                            />
                          </div>
                          
                          <div className="form-group">
                            <label htmlFor="facebook">Facebook</label>
                            <input
                              type="url"
                              id="facebook"
                              name="facebook"
                              value={socialMediaLinks.facebook}
                              onChange={handleSocialMediaChange}
                              placeholder="https://facebook.com/yourbrand"
                            />
                          </div>
                          
                          <div className="form-group">
                            <label htmlFor="twitter">Twitter</label>
                            <input
                              type="url"
                              id="twitter"
                              name="twitter"
                              value={socialMediaLinks.twitter}
                              onChange={handleSocialMediaChange}
                              placeholder="https://twitter.com/yourbrand"
                            />
                          </div>
                          
                          <div className="form-group">
                            <label htmlFor="youtube">YouTube</label>
                            <input
                              type="url"
                              id="youtube"
                              name="youtube"
                              value={socialMediaLinks.youtube}
                              onChange={handleSocialMediaChange}
                              placeholder="https://youtube.com/yourbrand"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {activeSettingsTab === 'backup' && (
                      <div className="settings-section">
                        <h2>Backup & Export</h2>
                        
                        <div className="backup-options">
                          <div className="backup-option">
                            <h3>Export Products</h3>
                            <p>Download all product data in CSV format</p>
                            <button type="button" className="backup-btn">Export Products</button>
                          </div>
                          
                          <div className="backup-option">
                            <h3>Export Orders</h3>
                            <p>Download all order data in CSV format</p>
                            <button type="button" className="backup-btn">Export Orders</button>
                          </div>
                          
                          <div className="backup-option">
                            <h3>Export Customers</h3>
                            <p>Download all customer data in CSV format</p>
                            <button type="button" className="backup-btn">Export Customers</button>
                          </div>
                          
                          <div className="backup-option">
                            <h3>Full Database Backup</h3>
                            <p>Create a complete backup of your store data</p>
                            <button type="button" className="backup-btn primary">Create Backup</button>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="settings-actions">
                      <button type="submit" className="save-settings-btn">Save Settings</button>
                      <button type="button" className="reset-settings-btn">Reset to Defaults</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
