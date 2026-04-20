import { motion } from 'framer-motion';
import Link from 'next/link';
import { BsEyeglasses, BsInstagram, BsFacebook, BsTwitter, BsYoutube, BsArrowRight } from 'react-icons/bs';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.footerDecor} ${styles.decor1}`}></div>
      <div className={`${styles.footerDecor} ${styles.decor2}`}></div>

      <div className={styles.container}>
        <div className={styles.footerTop}>
          <motion.div 
            className={styles.brandCol}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3>
              <span className={styles.logoIcon}><BsEyeglasses /></span>
              Trio Eyewear
            </h3>
            <p>
              Discover the world through our premium eyewear collection. 
              We blend cutting-edge style with unmatched comfort to help 
              you see and be seen differently.
            </p>
            <div className={styles.socialLinks}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <BsInstagram />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <BsFacebook />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <BsTwitter />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <BsYoutube />
              </a>
            </div>
          </motion.div>

          <motion.div 
            className={styles.footerCol}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4>Shop</h4>
            <div className={styles.footerLinks}>
              <Link href="/products" className={styles.footerLink}>All Eyewear</Link>
              <Link href="/products/sunglasses" className={styles.footerLink}>Sunglasses</Link>
              <Link href="/products?featured=true" className={styles.footerLink}>Featured</Link>
              <Link href="/products?new=true" className={styles.footerLink}>New Arrivals</Link>
            </div>
          </motion.div>

          <motion.div 
            className={styles.footerCol}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4>Support</h4>
            <div className={styles.footerLinks}>
              <Link href="/contact" className={styles.footerLink}>Contact Us</Link>
              <Link href="/faq" className={styles.footerLink}>FAQs</Link>
              <Link href="/shipping" className={styles.footerLink}>Shipping Info</Link>
              <Link href="/returns" className={styles.footerLink}>Returns</Link>
              <Link href="/size-guide" className={styles.footerLink}>Size Guide</Link>
            </div>
          </motion.div>

          <motion.div 
            className={`${styles.footerCol} ${styles.newsletter}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4>Stay Updated</h4>
            <p>Subscribe for exclusive offers and new arrivals.</p>
            <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className={styles.newsletterInput}
              />
              <motion.button 
                type="submit" 
                className={styles.newsletterBtn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <BsArrowRight />
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div 
          className={styles.footerBottom}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Trio Eyewear. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy" className={styles.bottomLink}>Privacy Policy</Link>
            <Link href="/terms" className={styles.bottomLink}>Terms of Service</Link>
            <Link href="/admin" className={styles.bottomLink}>Admin</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
