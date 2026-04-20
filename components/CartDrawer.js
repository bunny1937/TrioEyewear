import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { BsX, BsPlus, BsDash, BsTrash, BsWhatsapp } from 'react-icons/bs';
import styles from '../styles/CartDrawer.module.css';

export default function CartDrawer() {
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeItem, totalCount, totalPrice } = useCart();

  const buildWhatsAppMessage = () => {
    const lines = cartItems.map(item =>
      `• ${item.name}${item.subcategory ? ` (${item.subcategory})` : ''}${item.frameColor ? `, Frame: ${item.frameColor}` : ''}${item.lensColor ? `, Lens: ${item.lensColor}` : ''} — Qty: ${item.quantity} × ₹${item.price} — Image: ${item.product_img || 'N/A'}`
    );
    const message = `Hello! I'd like to order:\n\n${lines.join('\n')}\n\nTotal: ₹${totalPrice.toLocaleString('en-IN')}\n\nPlease confirm availability.`;
    return `https://wa.me/+919123756472?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            className={styles.drawer}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className={styles.header}>
              <h2>Cart {totalCount > 0 && <span className={styles.badge}>{totalCount}</span>}</h2>
              <button className={styles.closeBtn} onClick={() => setIsCartOpen(false)} aria-label="Close cart">
                <BsX />
              </button>
            </div>

            <div className={styles.body}>
              {cartItems.length === 0 ? (
                <div className={styles.empty}>
                  <p>Your cart is empty</p>
                  <span>Add some eyewear to get started!</span>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item._id} className={styles.item}>
                    <div className={styles.itemImg}>
                      {item.product_img ? (
                        <Image src={item.product_img} alt={item.name} width={72} height={72} style={{ objectFit: 'cover', borderRadius: '8px' }} />
                      ) : (
                        <div className={styles.imgPlaceholder} />
                      )}
                    </div>
                    <div className={styles.itemInfo}>
                      <p className={styles.itemName}>{item.name}</p>
                      {item.subcategory && <span className={styles.itemMeta}>{item.subcategory}{item.frameColor ? ` · ${item.frameColor}` : ''}</span>}
                      <p className={styles.itemPrice}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                      <div className={styles.qtyRow}>
                        <button onClick={() => updateQuantity(item._id, -1)} aria-label="Decrease"><BsDash /></button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, 1)} aria-label="Increase"><BsPlus /></button>
                        <button className={styles.removeBtn} onClick={() => removeItem(item._id)} aria-label="Remove"><BsTrash /></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className={styles.footer}>
                <div className={styles.total}>
                  <span>Total</span>
                  <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <a
                  href={buildWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.buyBtn}
                >
                  <BsWhatsapp /> Buy Now via WhatsApp
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}