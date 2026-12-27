import { createContext, useContext, useState, useEffect } from 'react';
import { useApp } from './AppContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { showToast } = useApp();
  
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('aurelia_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('aurelia_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product) => {
    try {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) {
          return prev.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
        }
        return [...prev, { ...product, quantity: 1 }];
      });
      showToast('cartsuccess', `Added "${product.name}" to cart!`);
    } catch {
      showToast('carterror', `${product.name} was not added to the cart!`);
    }
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    showToast('cartsuccess', 'Item removed from cart!');
  };

  const updateQuantity = (id, quantity) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }; 

  const clearCart = () => {
    setItems([]);
    showToast('cartsuccess', 'Cart is now clear!');
  };
    

  const totalItems = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const count = items.length;

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalCount,
        count,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
