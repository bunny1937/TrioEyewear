import { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BsEyeglasses, BsGrid, BsBox, BsImage, BsGear, 
  BsPlus, BsPencil, BsTrash, BsX, BsBoxArrowRight,
  BsDatabase
} from 'react-icons/bs';
import styles from '../../styles/Admin.module.css';

const ADMIN_PASSWORD = 'admin123';

export default function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    category: 'power',
    subcategory: '',
    gender: 'unisex',
    frameShape: '',
    isNew: false,
    featured: false
  });

  useEffect(() => {
    const loggedIn = sessionStorage.getItem('adminLoggedIn');
    if (loggedIn === 'true') {
      setIsLoggedIn(true);
      fetchProducts();
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      sessionStorage.setItem('adminLoggedIn', 'true');
      fetchProducts();
      setError('');
    } else {
      setError('Invalid password');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('adminLoggedIn');
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const seedDatabase = async () => {
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        alert('Database seeded successfully!');
        fetchProducts();
      } else {
        alert('Error seeding database: ' + data.error);
      }
    } catch (error) {
      alert('Error seeding database');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
      image: ''
    };

    try {
      const url = editingProduct 
        ? `/api/products/${editingProduct._id}`
        : '/api/products';
      
      const res = await fetch(url, {
        method: editingProduct ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });

      if (res.ok) {
        setShowModal(false);
        resetForm();
        fetchProducts();
      }
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      description: product.description || '',
      price: product.price?.toString() || '',
      originalPrice: product.originalPrice?.toString() || '',
      category: product.category || 'power',
      subcategory: product.subcategory || '',
      gender: product.gender || 'unisex',
      frameShape: product.frameShape || '',
      isNew: product.isNew || false,
      featured: product.featured || false
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchProducts();
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const resetForm = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      originalPrice: '',
      category: 'power',
      subcategory: '',
      gender: 'unisex',
      frameShape: '',
      isNew: false,
      featured: false
    });
  };

  const openAddModal = () => {
    resetForm();
    setShowModal(true);
  };

  if (!isLoggedIn) {
    return (
      <>
        <Head>
          <title>Admin Login - OPTICA</title>
        </Head>
        <div className={styles.adminPage}>
          <div className={styles.loginContainer}>
            <motion.div 
              className={styles.loginCard}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1><BsEyeglasses /> Admin</h1>
              <p>Enter password to access dashboard</p>
              
              {error && <div className={styles.error}>{error}</div>}
              
              <form onSubmit={handleLogin}>
                <div className={styles.formGroup}>
                  <label>Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                  />
                </div>
                <button type="submit" className={styles.loginBtn}>
                  Login
                </button>
              </form>
              <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--secondary)' }}>
                Default password: admin123
              </p>
            </motion.div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Admin Dashboard - OPTICA</title>
      </Head>
      <div className={styles.adminPage}>
        <div className={styles.dashboard}>
          <aside className={styles.sidebar}>
            <div className={styles.sidebarLogo}>
              <BsEyeglasses />
              <span>OPTICA</span>
            </div>
            <nav className={styles.sidebarNav}>
              <div 
                className={`${styles.navItem} ${activeTab === 'products' ? styles.active : ''}`}
                onClick={() => setActiveTab('products')}
              >
                <span className={styles.navIcon}><BsBox /></span>
                <span>Products</span>
              </div>
              <div 
                className={`${styles.navItem} ${activeTab === 'categories' ? styles.active : ''}`}
                onClick={() => setActiveTab('categories')}
              >
                <span className={styles.navIcon}><BsGrid /></span>
                <span>Categories</span>
              </div>
              <div 
                className={`${styles.navItem} ${activeTab === 'banners' ? styles.active : ''}`}
                onClick={() => setActiveTab('banners')}
              >
                <span className={styles.navIcon}><BsImage /></span>
                <span>Banners</span>
              </div>
              <div 
                className={`${styles.navItem} ${activeTab === 'settings' ? styles.active : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                <span className={styles.navIcon}><BsGear /></span>
                <span>Settings</span>
              </div>
            </nav>
          </aside>

          <main className={styles.mainContent}>
            <div className={styles.header}>
              <h1>
                {activeTab === 'products' && 'Products'}
                {activeTab === 'categories' && 'Categories'}
                {activeTab === 'banners' && 'Banners'}
                {activeTab === 'settings' && 'Settings'}
              </h1>
              <div className={styles.headerActions}>
                <button className={styles.addBtn} onClick={seedDatabase}>
                  <BsDatabase /> Seed Data
                </button>
                {activeTab === 'products' && (
                  <button className={styles.addBtn} onClick={openAddModal}>
                    <BsPlus /> Add Product
                  </button>
                )}
                <button className={styles.logoutBtn} onClick={handleLogout}>
                  <BsBoxArrowRight /> Logout
                </button>
              </div>
            </div>

            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3>{products.length}</h3>
                <p>Total Products</p>
              </div>
              <div className={styles.statCard}>
                <h3>{products.filter(p => p.category === 'power').length}</h3>
                <p>Power Glasses</p>
              </div>
              <div className={styles.statCard}>
                <h3>{products.filter(p => p.category === 'sunglasses').length}</h3>
                <p>Sunglasses</p>
              </div>
              <div className={styles.statCard}>
                <h3>{products.filter(p => p.featured).length}</h3>
                <p>Featured</p>
              </div>
            </div>

            {activeTab === 'products' && (
              <div className={styles.tableContainer}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Subcategory</th>
                      <th>Price</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id || product.id}>
                        <td>{product.name}</td>
                        <td>
                          <span className={`${styles.badge} ${product.category === 'power' ? styles.badgePower : styles.badgeSunglasses}`}>
                            {product.category}
                          </span>
                        </td>
                        <td>{product.subcategory}</td>
                        <td>${product.price}</td>
                        <td>
                          <div className={styles.actionBtns}>
                            <button 
                              className={`${styles.actionBtn} ${styles.editBtn}`}
                              onClick={() => handleEdit(product)}
                            >
                              <BsPencil />
                            </button>
                            <button 
                              className={`${styles.actionBtn} ${styles.deleteBtn}`}
                              onClick={() => handleDelete(product._id)}
                            >
                              <BsTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </main>
        </div>

        <AnimatePresence>
          {showModal && (
            <motion.div 
              className={styles.modal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
            >
              <motion.div 
                className={styles.modalContent}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className={styles.modalHeader}>
                  <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                  <button className={styles.closeBtn} onClick={() => setShowModal(false)}>
                    <BsX />
                  </button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className={styles.formGroup}>
                    <label>Product Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Description</label>
                    <input
                      type="text"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      required
                    />
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Price ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Original Price ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.originalPrice}
                        onChange={(e) => setFormData({...formData, originalPrice: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                      >
                        <option value="power">Power Glasses</option>
                        <option value="sunglasses">Sunglasses</option>
                      </select>
                    </div>
                    <div className={styles.formGroup}>
                      <label>Subcategory</label>
                      <input
                        type="text"
                        value={formData.subcategory}
                        onChange={(e) => setFormData({...formData, subcategory: e.target.value})}
                        placeholder="e.g., progressive, aviator"
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Gender</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({...formData, gender: e.target.value})}
                      >
                        <option value="unisex">Unisex</option>
                        <option value="men">Men</option>
                        <option value="women">Women</option>
                      </select>
                    </div>
                    <div className={styles.formGroup}>
                      <label>Frame Shape</label>
                      <input
                        type="text"
                        value={formData.frameShape}
                        onChange={(e) => setFormData({...formData, frameShape: e.target.value})}
                        placeholder="e.g., round, square"
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <input
                          type="checkbox"
                          checked={formData.isNew}
                          onChange={(e) => setFormData({...formData, isNew: e.target.checked})}
                        />
                        Mark as New
                      </label>
                    </div>
                    <div className={styles.formGroup}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <input
                          type="checkbox"
                          checked={formData.featured}
                          onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                        />
                        Featured Product
                      </label>
                    </div>
                  </div>

                  <button type="submit" className={styles.submitBtn}>
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
