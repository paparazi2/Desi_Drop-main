import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useCart } from '../context/CartContext';
import Image from 'next/image';
import Link from 'next/link';

export default function Checkout() {
  const router = useRouter();
  const { cart, clearCart, getCartTotal } = useCart();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'card'
  });
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // If cart is empty, redirect to cart page
  useEffect(() => {
    if (mounted && cart.length === 0) {
      router.push('/cart');
    }
  }, [mounted, cart, router]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateStep1 = () => {
    const { firstName, lastName, email, phone } = formData;
    return firstName && lastName && email && phone;
  };

  const validateStep2 = () => {
    const { address, city, state, pincode } = formData;
    return address && city && state && pincode;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate order processing
    setTimeout(() => {
      // Order success
      clearCart();
      router.push('/order-success');
      setIsSubmitting(false);
    }, 2000);
  };

  if (!mounted || cart.length === 0) {
    return <div className="page-section">Loading...</div>;
  }

  const cartTotal = getCartTotal();
  const shippingCost = cartTotal > 1000 ? 0 : 100;
  const totalAmount = cartTotal + shippingCost;

  return (
    <>
      <Head>
        <title>Checkout | Desi Drop</title>
        <meta name="description" content="Complete your purchase" />
      </Head>

      <section className="page-section">
        <div className="checkout-container">
          <h1>Checkout</h1>
          
          <div className="checkout-progress">
            <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
              <div className="step-number">1</div>
              <div className="step-title">Personal Info</div>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-title">Shipping</div>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <div className="step-title">Payment</div>
            </div>
          </div>

          <div className="checkout-form-container">
            <form onSubmit={handleSubmit} className="checkout-form">
              {step === 1 && (
                <div className="checkout-step">
                  <h2>Personal Information</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-buttons">
                    <Link href="/cart" className="btn-secondary">Back to Cart</Link>
                    <button 
                      type="button" 
                      onClick={handleNextStep}
                      disabled={!validateStep1()}
                      className="btn-primary"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="checkout-step">
                  <h2>Shipping Information</h2>
                  <div className="form-group">
                    <label htmlFor="address">Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="city">City</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="state">State</label>
                      <input
                        type="text"
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="pincode">Pincode</label>
                      <input
                        type="text"
                        id="pincode"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-buttons">
                    <button type="button" onClick={handlePrevStep} className="btn-secondary">
                      Back
                    </button>
                    <button 
                      type="button" 
                      onClick={handleNextStep}
                      disabled={!validateStep2()}
                      className="btn-primary"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="checkout-step">
                  <h2>Payment Method</h2>
                  <div className="payment-methods">
                    <div className="payment-method">
                      <input
                        type="radio"
                        id="card"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="card">
                        <div className="payment-icon">
                          <Image src="/images/razorpay_logo.png" alt="Card" width={60} height={30} />
                        </div>
                        <div className="payment-label">Credit/Debit Card</div>
                      </label>
                    </div>
                    <div className="payment-method">
                      <input
                        type="radio"
                        id="upi"
                        name="paymentMethod"
                        value="upi"
                        checked={formData.paymentMethod === 'upi'}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="upi">
                        <div className="payment-icon">
                          <span className="upi-icon">UPI</span>
                        </div>
                        <div className="payment-label">UPI</div>
                      </label>
                    </div>
                    <div className="payment-method">
                      <input
                        type="radio"
                        id="cod"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="cod">
                        <div className="payment-icon">
                          <span className="cod-icon">₹</span>
                        </div>
                        <div className="payment-label">Cash on Delivery</div>
                      </label>
                    </div>
                  </div>
                  <div className="form-buttons">
                    <button type="button" onClick={handlePrevStep} className="btn-secondary">
                      Back
                    </button>
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="btn-primary"
                    >
                      {isSubmitting ? 'Processing...' : 'Place Order'}
                    </button>
                  </div>
                </div>
              )}
            </form>

            <div className="order-summary">
              <h2>Order Summary</h2>
              <div className="order-items">
                {cart.map((item) => (
                  <div key={item.id + (item.selectedSize || '')} className="order-item">
                    <div className="item-image">
                      <Image 
                        src={item.img} 
                        alt={item.name} 
                        width={60} 
                        height={60} 
                      />
                    </div>
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      {item.selectedSize && <p>Size: {item.selectedSize}</p>}
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <div className="item-price">
                      ₹{Math.round(item.price * 83 * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>
              <div className="order-totals">
                <div className="total-row">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="total-row">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'Free' : `₹${shippingCost}`}</span>
                </div>
                <div className="total-row grand-total">
                  <span>Total</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
} 