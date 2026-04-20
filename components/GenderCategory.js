import { motion } from 'framer-motion';
import Link from 'next/link';
import { BsArrowRight, BsGenderMale, BsGenderFemale, BsPeople } from 'react-icons/bs';
import styles from '../styles/GenderCategory.module.css';

const categories = [
  {
    id: 'men',
    title: "Men's",
    count: '200+ Styles',
    icon: <BsGenderMale />,
    gradient: 'linear-gradient(135deg, #213448, #547792)',
    href: '/products/sunglasses?gender=men'
  },
  {
    id: 'women',
    title: "Women's",
    count: '250+ Styles',
    icon: <BsGenderFemale />,
    gradient: 'linear-gradient(135deg, #8D6E63, #D4A373)',
    href: '/products/sunglasses?gender=women'
  },
  {
    id: 'unisex',
    title: 'Unisex',
    count: '150+ Styles',
    icon: <BsPeople />,
    gradient: 'linear-gradient(135deg, #5E503F, #C6AC8E)',
    href: '/products/sunglasses?gender=unisex'
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

export default function GenderCategory() {
  return (
    <section className={styles.section}>
      <div className={`${styles.decorativeElement} ${styles.deco1}`}></div>
      <div className={`${styles.decorativeElement} ${styles.deco2}`}></div>

      <motion.div
        className={styles.sectionHeader}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className={styles.sectionLabel}>Shop By</span>
        <h2 className={styles.sectionTitle}>Find Your Style</h2>
        <p className={styles.sectionSubtitle}>
          Explore our curated collections designed for everyone. 
          Premium eyewear that matches your personality.
        </p>
      </motion.div>

      <motion.div
        className={styles.categoryGrid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {categories.map((category) => (
          <motion.div key={category.id} variants={cardVariants}>
            <Link href={category.href}>
              <motion.div
                className={styles.categoryCard}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div 
                  className={styles.cardBackground}
                  style={{ background: category.gradient }}
                ></div>
                <div className={styles.cardOverlay}></div>
                <div className={styles.cardImage}>{category.icon}</div>
                <div className={styles.cardContent}>
                  <span className={styles.cardIcon}>{category.icon}</span>
                  <h3 className={styles.cardTitle}>{category.title}</h3>
                  <p className={styles.cardCount}>{category.count}</p>
                </div>
                <motion.div 
                  className={styles.cardArrow}
                  whileHover={{ scale: 1.1 }}
                >
                  <BsArrowRight />
                </motion.div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
