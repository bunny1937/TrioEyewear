import { useState, useEffect,useCallback,useMemo } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { GiSunglasses } from 'react-icons/gi';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import styles from '../../styles/Products.module.css';

const subcategories = [
  { slug: 'aviator', name: 'Aviator' },
  { slug: 'wayfarer', name: 'Wayfarer' },
  { slug: 'round', name: 'Round' },
  { slug: 'rectangle', name: 'Rectangle' },
  { slug: 'square', name: 'Square' },
  { slug: 'oval', name: 'Oval' },
  { slug: 'cat-eye', name: 'Cat-Eye' },
  { slug: 'clubmaster', name: 'Clubmaster' },
  { slug: 'oversized', name: 'Oversized' }
];

export default function Products() {
  const router = useRouter();
    const { gender, subcategory } = router.query;
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');

 useEffect(() => {

  if (gender) setSelectedGender(gender);
  if (subcategory) setSelectedSubcategory(subcategory);
}, [gender, subcategory]);

const products = useMemo(() => {
  if (selectedSubcategory === 'all') return allProducts;

  return allProducts.filter(
    product => product.subcategory === selectedSubcategory
  );
}, [selectedSubcategory, allProducts]);

const fetchProducts = useCallback(async () => {
  setLoading(true);
  try {
    const params = new URLSearchParams();
    params.append('category', 'sunglasses');
    params.append('limit', '100');
    
   if (selectedGender && selectedGender !== 'all') {
  params.append('gender', selectedGender);
}

    const res = await fetch(`/api/products?${params.toString()}`);
    const data = await res.json();

    setAllProducts(data.products || []);
  } catch (error) {
    console.error('Error fetching products:', error);
    setAllProducts([]);
  } finally {
    setLoading(false);
  }
}, [selectedGender]);

  useEffect(() => {
  fetchProducts();
}, [fetchProducts]);

useEffect(() => {
  updateURL();
}, [selectedSubcategory, selectedGender,updateURL]);

const updateURL = useCallback(() => {
  const params = new URLSearchParams();
  
  if (selectedGender && selectedGender !== 'all') {
    params.set('gender', selectedGender);
  }
  
  if (selectedSubcategory && selectedSubcategory !== 'all') {
    params.set('subcategory', selectedSubcategory);
  }
  
  const newURL = `/products${params.toString() ? '?' + params.toString() : ''}`;
  window.history.replaceState({}, '', newURL);
}, [selectedGender, selectedSubcategory]);

  const handleGenderChange = (e) => {
    const value = e.target.value;
    setSelectedGender(value);
    
    const newQuery = {};
    if (value !== 'all') newQuery.gender = value;
    if (selectedSubcategory !== 'all') newQuery.subcategory = selectedSubcategory;
    
    router.push({ pathname: '/products', query: newQuery }, undefined, { shallow: true });
  };

  const handleSubcategoryChange = (e) => {
    const value = e.target.value;
    setSelectedSubcategory(value);
  };

  const getGenderText = () => {
    if (selectedGender === 'men') return "Men's ";
    if (selectedGender === 'women') return "Women's ";
    if (selectedGender === 'unisex') return "Unisex ";
    return '';
  };

  const getSubcategoryText = () => {
    if (selectedSubcategory === 'all') return 'All Sunglasses';
    const subcat = subcategories.find(s => s.slug === selectedSubcategory);
    return subcat ? subcat.name : 'Sunglasses';
  };

  return (
    <Layout>
      <Head>
        <title>All Eyewear - Trio Eyewear</title>
      </Head>

      <div className={styles.page}>
        <div className={styles.pageHeader}>
          <div className={`${styles.headerDecor} ${styles.decor1}`}></div>
          <div className={`${styles.headerDecor} ${styles.decor2}`}></div>
          
          <div className={styles.breadcrumb}>
            <a onClick={() => router.push('/')} style={{ cursor: 'pointer' }}>Home</a> / 
            <span>All Eyewear</span>
          </div>
          
          <h1>{getGenderText()}All Eyewear</h1>
          <p>Explore our complete collection of premium sunglasses</p>
        </div>

        <div className={styles.content}>
          <div className={styles.filters}>
            <div className={styles.filterGroup}>
              <label>Gender</label>
              <select 
                value={selectedGender} 
                onChange={handleGenderChange}
              >
                <option value="all">All Genders</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="unisex">Unisex</option>
              </select>
            </div>

            <div className={styles.filterGroup}>
              <label>Frame Style</label>
              <select 
                value={selectedSubcategory} 
                onChange={handleSubcategoryChange}
              >
                <option value="all">All Styles</option>
                {subcategories.map((sub) => (
                  <option key={sub.slug} value={sub.slug}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.productsSection}>
            <h2>
              <GiSunglasses /> {getGenderText()}{getSubcategoryText()} ({products.length})
            </h2>

            {loading ? (
              <div className={styles.loading}>Loading products...</div>
            ) : products.length > 0 ? (
              <div className={styles.productsGrid}>
                {products.map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className={styles.noProducts}>
                <div className={styles.noProductsIcon}><GiSunglasses /></div>
                <h3>No products found</h3>
                <p>Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

