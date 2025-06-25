import { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Image from 'next/image';

export default function OrderSuccess() {
  const router = useRouter();
  
  // Generate a random order number
  const orderNumber = `DD${Math.floor(100000 + Math.random() * 900000)}`;
  
  // Redirect if accessed directly without checkout
  useEffect(() => {
    const timer = setTimeout(() => {
      // Auto redirect after 10 seconds
      router.push('/');
    }, 10000);
    
    return () => clearTimeout(timer);
  }, [router]);
  
  return (
    <>
      <Head>
        <title>Order Placed | Desi Drop</title>
        <meta name="description" content="Your order has been successfully placed" />
      </Head>
      
      <section className="page-section">
        <div className="order-success-container">
          <div className="success-icon">
            <svg viewBox="0 0 24 24" width="100" height="100">
              <circle cx="12" cy="12" r="11" fill="none" stroke="var(--accent-color)" strokeWidth="2" />
              <path d="M7 13l3 3 7-7" fill="none" stroke="var(--accent-color)" strokeWidth="2" />
            </svg>
          </div>
          
          <h1>Order Placed Successfully!</h1>
          
          <div className="order-details">
            <p className="order-number">Order Number: <span>{orderNumber}</span></p>
            <p className="order-message">
              Thank you for shopping with Desi Drop. We've received your order and will begin processing it right away.
              You will receive a confirmation email shortly with your order details.
            </p>
          </div>
          
          <div className="order-timeline">
            <div className="timeline-step active">
              <div className="timeline-icon">1</div>
              <div className="timeline-label">Order Placed</div>
            </div>
            <div className="timeline-line"></div>
            <div className="timeline-step">
              <div className="timeline-icon">2</div>
              <div className="timeline-label">Processing</div>
            </div>
            <div className="timeline-line"></div>
            <div className="timeline-step">
              <div className="timeline-icon">3</div>
              <div className="timeline-label">Shipped</div>
            </div>
            <div className="timeline-line"></div>
            <div className="timeline-step">
              <div className="timeline-icon">4</div>
              <div className="timeline-label">Delivered</div>
            </div>
          </div>
          
          <div className="success-actions">
            <Link href="/" className="btn-primary">
              Continue Shopping
            </Link>
            <Link href="/account/orders" className="btn-secondary">
              View Orders
            </Link>
          </div>
          
          <div className="auto-redirect">
            You will be redirected to the home page in 10 seconds...
          </div>
        </div>
      </section>
    </>
  );
} 