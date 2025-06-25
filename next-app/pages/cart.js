import { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty, getCartTotal } = useCart();
  const [mounted, setMounted] = useState(false);
  
  // Ensure we only render client-side to avoid hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) {
    return (
      <>
        <Head>
          <title>Cart | Desi Drop</title>
          <meta name="description" content="Your shopping cart at Desi Drop" />
        </Head>
        <section className="page-section">
          <h1>Your Cart</h1>
          <p>Loading...</p>
        </section>
      </>
    );
  }
  
  if (cart.length === 0) {
    return (
      <>
        <Head>
          <title>Cart | Desi Drop</title>
          <meta name="description" content="Your shopping cart at Desi Drop" />
        </Head>
        <section className="page-section">
          <h1>Your Cart</h1>
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link href="/collection" className="cta-btn">
              Continue Shopping
            </Link>
          </div>
        </section>
      </>
    );
  }
  
  const total = getCartTotal();
  
  return (
    <>
      <Head>
        <title>Cart | Desi Drop</title>
        <meta name="description" content="Your shopping cart at Desi Drop" />
      </Head>
      
      <section className="page-section">
        <h1>Your Cart</h1>
        
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <Image 
                  src={item.img} 
                  alt={item.name} 
                  width={100} 
                  height={100}
                />
              </div>
              
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                {item.selectedSize && <p>Size: {item.selectedSize}</p>}
                <p className="cart-item-price">
                  ₹{Math.round(item.price * 83).toLocaleString('en-IN')}
                </p>
              </div>
              
              <div className="cart-item-quantity">
                <button 
                  onClick={() => decreaseQty(item.id)}
                  className="qty-btn"
                >
                  -
                </button>
                <span className="qty-num">{item.qty}</span>
                <button 
                  onClick={() => increaseQty(item.id)}
                  className="qty-btn"
                >
                  +
                </button>
              </div>
              
              <div className="cart-item-subtotal">
                ₹{Math.round(item.price * 83 * item.qty).toLocaleString('en-IN')}
              </div>
              
              <button 
                onClick={() => removeFromCart(item.id)}
                className="remove-btn"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        
        <div className="cart-summary">
          <div className="cart-total">
            <span>Total:</span>
            <span>₹{Math.round(total).toLocaleString('en-IN')}</span>
          </div>
          
          <div className="cart-actions">
            <Link href="/collection" className="continue-shopping">
              Continue Shopping
            </Link>
            <Link href="/checkout" className="checkout-btn">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </section>
    </>
  );
} 