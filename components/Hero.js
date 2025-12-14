import { motion } from 'framer-motion';
import Link from 'next/link';
import { BsStars, BsArrowRight } from 'react-icons/bs';
import styles from '../styles/Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackground}>
        <motion.div
          className={`${styles.gradientOrb} ${styles.orb1}`}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className={`${styles.gradientOrb} ${styles.orb2}`}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        <motion.div
          className={`${styles.gradientOrb} ${styles.orb3}`}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className={styles.decorativeText + ' ' + styles.decorativeText1}>VISION</div>
      <div className={styles.decorativeText + ' ' + styles.decorativeText2}>STYLE</div>

      <div className={styles.heroContent}>
        <motion.div
          className={styles.heroText}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className={styles.tagline}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className={styles.taglineIcon}><BsStars /></span>
            Premium Eyewear Collection 2024
          </motion.div>

          <h1 className={styles.heroTitle}>
            <motion.span
              className={styles.heroTitleLine}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              SEE THE
            </motion.span>
            <motion.span
              className={styles.heroTitleLine}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              WORLD
            </motion.span>
            <motion.span
              className={`${styles.heroTitleLine} ${styles.highlight}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              DIFFERENTLY
              <span className={styles.highlightUnderline}></span>
            </motion.span>
          </h1>

          <motion.p
            className={styles.heroDescription}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            Discover our curated collection of designer frames that blend 
            cutting-edge style with unmatched comfort. Your perfect pair awaits.
          </motion.p>

          <motion.div
            className={styles.heroCta}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
          >
            <Link href="/products" className="btn-primary">
              Explore Collection <BsArrowRight style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
            </Link>
            <Link href="/products/sunglasses" className="btn-secondary">
              Shop Sunglasses
            </Link>
          </motion.div>

          <motion.div
            className={styles.heroStats}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <div className={styles.statItem}>
              <div className={styles.statNumber}>500+</div>
              <div className={styles.statLabel}>Unique Frames</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Top Brands</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>10K+</div>
              <div className={styles.statLabel}>Happy Customers</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.heroVisual}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className={styles.glassesShowcase}>
            <div className={styles.floatingElements}>
              <motion.div
                className={`${styles.floatingShape} ${styles.shape1}`}
                animate={{ y: [-10, 10, -10], rotate: [0, 180, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={`${styles.floatingShape} ${styles.shape2}`}
                animate={{ y: [10, -10, 10], x: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={`${styles.floatingShape} ${styles.shape3}`}
                animate={{ y: [-15, 15, -15], rotate: [0, -180, -360] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className={`${styles.floatingShape} ${styles.shape4}`}
                animate={{ y: [5, -20, 5], scale: [1, 1.1, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <motion.div
              className={styles.mainGlasses}
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg className={styles.glassesImage} viewBox="0 0 400 160" fill="none">
                <defs>
                  <linearGradient id="frameGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: 'var(--primary)' }} />
                    <stop offset="100%" style={{ stopColor: 'var(--secondary)' }} />
                  </linearGradient>
                  <linearGradient id="lensGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: 'var(--accent)', stopOpacity: 0.3 }} />
                    <stop offset="100%" style={{ stopColor: 'var(--secondary)', stopOpacity: 0.5 }} />
                  </linearGradient>
                </defs>
                <ellipse cx="100" cy="80" rx="85" ry="65" fill="url(#lensGradient)" stroke="url(#frameGradient)" strokeWidth="8"/>
                <ellipse cx="300" cy="80" rx="85" ry="65" fill="url(#lensGradient)" stroke="url(#frameGradient)" strokeWidth="8"/>
                <path d="M185 80 Q200 60 215 80" stroke="url(#frameGradient)" strokeWidth="8" fill="none" strokeLinecap="round"/>
                <path d="M15 60 Q-20 50 -10 40" stroke="url(#frameGradient)" strokeWidth="6" fill="none" strokeLinecap="round"/>
                <path d="M385 60 Q420 50 410 40" stroke="url(#frameGradient)" strokeWidth="6" fill="none" strokeLinecap="round"/>
                <circle cx="60" cy="50" r="8" fill="var(--accent)" opacity="0.6"/>
                <circle cx="340" cy="50" r="8" fill="var(--accent)" opacity="0.6"/>
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot}></div>
        </div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}
