import { createContext, useContext, useState, useCallback,useEffect } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
const [cartItems, setCartItems] = useState(() => {
  try {
    const saved = localStorage.getItem('trio_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
});
  const [isCartOpen, setIsCartOpen] = useState(false);

 useEffect(() => {
  try {
    localStorage.setItem('trio_cart', JSON.stringify(cartItems));
  } catch {}
}, [cartItems]);

const addToCart = useCallback((product) => {
  setCartItems(prev => {
      const existing = prev.find(item => item._id === (product._id || product.id));
      if (existing) {
        return prev.map(item =>
          item._id === (product._id || product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, {
        _id: product._id || product.id,
        name: product.name,
        price: product.price,
        product_img: product.product_img || product.image,
        subcategory: product.subcategory,
        frameColor: product.frameColor,
        lensColor: product.lensColor,
        quantity: 1,
      }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((id, delta) => {
    setCartItems(prev =>
      prev
        .map(item => item._id === id ? { ...item, quantity: item.quantity + delta } : item)
        .filter(item => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setCartItems(prev => prev.filter(item => item._id !== id));
  }, []);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems, isCartOpen, setIsCartOpen,
      addToCart, updateQuantity, removeItem,
      totalCount, totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}