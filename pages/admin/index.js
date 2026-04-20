import { useState, useEffect,useCallback } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BsEyeglasses, BsBox,  BsBoxArrowRight, BsX,  BsCheckCircle, BsTrash, BsUpload,BsGrid,BsPencil
} from 'react-icons/bs';
import styles from '../../styles/Admin.module.css';

export default function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [usageData, setUsageData] = useState(null);

  // Bulk upload states
  const [bulkImages, setBulkImages] = useState([]);
  const [uploadingBulk, setUploadingBulk] = useState(false);

  const subcategoryOptions = {
    sunglasses: ['aviator', 'wayfarer', 'round', 'square', 'cat-eye', 'oval', 'clubmaster', 'oversized'],
  };

  const frameMaterialOptions = ['Acetate', 'Metal', 'Titanium', 'Stainless Steel', 'Plastic', 'Wood', 'Carbon Fiber', 'Mixed'];
  const lensTypeOptions = ['Single Vision', 'Progressive', 'Bifocal', 'Photochromic', 'Polarized', 'Anti-Reflective'];

useEffect(() => {
  fetchProducts();
}, [fetchProducts]); // Re-fetch when URL params change

const fetchProducts = useCallback(async () => {  try {
    const res = await fetch('/api/products?limit=100');
    const data = await res.json();
    setProducts(data.products || []);
  } catch (error) {
    console.error('Error fetching products:', error);
  }
},[]);

const fetchUsage = useCallback(async () => {
      try {
      const res = await fetch('/api/admin/usage');
      const data = await res.json();
      if (data.success) setUsageData(data);
    } catch (error) {
      console.error('Error fetching usage:', error);
    }
 }, []);

const checkAuth = useCallback(async () => {
  try {
    const res = await fetch('/api/admin/verify');
    const data = await res.json();
    if (data.success) {
      setIsLoggedIn(true);
      fetchProducts();
      fetchUsage();
    }
  } catch {
    setIsLoggedIn(false);
  }
}, [fetchProducts, fetchUsage]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);



  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (data.success) {
        setIsLoggedIn(true);
        fetchProducts();
        fetchUsage();
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (error) {
      setError('Login error');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleBulkImageSelect = async (e) => {
    const files = Array.from(e.target.files).slice(0, 10);
    
    const imageCards = files.map((file, index) => ({
      id: `img-${Date.now()}-${index}`,
      file,
      preview: URL.createObjectURL(file),
      uploadedUrl: null,
      uploading: false,
      progress: 0,
      imageInfo: null,
      formData: {
        name: '',
        description: '',
        price: '',
        originalPrice: '',
        category: 'sunglasses',
        subcategory: '',
        gender: 'unisex',
        frameShape: '',
        frameMaterial: '',
        frameColor: '',
        lensColor: '',
        lensType: '',
        lensMaterial: '',
        uvProtection: 'UV400',
        polarized: false,
        frameWidth: '',
        lensWidth: '',
        lensHeight: '',
        bridgeWidth: '',
        templeLength: '',
        weight: '',
        brand: '',
        model: '',
        sku: '',
        isNew: false,
        featured: false,
        tags: ''
      }
    }));

    setBulkImages(imageCards);
    setShowModal(true);
  };

 const uploadSingleImage = async (imageCard, onProgress) => {
  return new Promise(async (resolve, reject) => {
    try {
      const uploadFormData = new FormData();
      uploadFormData.append('image', imageCard.file);
      uploadFormData.append('category', imageCard.formData.category);
      uploadFormData.append('subcategory', imageCard.formData.subcategory);

      const xhr = new XMLHttpRequest();

      // Track upload progress
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = Math.round((e.loaded / e.total) * 100);
          onProgress(percentComplete);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          const data = JSON.parse(xhr.responseText);
          resolve(data);
        } else {
          const error = JSON.parse(xhr.responseText);
          reject(new Error(error.message || 'Upload failed'));
        }
      });

      xhr.addEventListener('error', () => {
        reject(new Error('Network error'));
      });

      xhr.open('POST', '/api/admin/upload');
      xhr.send(uploadFormData);
    } catch (error) {
      reject(error);
    }
  });
};

