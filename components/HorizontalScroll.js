import { useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { BsArrowRight, BsChevronLeft, BsChevronRight, BsEyeglasses } from 'react-icons/bs';
import ProductCard from './ProductCard';
import styles from '../styles/HorizontalScroll.module.css';

export default function HorizontalScroll({ title, subtitle, products, seeAllLink, seeAllText = 'See All' }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className={styles.section}>
      <motion.div
        className={styles.sectionHeader}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.headerLeft}>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <Link href={seeAllLink}>
          <motion.span
            className={styles.seeAllBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {seeAllText} <BsArrowRight />
          </motion.span>
        </Link>
      </motion.div>

      <div className={styles.scrollContainer}>
        <motion.button
          className={`${styles.scrollNav} ${styles.scrollNavLeft}`}
          onClick={() => scroll('left')}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <BsChevronLeft />
        </motion.button>

        <div className={styles.scrollWrapper} ref={scrollRef}>
          {products && products.length > 0 ? (
            products.map((product, index) => (
              <motion.div
                key={product._id || product.id || index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}><BsEyeglasses /></div>
              <p>No products available</p>
            </div>
          )}
        </div>

        <motion.button
          className={`${styles.scrollNav} ${styles.scrollNavRight}`}
          onClick={() => scroll('right')}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <BsChevronRight />
        </motion.button>
      </div>
    </section>
  );
}
