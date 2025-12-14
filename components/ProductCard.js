import { motion } from 'framer-motion';
import Link from 'next/link';
import { BsHeart, BsEyeglasses } from 'react-icons/bs';
import styles from '../styles/ProductCard.module.css';

export default function ProductCard({ product }) {
  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      className={styles.card}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.imageWrapper}>
        {product.image ? (
          <img 
            src={product.image} 
            alt={product.name} 
            className={styles.productImage}
          />
        ) : (
          <div className={styles.placeholderImage}>
            <BsEyeglasses />
          </div>
        )}
        
        <div className={styles.badges}>
          {product.isNew && <span className={`${styles.badge} ${styles.badgeNew}`}>New</span>}
          {discount > 0 && <span className={`${styles.badge} ${styles.badgeSale}`}>{discount}% Off</span>}
        </div>

        <motion.button
          className={styles.wishlistBtn}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <BsHeart />
        </motion.button>

        <Link href={`/products/${product._id || product.id}`}>
          <motion.button
            className={styles.quickView}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Quick View
          </motion.button>
        </Link>
      </div>

      <div className={styles.cardContent}>
        <p className={styles.category}>{product.subcategory || product.category}</p>
        <h3 className={styles.productName}>{product.name}</h3>
        <div className={styles.priceWrapper}>
          <span className={styles.price}>${product.price}</span>
          {product.originalPrice && (
            <>
              <span className={styles.originalPrice}>${product.originalPrice}</span>
              <span className={styles.discount}>Save {discount}%</span>
            </>
          )}
        </div>
        {product.colors && product.colors.length > 0 && (
          <div className={styles.colors}>
            {product.colors.map((color, index) => (
              <span 
                key={index} 
                className={styles.colorDot}
                style={{ backgroundColor: color }}
              ></span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
