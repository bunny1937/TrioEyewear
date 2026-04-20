import { useState, useEffect ,useCallback} from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BsHeart, BsShare, BsCheck, BsShieldCheck,BsCart } from 'react-icons/bs';
import Layout from '../../../components/Layout';
import { useCart } from '../../../context/CartContext';
import styles from '../../../styles/ProductDetail.module.css';

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
    const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = useCallback(async () => {
  try {
    const res = await fetch(`/api/products/${id}`);
    const data = await res.json();
    if (data.success) {
      setProduct(data.product);
    }
  } catch (error) {
    console.error('Error fetching product:', error);
  } finally {
    setLoading(false);
  }
}, [id]); 

useEffect(() => {
  if (id) {
    fetchProduct();
  }
}, [id, fetchProduct]);

  if (loading) {
    return (
      <Layout>
        <div className={styles.loading}>Loading...</div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className={styles.notFound}>Product not found</div>
      </Layout>
    );
  }

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <Layout>
      <Head>
        <title>{product.name} - TrioEyewear</title>
      </Head>

      <div className={styles.container}>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> / 
          <Link href="/products">All Eyewear</Link> / 
          <Link href={`/products/${product.category}`}>{product.category}</Link> / 
          <span>{product.name}</span>
        </div>

        <div className={styles.productGrid}>
          <motion.div 
            className={styles.imageSection}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className={styles.mainImage}>
              <Image 
                src={product.product_img} 
                alt={product.name}
                width={600}
                height={600}
                priority
              />
              {product.isNew && <span className={styles.badgeNew}>NEW</span>}
              {discount > 0 && <span className={styles.badgeSale}>{discount}% OFF</span>}
            </div>
          </motion.div>

          <motion.div 
            className={styles.detailsSection}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className={styles.category}>{product.subcategory}</div>
            <h1 className={styles.productName}>{product.name}</h1>
            <p className={styles.description}>{product.description}</p>

            <div className={styles.priceSection}>
              <div className={styles.currentPrice}>₹{product.price}</div>
              {product.originalPrice && (
                <>
                  <div className={styles.originalPrice}>₹{product.originalPrice}</div>
                  <div className={styles.savings}>You save ₹{(product.originalPrice - product.price).toFixed(2)}</div>
                </>
              )}
            </div>

            <div className={styles.features}>
              {product.uvProtection && (
                <div className={styles.feature}>
                  <BsShieldCheck /> {product.uvProtection} Protection
                </div>
              )}
              {product.polarized && (
                <div className={styles.feature}>
                  <BsCheck /> Polarized Lenses
                </div>
              )}
              {product.inStock && (
                <div className={styles.feature}>
                  <BsCheck /> In Stock
                </div>
              )}
            </div>

            <div className={styles.actions}>
  <button
    className={styles.addToCartBtn}
    onClick={() => product && addToCart(product)}
  >
    <BsCart /> Add to Cart
  </button>              <button className={styles.wishlist}><BsHeart /></button>
              <button className={styles.share}><BsShare /></button>
            </div>

            <div className={styles.specs}>
              <h3>Product Specifications</h3>
              <table>
                <tbody>
                  {product.brand && (
                    <tr>
                      <td>Brand</td>
                      <td>{product.brand}</td>
                    </tr>
                  )}
                  {product.model && (
                    <tr>
                      <td>Model</td>
                      <td>{product.model}</td>
                    </tr>
                  )}
                  {product.frameMaterial && (
                    <tr>
                      <td>Frame Material</td>
                      <td>{product.frameMaterial}</td>
                    </tr>
                  )}
                  {product.frameColor && (
                    <tr>
                      <td>Frame Color</td>
                      <td>{product.frameColor}</td>
                    </tr>
                  )}
                  {product.lensColor && (
                    <tr>
                      <td>Lens Color</td>
                      <td>{product.lensColor}</td>
                    </tr>
                  )}
                  {product.lensType && (
                    <tr>
                      <td>Lens Type</td>
                      <td>{product.lensType}</td>
                    </tr>
                  )}
                  {product.frameWidth && (
                    <tr>
                      <td>Frame Width</td>
                      <td>{product.frameWidth} mm</td>
                    </tr>
                  )}
                  {product.lensWidth && (
                    <tr>
                      <td>Lens Width</td>
                      <td>{product.lensWidth} mm</td>
                    </tr>
                  )}
                  {product.bridgeWidth && (
                    <tr>
                      <td>Bridge Width</td>
                      <td>{product.bridgeWidth} mm</td>
                    </tr>
                  )}
                  {product.templeLength && (
                    <tr>
                      <td>Temple Length</td>
                      <td>{product.templeLength} mm</td>
                    </tr>
                  )}
                  {product.weight && (
                    <tr>
                      <td>Weight</td>
                      <td>{product.weight} g</td>
                    </tr>
                  )}
                  <tr>
                    <td>Gender</td>
                    <td>{product.gender}</td>
                  </tr>
                  {product.sku && (
                    <tr>
                      <td>SKU</td>
                      <td>{product.sku}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