const handleUploadAll = async () => {
  setUploadingBulk(true);

  for (let i = 0; i < bulkImages.length; i++) {
    const image = bulkImages[i];
    
    if (!image.formData.name || !image.formData.subcategory) {
      alert(`Please fill all required fields for image ${i + 1}`);
      continue;
    }

    // Mark as uploading
    setBulkImages(prev => prev.map((img, idx) => 
      idx === i ? { ...img, uploading: true, progress: 0 } : img
    ));

    try {
      // Upload image with real-time progress
      const uploadResult = await uploadSingleImage(image, (progress) => {
        setBulkImages(prev => prev.map((img, idx) => 
          idx === i ? { ...img, progress: Math.min(progress, 90) } : img
        ));
      });

      if (!uploadResult.success) {
        throw new Error(uploadResult.message);
      }

      // Update with uploaded URL
      setBulkImages(prev => prev.map((img, idx) => 
        idx === i ? { 
          ...img, 
          uploadedUrl: uploadResult.url,
          imageInfo: uploadResult.imageInfo,
          progress: 92
        } : img
      ));

      // Prepare product data
      const productData = {
        ...image.formData,
        price: parseFloat(image.formData.price),
        originalPrice: image.formData.originalPrice ? parseFloat(image.formData.originalPrice) : undefined,
        frameWidth: image.formData.frameWidth ? parseFloat(image.formData.frameWidth) : undefined,
        lensWidth: image.formData.lensWidth ? parseFloat(image.formData.lensWidth) : undefined,
        lensHeight: image.formData.lensHeight ? parseFloat(image.formData.lensHeight) : undefined,
        bridgeWidth: image.formData.bridgeWidth ? parseFloat(image.formData.bridgeWidth) : undefined,
        templeLength: image.formData.templeLength ? parseFloat(image.formData.templeLength) : undefined,
        weight: image.formData.weight ? parseFloat(image.formData.weight) : undefined,
        tags: image.formData.tags ? image.formData.tags.split(',').map(t => t.trim()) : [],
        product_img: uploadResult.url
      };

      setBulkImages(prev => prev.map((img, idx) => 
        idx === i ? { ...img, progress: 95 } : img
      ));

      // Save to database
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });

      const data = await res.json();

      if (data.success) {
        // Complete progress
        setBulkImages(prev => prev.map((img, idx) => 
          idx === i ? { ...img, progress: 100 } : img
        ));

        // Remove after 1.5 seconds
        setTimeout(() => {
          setBulkImages(prev => {
            const updated = prev.filter((_, idx) => idx !== i);
            // If all done, close modal
            if (updated.length === 0) {
              setShowModal(false);
              setUploadingBulk(false);
              fetchProducts();
              fetchUsage();
            }
            return updated;
          });
        }, 1500);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      alert(`Error processing image ${i + 1}: ${error.message}`);
      setBulkImages(prev => prev.map((img, idx) => 
        idx === i ? { ...img, uploading: false, progress: 0 } : img
      ));
    }

    // Small delay between uploads
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  setUploadingBulk(false);
  fetchProducts();
  fetchUsage();
};


  const handleDeleteProduct = async (productId) => {
  if (!confirm('Are you sure you want to delete this product?')) return;

  try {
    const res = await fetch(`/api/products/${productId}`, {
      method: 'DELETE'
    });

    if (res.ok) {
      alert('Product deleted successfully!');
      fetchProducts();
    } else {
      alert('Failed to delete product');
    }
  } catch (error) {
    alert('Error deleting product');
  }
};

const handleEditProduct = (product) => {
  setEditingProduct(product);
  setFormData({
    name: product.name,
    description: product.description,
    price: product.price.toString(),
    originalPrice: product.originalPrice?.toString() || '',
    category: product.category,
    subcategory: product.subcategory,
    gender: product.gender || 'unisex',
    frameShape: product.frameShape || '',
    frameMaterial: product.frameMaterial || '',
    frameColor: product.frameColor || '',
    lensColor: product.lensColor || '',
    lensType: product.lensType || '',
    uvProtection: product.uvProtection || 'UV400',
    polarized: product.polarized || false,
    frameWidth: product.frameWidth?.toString() || '',
    lensWidth: product.lensWidth?.toString() || '',
    brand: product.brand || '',
    model: product.model || '',
    sku: product.sku || '',
    isNew: product.isNew || false,
    featured: product.featured || false,
    tags: product.tags?.join(', ') || ''
  });
  setUploadedImageUrl(product.product_img);
  setShowModal(true);
};

// const handleUpdateProduct = async (e) => {
//   e.preventDefault();

//   const productData = {
//     ...formData,
//     price: parseFloat(formData.price),
//     originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
//     frameWidth: formData.frameWidth ? parseFloat(formData.frameWidth) : undefined,
//     lensWidth: formData.lensWidth ? parseFloat(formData.lensWidth) : undefined,
//     tags: formData.tags ? formData.tags.split(',').map(t => t.trim()) : [],
//     product_img: uploadedImageUrl
//   };

//   try {
//     const res = await fetch(`/api/products/${editingProduct._id}`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(productData)
//     });

