import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { BsEyeglasses, BsSunglasses, BsChevronRight } from 'react-icons/bs';
import { GiSunglasses } from 'react-icons/gi';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import styles from '../../styles/Products.module.css';

const demoProducts = [
  { id: 'p1', name: 'Classic Rectangle', category: 'power', subcategory: 'Rectangle', price: 129, originalPrice: 179, isNew: true, gender: 'unisex' },
  { id: 'p2', name: 'Modern Round', category: 'power', subcategory: 'Round', price: 149, gender: 'women' },
  { id: 'p3', name: 'Elite Square', category: 'power', subcategory: 'Square', price: 169, isNew: true, gender: 'men' },
  { id: 'p4', name: 'Progressive Plus', category: 'power', subcategory: 'Progressive', price: 199, originalPrice: 249, gender: 'unisex' },
  { id: 's1', name: 'Aviator Gold', category: 'sunglasses', subcategory: 'Aviator', price: 189, originalPrice: 239, isNew: true, gender: 'men' },
  { id: 's2', name: 'Wayfarer Black', category: 'sunglasses', subcategory: 'Wayfarer', price: 169, gender: 'unisex' },
  { id: 's3', name: 'Retro Round', category: 'sunglasses', subcategory: 'Round', price: 149, isNew: true, gender: 'women' },
  { id: 's4', name: 'Sport Shield', category: 'sunglasses', subcategory: 'Shield', price: 199, gender: 'men' },
];

export default function Products() {
  const router = useRouter();
  const { gender, type } = router.query;
  const [products, setProducts] = useState(demoProducts);
  const [filteredProducts, setFilteredProducts] = useState(demoProducts);
  const [genderFilter, setGenderFilter] = useState(gender || '');
  const [typeFilter, setTypeFilter] = useState(type || '');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          if (data.products && data.products.length > 0) {
            setProducts(data.products);
          }
        }
      } catch (error) {
        console.log('Using demo products');
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];
    
    if (genderFilter) {
      filtered = filtered.filter(p => p.gender === genderFilter);
    }
    if (typeFilter) {
      filtered = filtered.filter(p => 
        p.subcategory?.toLowerCase() === typeFilter.toLowerCase() ||
        p.frameType?.toLowerCase() === typeFilter.toLowerCase()
      );
    }
    
    setFilteredProducts(filtered);
  }, [products, genderFilter, typeFilter]);

  useEffect(() => {
    if (gender) setGenderFilter(gender);
    if (type) setTypeFilter(type);
  }, [gender, type]);

  return (
    <>
      <Head>
        <title>All Eyewear - OPTICA</title>
      </Head>
      
      <Layout>
        <div className={styles.page}>
          <div className={styles.pageHeader}>
            <div className={`${styles.headerDecor} ${styles.decor1}`}></div>
            <div className={`${styles.headerDecor} ${styles.decor2}`}></div>
            <div className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <BsChevronRight />
              <span>All Eyewear</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              All Eyewear
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Explore our complete collection of premium eyewear
            </motion.p>
          </div>

          <div className={styles.content}>
            <motion.div
              className={styles.categoryBoxes}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link href="/products/power">
                <div className={styles.categoryBox}>
                  <div className={styles.categoryBoxBg}></div>
                  <div className={styles.categoryIcon}><BsEyeglasses /></div>
                  <h3>Power Glasses</h3>
                  <p>Prescription eyewear for perfect vision</p>
                </div>
              </Link>
              <Link href="/products/sunglasses">
                <div className={styles.categoryBox}>
                  <div className={styles.categoryBoxBg}></div>
                  <div className={styles.categoryIcon}><GiSunglasses /></div>
                  <h3>Sunglasses</h3>
                  <p>UV protection with stunning style</p>
                </div>
              </Link>
            </motion.div>

            <div className={styles.filters}>
              <div className={styles.filterGroup}>
                <label>Gender</label>
                <select 
                  value={genderFilter} 
                  onChange={(e) => setGenderFilter(e.target.value)}
                >
                  <option value="">All Genders</option>
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                  <option value="unisex">Unisex</option>
                </select>
              </div>
              <div className={styles.filterGroup}>
                <label>Frame Type</label>
                <select 
                  value={typeFilter} 
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <option value="">All Types</option>
                  <option value="aviator">Aviator</option>
                  <option value="wayfarer">Wayfarer</option>
                  <option value="round">Round</option>
                  <option value="rectangle">Rectangle</option>
                  <option value="square">Square</option>
                  <option value="oval">Oval</option>
                </select>
              </div>
            </div>

            <div className={styles.productsSection}>
              <h2><BsEyeglasses /> All Products ({filteredProducts.length})</h2>
              {filteredProducts.length > 0 ? (
                <div className={styles.productsGrid}>
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product._id || product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className={styles.noProducts}>
                  <div className={styles.noProductsIcon}><BsEyeglasses /></div>
                  <h3>No products found</h3>
                  <p>Try adjusting your filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
