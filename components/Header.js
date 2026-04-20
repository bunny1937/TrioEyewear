import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineShoppingBag, HiOutlineSearch, HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { BsSunFill, BsMoonFill, BsEyeglasses } from 'react-icons/bs';
import { useTheme } from '../context/ThemeContext';
import styles from '../styles/Header.module.css';
import { useCart } from '../context/CartContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();
const { totalCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'All Eyewear', href: '/products' },
    { label: 'Sunglasses', href: '/products/sunglasses' },
  ];

  return (
    <motion.header
      className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className={styles.headerInner}>
        <Link href="/">
          <motion.div 
            className={styles.logo}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className={styles.logoIcon}><BsEyeglasses /></span>
            <span className={styles.logoText}>Trio Eyewear</span>
          </motion.div>
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          {menuOpen && (
            <button 
              className={`${styles.iconBtn} ${styles.closeBtn}`}
              onClick={() => setMenuOpen(false)}
            >
              <HiOutlineX />
            </button>
          )}
          {navItems.map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={item.href} className={styles.navLink} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className={styles.actions}>
          <motion.button
            className={`${styles.iconBtn} ${styles.themeToggle}`}
            onClick={toggleTheme}
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {mounted && (
              <AnimatePresence mode="wait">
                {theme === 'light' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -180, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 180, opacity: 0 }}
                  >
                    <BsSunFill />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 180, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -180, opacity: 0 }}
                  >
                    <BsMoonFill />
                  </motion.span>
                )}
              </AnimatePresence>
            )}
          </motion.button>

          <motion.button
            className={styles.iconBtn}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <HiOutlineSearch />
          </motion.button>

         <div className={styles.cartBtn}>
  <motion.button
    className={styles.iconBtn}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    onClick={() => setIsCartOpen(true)}
    aria-label="Open cart"
  >
    <HiOutlineShoppingBag />
  </motion.button>
  {totalCount > 0 && <span className={styles.cartCount}>{totalCount}</span>}
</div>

          <motion.button
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            onClick={() => setMenuOpen(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <HiOutlineMenu />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
