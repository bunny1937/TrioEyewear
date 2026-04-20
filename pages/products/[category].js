import { useState, useEffect, useCallback, useMemo,useRef } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { GiSunglasses } from 'react-icons/gi';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import styles from '../../styles/Products.module.css';

const categoryConfig = {
  sunglasses: {
    title: 'Sunglasses',
    description: 'Shield your eyes in style',
    icon: <GiSunglasses />,
    subcategories: [
      { slug: 'aviator', name: 'Aviator' },
      { slug: 'wayfarer', name: 'Wayfarer' },
      { slug: 'round', name: 'Round' },
      { slug: 'rectangle', name: 'Rectangle' },
      { slug: 'square', name: 'Square' },
      { slug: 'oval', name: 'Oval' },
      { slug: 'cat-eye', name: 'Cat-Eye' },
      { slug: 'clubmaster', name: 'Clubmaster' },
      { slug: 'oversized', name: 'Oversized' }
    ]
  }
};

export default function CategoryPage() {
  const router = useRouter();
  const { category, subcategory, gender } = router.query;
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubcategories, setSelectedSubcategories] = useState([]);

  const config = categoryConfig.sunglasses;

const products = useMemo(() => {
  if (selectedSubcategories.length === 0) {
    return allProducts;
  }

  return allProducts.filter(product =>
    selectedSubcategories.includes(product.subcategory)
  );
}, [selectedSubcategories, allProducts]);


const fetchProducts = useCallback(async () => {
  setLoading(true);
  try {
    const params = new URLSearchParams();
    params.append('category', 'sunglasses');
    params.append('limit', '100');

    if (gender) {
      params.append('gender', gender);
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
}, [gender]);


  useEffect(() => {
  if (category) {
    fetchProducts();
  }
}, [category, fetchProducts]);

  useEffect(() => {
    if (subcategory) {
      const subcats = subcategory.split(',');
      setSelectedSubcategories(subcats);
    }
  }, [subcategory]);

  useEffect(() => {
  // nothing needed here anymore
}, [selectedSubcategories, allProducts]);

const isFirstRender = useRef(true);

useEffect(() => {
  if (isFirstRender.current) {
    isFirstRender.current = false;
    return;
  }

  const params = new URLSearchParams();

  if (gender) {
    params.set('gender', gender);
  }

  if (selectedSubcategories.length > 0) {
    params.set('subcategory', selectedSubcategories.join(','));
  }

  const newURL = `/products/sunglasses${params.toString() ? '?' + params.toString() : ''}`;
  router.push(newURL, undefined, { shallow: true });
}, [selectedSubcategories, gender]);

  const toggleSubcategory = (subcategory) => {
    setSelectedSubcategories(prev => {
      if (prev.includes(subcategory)) {
        return prev.filter(s => s !== subcategory);
      } else {
        return [...prev, subcategory];
      }
    });
  };

  // Get gender display text
  const getGenderText = () => {
    if (gender === 'men') return "Men's ";
    if (gender === 'women') return "Women's ";
    if (gender === 'unisex') return "Unisex ";
    return '';
  };

  return (
    <Layout>
      <Head>
        <title>{getGenderText()}{config.title} - TrioEyewear</title>
      </Head>

      <div className={styles.categoryPage}>
        <div className={styles.pageHeader}>
          <div className={`${styles.headerDecor} ${styles.decor1}`}></div>
          <div className={`${styles.headerDecor} ${styles.decor2}`}></div>
          
          <div className={styles.breadcrumb}>
            <a onClick={() => router.push('/')} style={{ cursor: 'pointer' }}>Home</a> / 
            <a onClick={() => router.push('/products')} style={{ cursor: 'pointer' }}>All Eyewear</a> / 
            <span>{getGenderText()}{config.title}</span>
          </div>
          <h1>{getGenderText()}{config.title}</h1>
          <p>{config.description}</p>
        </div>

        <div className={styles.content}>
          <div className={styles.subcategoryFilters}>
            {config.subcategories.map((sub) => (
              <motion.button
                key={sub.slug}
                className={`${styles.filterChip} ${selectedSubcategories.includes(sub.slug) ? styles.active : ''}`}
                onClick={() => toggleSubcategory(sub.slug)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {sub.name}
                {selectedSubcategories.includes(sub.slug) && (
                  <span className={styles.activeIndicator}>✓</span>
                )}
              </motion.button>
            ))}
            {selectedSubcategories.length > 0 && (
              <button 
                className={styles.clearFilters}
                onClick={() => setSelectedSubcategories([])}
              >
                Clear All
              </button>
            )}
          </div>

          <div className={styles.productsSection}>
            <h2>
              {config.icon} {getGenderText()}
              {selectedSubcategories.length > 0 
                ? `${selectedSubcategories.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(', ')} (${products.length})`
                : `All Sunglasses (${products.length})`
              }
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
                <GiSunglasses size={60} />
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
