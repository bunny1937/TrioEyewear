import { motion } from 'framer-motion';
import Link from 'next/link';
import { BsArrowRight } from 'react-icons/bs';
import { GiSunglasses } from 'react-icons/gi';
import styles from '../styles/Banners.module.css';

const banners = [
  {
    id: 1,
    tag: 'New Arrivals',
    title: 'Summer Collection 2024',
    subtitle: 'Fresh styles for the sunny days ahead',
    cta: 'Explore Now',
    href: '/products?collection=summer',
    gradient: 'linear-gradient(135deg, #213448, #547792)',
    large: true
  },
  {
    id: 2,
    tag: 'Limited Offer',
    title: 'Buy 1 Get 1 Free',
    subtitle: 'On selected frames',
    cta: 'Shop Deal',
    href: '/products?offer=bogo',
    gradient: 'linear-gradient(135deg, #D4A373, #8D6E63)',
    large: false
  },
  {
    id: 3,
    tag: 'Premium',
    title: 'Designer Brands',
    subtitle: 'Ray-Ban, Oakley & more',
    cta: 'View Brands',
    href: '/products?premium=true',
    gradient: 'linear-gradient(135deg, #5E503F, #C6AC8E)',
    large: false
  }
];

export default function Banners() {
  return (
    <section className={styles.section}>
      <div className={styles.bannersGrid}>
        {banners.map((banner, index) => (
          <motion.div
            key={banner.id}
            className={`${styles.banner} ${banner.large ? styles.bannerLarge : styles.bannerSmall}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={banner.href}>
              <div 
                className={styles.bannerBg}
                style={{ background: banner.gradient }}
              ></div>
              <div className={styles.bannerOverlay}></div>
              <div className={`${styles.decorativeCircle} ${styles.circle1}`}></div>
              <div className={`${styles.decorativeCircle} ${styles.circle2}`}></div>
              <span className={styles.glassesIcon}><GiSunglasses /></span>
              
              <motion.div 
                className={styles.bannerInner}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className={styles.bannerContent}>
                  <span className={styles.bannerTag}>{banner.tag}</span>
                  <h3 className={styles.bannerTitle}>{banner.title}</h3>
                  <p className={styles.bannerSubtitle}>{banner.subtitle}</p>
                  <span className={styles.bannerCta}>
                    {banner.cta} <BsArrowRight />
                  </span>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
