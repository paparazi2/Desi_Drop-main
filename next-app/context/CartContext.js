import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  
  // Load cart from localStorage on initial render
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage:', error);
    }
  }, []);
  
  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Failed to save cart to localStorage:', error);
    }
  }, [cart]);
  
  // Add item to cart
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, qty: 1 }];
      }
    });
  };
  
  // Remove item from cart
  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };
  
  // Increase item quantity
  const increaseQty = (id) => {
    setCart(prevCart => 
      prevCart.map(item => 
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };
  
  // Decrease item quantity
  const decreaseQty = (id) => {
    setCart(prevCart => {
      const item = prevCart.find(item => item.id === id);
      if (item.qty === 1) {
        return prevCart.filter(item => item.id !== id);
      }
      return prevCart.map(item => 
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      );
    });
  };
  
  // Clear cart
  const clearCart = () => {
    setCart([]);
  };
  
  // Get total quantity of items in cart
  const getCartQuantity = () => {
    return cart.reduce((total, item) => total + item.qty, 0);
  };
  
  // Get total price of cart
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * 83 * item.qty), 0);
  };
  
  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      increaseQty,
      decreaseQty,
      clearCart,
      getCartQuantity,
      getCartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
} 