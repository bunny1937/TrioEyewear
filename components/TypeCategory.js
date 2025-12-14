import { motion } from 'framer-motion';
import Link from 'next/link';
import { BsArrowRight } from 'react-icons/bs';
import { GiSunglasses, GiSpectacleLenses } from 'react-icons/gi';
import { TbGlasses, TbGlassOff } from 'react-icons/tb';
import { RiGlassesLine } from 'react-icons/ri';
import styles from '../styles/TypeCategory.module.css';

const types = [
  {
    id: 'aviator',
    title: 'Aviator',
    count: '80+ Options',
    icon: <GiSunglasses />,
    href: '/products?type=aviator'
  },
  {
    id: 'wayfarer',
    title: 'Wayfarer',
    count: '65+ Options',
    icon: <TbGlasses />,
    href: '/products?type=wayfarer'
  },
  {
    id: 'round',
    title: 'Round',
    count: '55+ Options',
    icon: <RiGlassesLine />,
    href: '/products?type=round'
  },
  {
    id: 'rectangle',
    title: 'Rectangle',
    count: '90+ Options',
    icon: <GiSpectacleLenses />,
    href: '/products?type=rectangle'
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
};

export default function TypeCategory() {
  return (
    <section className={styles.section}>
      <div className={styles.floatingShapes}>
        <div className={`${styles.shape} ${styles.shape1}`}></div>
        <div className={`${styles.shape} ${styles.shape2}`}></div>
      </div>

      <div className={styles.container}>
        <motion.div
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.headerText}>
            <h2>Shop By Frame Type</h2>
            <p>Find the perfect frame shape for your face</p>
          </div>
          <Link href="/products" className={styles.viewAllBtn}>
            View All Types <BsArrowRight />
          </Link>
        </motion.div>

        <motion.div
          className={styles.categoryGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {types.map((type) => (
            <motion.div key={type.id} variants={cardVariants}>
              <Link href={type.href}>
                <motion.div
                  className={styles.typeCard}
                  whileHover={{ y: -10 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={styles.cardIconWrapper}>
                    <div className={styles.cardIconBg}></div>
                    <span className={styles.cardIcon}>{type.icon}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{type.title}</h3>
                  <p className={styles.cardCount}>{type.count}</p>
                  <div className={styles.cardHoverLine}></div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