//     const data = await res.json();
//     if (data.success) {
//       alert('Product updated successfully!');
//       setShowModal(false);
//       setEditingProduct(null);
//       resetForm();
//       fetchProducts();
//     } else {
//       alert(data.error || 'Failed to update product');
//     }
//   } catch (error) {
//     alert('Error updating product');
//   }
// };


  const updateImageFormData = (imageId, field, value) => {
    setBulkImages(prev => prev.map(img => 
      img.id === imageId 
        ? { ...img, formData: { ...img.formData, [field]: value } } 
        : img
    ));
  };

  const removeImage = (imageId) => {
    setBulkImages(prev => prev.filter(img => img.id !== imageId));
  };

  if (!isLoggedIn) {
    return (
      <>
        <Head>
          <title>Admin Login - TrioEyewear</title>
        </Head>
        <div className={styles.adminPage}>
          <div className={styles.loginContainer}>
            <motion.div 
              className={styles.loginCard}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1><BsEyeglasses /> Admin Login</h1>
              <p>Secure access with HTTP-only cookies</p>
              
              {error && <div className={styles.error}>{error}</div>}
              
              <form onSubmit={handleLogin}>
                <div className={styles.formGroup}>
                  <label>Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@trioeyewear.com"
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                  />
                </div>
                <button type="submit" className={styles.loginBtn}>
                  Login Securely
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Admin Dashboard - TrioEyewear</title>
      </Head>
      <div className={styles.adminPage}>
        <div className={styles.dashboard}>
          <aside className={styles.sidebar}>
            <div className={styles.sidebarLogo}>
              <BsEyeglasses />
              <span>TrioEyewear</span>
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
</nav>

          </aside>

          <main className={styles.mainContent}>
            <div className={styles.header}>
              <h1>Products</h1>
              <div className={styles.headerActions}>
                <label className={styles.bulkUploadBtn}>
                  <BsUpload /> Bulk Upload (Max 10)
                  <input 
                    type="file" 
                    accept="image/*" 
                    multiple 
                    onChange={handleBulkImageSelect}
                    style={{ display: 'none' }}
                    disabled={uploadingBulk}
                  />
                </label>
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
              {usageData && (
                <div className={`${styles.statCard} ${usageData.forecast.isBlocked ? styles.blocked : ''}`}>
                  <div className={styles.usageInfo}>
                    <p>Cloudinary: <strong>{usageData.forecast.maxPercent.toFixed(1)}%</strong></p>
                    <div className={styles.progressBar}>
                      <div 
                        className={styles.progressFill} 
                        style={{ 
                          width: `${usageData.forecast.maxPercent}%`,
                          backgroundColor: usageData.forecast.maxPercent > 75 ? '#ff4d4d' : '#4CAF50'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.tableContainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                     <th>Stock</th>
        <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>
                        {product.product_img && (
                          <Image 
                            src={product.product_img} 
                            alt={product.name} 
                            width={50} 
                            height={50}
                            style={{ borderRadius: '8px' }}
                          />
                        )}
                      </td>
                      <td>{product.name}</td>
                      <td>
                        <span className={styles.badge}>
                          {product.category} / {product.subcategory}
                        </span>
                      </td>
                      <td>${product.price}</td>
                       <td>
            <span className={product.inStock ? styles.inStock : styles.outOfStock}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </td>
          <td>
            <div className={styles.actionBtns}>
              <button 
                className={styles.editBtn}
                onClick={() => handleEditProduct(product)}
              >
                <BsPencil /> Edit
              </button>
              <button 
                className={styles.deleteBtn}
                onClick={() => handleDeleteProduct(product._id)}
              >
                <BsTrash /> Delete
              </button>
            </div>
          </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </main>
        </div>

        <AnimatePresence>
          {showModal && bulkImages.length > 0 && (
            <motion.div 
              className={styles.modal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div 
                className={styles.bulkModalContent}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className={styles.modalHeader}>
                  <h2>Bulk Product Upload ({bulkImages.length} images)</h2>
                  <button className={styles.closeBtn} onClick={() => setShowModal(false)}>
                    <BsX />
                  </button>
                </div>

                <p className={styles.bulkInstruction}>
                  📸 Fill details for each product below. Click &quot;Upload All Products&quot; when ready.
                </p>

                <div className={styles.bulkCardsGrid}>
                  {bulkImages.map((imageCard, idx) => (
                    <BulkProductCard
                      key={imageCard.id}
                      imageCard={imageCard}
                      index={idx}
                      subcategoryOptions={subcategoryOptions}
                      frameMaterialOptions={frameMaterialOptions}
                      lensTypeOptions={lensTypeOptions}
                      updateFormData={updateImageFormData}
                      removeImage={removeImage}
                    />
                  ))}
                </div>

                <div className={styles.bulkActions}>
                  <button 
                    className={styles.uploadAllBtn}
                    onClick={handleUploadAll}
                    disabled={uploadingBulk || bulkImages.length === 0}
                  >
                    {uploadingBulk ? 'Uploading...' : `Upload All Products (${bulkImages.length})`}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

function BulkProductCard({ imageCard, index, subcategoryOptions, frameMaterialOptions,  updateFormData, removeImage }) {
  const formData = imageCard.formData;

  return (
    <div className={styles.bulkCard}>
      <div className={styles.bulkCardHeader}>
        <span>Product #{index + 1}</span>
        {!imageCard.uploading && (
          <button 
            className={styles.removeCardBtn}
            onClick={() => removeImage(imageCard.id)}
          >
            <BsTrash />
          </button>
        )}
      </div>

      <div className={styles.bulkImagePreview}>
        <Image 
          src={imageCard.preview} 
          alt={`Product ${index + 1}`} 
          width={150} 
          height={150}
          style={{ borderRadius: '8px' }}
        />
        {imageCard.uploading && (
          <div className={styles.uploadProgress}>
            <div className={styles.progressBarSmall}>
              <div 
                className={styles.progressFillSmall} 
                style={{ width: `${imageCard.progress}%` }}
              ></div>
            </div>
            <p>{imageCard.progress}%</p>
          </div>
        )}
        {imageCard.progress === 100 && (
          <div className={styles.uploadSuccess}>
            <BsCheckCircle size={30} color="green" />
          </div>
        )}
      </div>

      {!imageCard.uploading && (
        <div className={styles.bulkForm}>
          <input
            type="text"
            placeholder="Product Name *"
            value={formData.name}
            onChange={(e) => updateFormData(imageCard.id, 'name', e.target.value)}
            className={styles.inputSmall}
          />

          <textarea
            placeholder="Description *"
            value={formData.description}
            onChange={(e) => updateFormData(imageCard.id, 'description', e.target.value)}
            rows={2}
            className={styles.inputSmall}
          />

          <div className={styles.row2}>
            <input
              type="number"
              placeholder="Price *"
              value={formData.price}
              onChange={(e) => updateFormData(imageCard.id, 'price', e.target.value)}
              className={styles.inputSmall}
            />
            <input
              type="number"
              placeholder="Original Price"
              value={formData.originalPrice}
              onChange={(e) => updateFormData(imageCard.id, 'originalPrice', e.target.value)}
              className={styles.inputSmall}
            />
          </div>

          <div className={styles.row2}>
            <select
              value={formData.category}
              onChange={(e) => updateFormData(imageCard.id, 'category', e.target.value)}
              className={styles.inputSmall}
            >
              <option value="sunglasses">Sunglasses</option>
            </select>

            <select
              value={formData.subcategory}
              onChange={(e) => updateFormData(imageCard.id, 'subcategory', e.target.value)}
              className={styles.inputSmall}
            >
              <option value="">Subcategory *</option>
              {subcategoryOptions[formData.category]?.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          <select
            value={formData.gender}
            onChange={(e) => updateFormData(imageCard.id, 'gender', e.target.value)}
            className={styles.inputSmall}
          >
            <option value="unisex">Unisex</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
          </select>

          <input
            type="text"
            placeholder="Frame Shape"
            value={formData.frameShape}
            onChange={(e) => updateFormData(imageCard.id, 'frameShape', e.target.value)}
            className={styles.inputSmall}
          />

          <select
            value={formData.frameMaterial}
            onChange={(e) => updateFormData(imageCard.id, 'frameMaterial', e.target.value)}
            className={styles.inputSmall}
          >
            <option value="">Frame Material</option>
            {frameMaterialOptions.map(mat => (
              <option key={mat} value={mat}>{mat}</option>
            ))}
          </select>

          <div className={styles.row2}>
            <input
              type="text"
              placeholder="Frame Color"
              value={formData.frameColor}
              onChange={(e) => updateFormData(imageCard.id, 'frameColor', e.target.value)}
              className={styles.inputSmall}
            />
            <input
              type="text"
              placeholder="Lens Color"
              value={formData.lensColor}
              onChange={(e) => updateFormData(imageCard.id, 'lensColor', e.target.value)}
              className={styles.inputSmall}
            />
          </div>

          <div className={styles.checkboxRow}>
            <label>
              <input
                type="checkbox"
                checked={formData.isNew}
                onChange={(e) => updateFormData(imageCard.id, 'isNew', e.target.checked)}
              />
              New
            </label>
            <label>
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => updateFormData(imageCard.id, 'featured', e.target.checked)}
              />
              Featured
            </label>
            <label>
              <input
                type="checkbox"
                checked={formData.polarized}
                onChange={(e) => updateFormData(imageCard.id, 'polarized', e.target.checked)}
              />
              Polarized
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
