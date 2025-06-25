import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../context/CartContext';

const CartDropdown = () => {
  const { cart, getCartTotal } = useCart();
  const [mounted, setMounted] = useState(false);
  
  // Ensure we only render client-side to avoid hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="cart-dropdown"></div>;
  }

  if (cart.length === 0) {
    return (
      <div className="cart-dropdown">
        <div className="cart-dropdown-empty">Your cart is empty.</div>
      </div>
    );
  }

  // Display only the first 3 items
  const displayItems = cart.slice(0, 3);
  const hasMoreItems = cart.length > 3;
  const total = getCartTotal();

  return (
    <div className="cart-dropdown">
      {displayItems.map((item) => (
        <div key={item.id} className="cart-dropdown-item">
          <Image 
            src={item.img} 
            alt={item.name} 
            width={44} 
            height={44} 
            className="cart-dropdown-img" 
          />
          <div className="cart-dropdown-info">
            <div className="cart-dropdown-name">{item.name}</div>
            <div className="cart-dropdown-qty">Qty: {item.qty}</div>
            <div className="cart-dropdown-subtotal">
              ₹{Math.round(item.price * 83 * item.qty).toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      ))}
      
      {hasMoreItems && (
        <div className="cart-dropdown-empty">+{cart.length - 3} more item(s)...</div>
      )}
      
      <div className="cart-dropdown-footer">
        <Link href="/cart" className="cart-dropdown-btn">View Cart</Link>
      </div>
    </div>
  );
};

export default CartDropdown; 