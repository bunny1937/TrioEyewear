import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { BsHeart, BsEyeglasses ,BsCart} from 'react-icons/bs';
import { useCart } from '../context/CartContext';
import styles from '../styles/ProductCard.module.css';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const productImage = product.product_img || product.image;

  return (
    <motion.div
      className={styles.card}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.imageWrapper}>
        {productImage ? (
          <Image 
            src={productImage} 
            alt={product.name} 
            width={300}
            height={300}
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

<motion.button
  className={styles.addToCart}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={(e) => { e.preventDefault(); addToCart(product); }}
  aria-label="Add to cart"
>
  <BsCart /> 
</motion.button>

<Link href={`/products/detail/${product._id || product.id}`}>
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
          <span className={styles.price}>₹{product.price}</span>
          {product.originalPrice && (
            <>
              <span className={styles.originalPrice}>₹{product.originalPrice}</span>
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
