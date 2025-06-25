import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <div className="footer-brand">
            <Image src="/images/logoo.webp" alt="Desi Drop Logo" width={38} height={38} />
            <span>Desi Drop</span>
          </div>
          <p className="footer-tagline">Premium quality streetwear and accessories designed for comfort and style.</p>
          <div className="footer-social">
            <a href="https://instagram.com/aditya0_0yadav" target="_blank" rel="noopener noreferrer" className="footer-social-icon">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="14" height="14" rx="4"/>
                <path d="M12 8.37A3 3 0 1 1 9.63 6 3 3 0 0 1 12 8.37z"/>
                <line x1="13.5" y1="4.5" x2="13.5" y2="4.5"/>
              </svg>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="footer-social-icon">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2h-3a4 4 0 0 0-4 4v3H4v4h3v8h4v-8h3l1-4h-4V6a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="footer-social-icon">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 3a7 7 0 0 1-2 1.5 4 4 0 0 0-6.5 3.5v1A9 9 0 0 1 2 4s-2 9 6 13a10 10 0 0 1-6 2c8 4 18 0 18-10v-.5a7 7 0 0 0 1.5-3.5z"/>
              </svg>
            </a>
          </div>
        </div>
        
        <div className="footer-links">
          <h3>Shop</h3>
          <ul>
            <li><Link href="/collection">All Products</Link></li>
            <li><Link href="/collection">T-Shirts</Link></li>
            <li><Link href="/collection">Hoodies</Link></li>
            <li><Link href="/collection">Accessories</Link></li>
            <li><Link href="/collection">New Arrivals</Link></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h3>Company</h3>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="#">Careers</Link></li>
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Terms of Service</Link></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h3>Newsletter</h3>
          <p>Subscribe to get special offers and once-in-a-lifetime deals.</p>
          {subscribed ? (
            <p className="footer-success">Thanks for subscribing!</p>
          ) : (
            <form className="footer-form" onSubmit={handleSubscribe}>
              <input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </div>
      
      <div className="footer-bottom">
        <span>&copy; 2025 Desi Drop. All rights reserved.</span>
        <div className="footer-bottom-links">
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms of Service</Link>
          <Link href="#">Shipping Info</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 