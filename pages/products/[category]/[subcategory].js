import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { BsEyeglasses, BsChevronRight } from 'react-icons/bs';
import { GiSunglasses } from 'react-icons/gi';
import Layout from '../../../components/Layout';
import ProductCard from '../../../components/ProductCard';
import styles from '../../../styles/Products.module.css';

const categoryTitles = {
  power: 'Power Glasses',
  sunglasses: 'Sunglasses'
};

const demoProducts = [
  { id: 1, name: 'Premium Frame A', price: 149, isNew: true },
  { id: 2, name: 'Designer Style B', price: 189, originalPrice: 239 },
  { id: 3, name: 'Classic Model C', price: 129 },
  { id: 4, name: 'Modern Design D', price: 169, isNew: true },
];

export default function SubcategoryPage() {
  const router = useRouter();
  const { category, subcategory } = router.query;
  const [products, setProducts] = useState([]);

  const categoryTitle = categoryTitles[category] || 'Products';
  const subcategoryTitle = subcategory 
    ? subcategory.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
    : '';

  useEffect(() => {
    if (!category || !subcategory) return;

    const fetchProducts = async () => {
      try {
        const res = await fetch(`/api/products?category=${category}&subcategory=${subcategory}`);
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
      setProducts(demoProducts.map(p => ({
        ...p,
        category,
        subcategory: subcategoryTitle
      })));
    };

    fetchProducts();
  }, [category, subcategory]);

  if (!category || !subcategory) return null;

  const CategoryIcon = category === 'power' ? BsEyeglasses : GiSunglasses;

  return (
    <>
      <Head>
        <title>{subcategoryTitle} {categoryTitle} - Trio Eyewear</title>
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
              <Link href={`/products/${category}`}>{categoryTitle}</Link>
              <BsChevronRight />
              <span>{subcategoryTitle}</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {subcategoryTitle}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {categoryTitle} - {subcategoryTitle} Collection
            </motion.p>
          </div>

          <div className={styles.content}>
            <div className={styles.productsSection}>
              <h2><CategoryIcon /> {subcategoryTitle} ({products.length})</h2>
              
              {products.length > 0 ? (
                <div className={styles.productsGrid}>
                  {products.map((product, index) => (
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
                  <div className={styles.noProductsIcon}><CategoryIcon /></div>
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
