import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { BsEyeglasses, BsChevronRight } from 'react-icons/bs';
import { GiSunglasses } from 'react-icons/gi';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import styles from '../../styles/Products.module.css';

const categoryConfig = {
  power: {
    title: 'Power Glasses',
    description: 'Precision lenses for crystal clear vision',
    icon: <BsEyeglasses />,
    subcategories: [
      { slug: 'progressive', name: 'Progressive', count: '45+' },
      { slug: 'single-vision', name: 'Single Vision', count: '80+' },
      { slug: 'bifocal', name: 'Bifocal', count: '35+' },
      { slug: 'reading', name: 'Reading', count: '50+' },
    ]
  },
  sunglasses: {
    title: 'Sunglasses',
    description: 'Shield your eyes in style',
    icon: <GiSunglasses />,
    subcategories: [
      { slug: 'aviator', name: 'Aviator', count: '60+' },
      { slug: 'wayfarer', name: 'Wayfarer', count: '55+' },
      { slug: 'round', name: 'Round', count: '40+' },
      { slug: 'rectangle', name: 'Rectangle', count: '70+' },
      { slug: 'square', name: 'Square', count: '45+' },
      { slug: 'oval', name: 'Oval', count: '35+' },
    ]
  }
};

const demoProductsByCategory = {
  power: [
    { id: 'p1', name: 'Classic Rectangle', category: 'power', subcategory: 'single-vision', price: 129, originalPrice: 179, isNew: true },
    { id: 'p2', name: 'Modern Round', category: 'power', subcategory: 'progressive', price: 149 },
    { id: 'p3', name: 'Elite Square', category: 'power', subcategory: 'single-vision', price: 169, isNew: true },
    { id: 'p4', name: 'Progressive Plus', category: 'power', subcategory: 'progressive', price: 199, originalPrice: 249 },
    { id: 'p5', name: 'Bifocal Pro', category: 'power', subcategory: 'bifocal', price: 179 },
    { id: 'p6', name: 'Reader Comfort', category: 'power', subcategory: 'reading', price: 99, isNew: true },
  ],
  sunglasses: [
    { id: 's1', name: 'Aviator Gold', category: 'sunglasses', subcategory: 'aviator', price: 189, originalPrice: 239, isNew: true },
    { id: 's2', name: 'Wayfarer Black', category: 'sunglasses', subcategory: 'wayfarer', price: 169 },
    { id: 's3', name: 'Retro Round', category: 'sunglasses', subcategory: 'round', price: 149, isNew: true },
    { id: 's4', name: 'Sport Rectangle', category: 'sunglasses', subcategory: 'rectangle', price: 199 },
    { id: 's5', name: 'Bold Square', category: 'sunglasses', subcategory: 'square', price: 179, originalPrice: 219 },
    { id: 's6', name: 'Classic Oval', category: 'sunglasses', subcategory: 'oval', price: 159, isNew: true },
  ]
};

export default function CategoryPage() {
  const router = useRouter();
  const { category } = router.query;
  const [products, setProducts] = useState([]);
  const [activeSubcategory, setActiveSubcategory] = useState(null);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const config = categoryConfig[category] || { title: 'Products', description: '', subcategories: [] };

  useEffect(() => {
    if (!category) return;
    
    const fetchProducts = async () => {
      try {
        const res = await fetch(`/api/products?category=${category}`);
        if (res.ok) {
          const data = await res.json();
          if (data.products && data.products.length > 0) {
            setProducts(data.products);
            return;
          }
        }
      } catch (error) {
        console.log('Using demo products');
      }
      setProducts(demoProductsByCategory[category] || []);
    };
    
    fetchProducts();
  }, [category]);

  useEffect(() => {
    if (activeSubcategory) {
      setFilteredProducts(products.filter(p => 
        p.subcategory?.toLowerCase() === activeSubcategory.toLowerCase()
      ));
    } else {
      setFilteredProducts(products);
    }
  }, [products, activeSubcategory]);

  const handleSubcategoryClick = (subcategorySlug) => {
    if (activeSubcategory === subcategorySlug) {
      setActiveSubcategory(null);
      router.push(`/products/${category}`, undefined, { shallow: true });
    } else {
      setActiveSubcategory(subcategorySlug);
      router.push(`/products/${category}/${subcategorySlug}`, undefined, { shallow: true });
    }
  };

  if (!category) return null;

  return (
    <>
      <Head>
        <title>{config.title} - Trio Eyewear</title>
      </Head>
      
      <Layout>
        <div className={styles.page}>
          <div className={styles.pageHeader}>
            <div className={`${styles.headerDecor} ${styles.decor1}`}></div>
            <div className={`${styles.headerDecor} ${styles.decor2}`}></div>
            <div className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <BsChevronRight />
              <Link href="/products">All Eyewear</Link>
              <BsChevronRight />
              <span>{config.title}</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {config.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {config.description}
            </motion.p>
          </div>

          <div className={styles.content}>
            <motion.div
              className={styles.subcategoryCards}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {config.subcategories.map((sub, index) => (
                <motion.div
                  key={sub.slug}
                  className={`${styles.subcategoryCard} ${activeSubcategory === sub.slug ? styles.active : ''}`}
                  onClick={() => handleSubcategoryClick(sub.slug)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                >
                  <h4>{sub.name}</h4>
                  <span>{sub.count} Options</span>
                </motion.div>
              ))}
            </motion.div>

            <div className={styles.productsSection}>
              <h2>
                {config.icon} {activeSubcategory 
                  ? config.subcategories.find(s => s.slug === activeSubcategory)?.name 
                  : 'All'} ({filteredProducts.length})
              </h2>
              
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
                  <div className={styles.noProductsIcon}>{config.icon}</div>
                  <h3>No products found</h3>
                  <p>Check back soon for new arrivals</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
