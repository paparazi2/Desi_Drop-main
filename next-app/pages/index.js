import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

export default function Home() {
  // Get featured products
  const featuredProducts = products.slice(0, 4);
  
  // Categories
  const categories = [
    {
      id: 1,
      name: "T-Shirts",
      image: "/images/1.png",
      count: "24 Products"
    },
    {
      id: 2,
      name: "Hoodies",
      image: "/images/2.png",
      count: "18 Products"
    },
    {
      id: 3,
      name: "Accessories",
      image: "/images/3.png",
      count: "12 Products"
    }
  ];
  
  // Newsletter state
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      // In a real app, you'd send this to your API
    }
  };
  
  return (
    <>
      <Head>
        <title>Desi Drop - Premium Tees & Streetwear</title>
        <meta name="description" content="Discover premium tees and streetwear at Desi Drop" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Elevate Your <br />Style Game</h1>
            <p>Discover our premium collection of streetwear designed for comfort and style. Express yourself with Desi Drop.</p>
            <Link href="/collection" className="cta-btn">
              Explore Collection
            </Link>
          </div>
          <div className="hero-image">
            <Image 
              src="/images/1.png" 
              alt="Featured Tee" 
              width={400}
              height={400}
              priority
            />
          </div>
        </div>
      </section>
      
      <section className="page-section">
        <h2>New Arrivals</h2>
        <p className="section-subtitle">Check out our latest collection of premium streetwear</p>
        <div className="product-list">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="view-all-container">
          <Link href="/collection" className="cta-btn">View All Products</Link>
        </div>
      </section>
      
      <section className="categories-section">
        <div className="container">
          <h2>Shop By Category</h2>
          <p className="section-subtitle">Browse our products by category</p>
          <div className="categories-grid">
            {categories.map(category => (
              <Link href="/collection" key={category.id} className="category-card">
                <Image 
                  src={category.image} 
                  alt={category.name} 
                  width={400} 
                  height={400} 
                  className="category-image"
                />
                <div className="category-content">
                  <h3>{category.name}</h3>
                  <p>{category.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <section className="page-section">
        <h2>Why Choose Desi Drop?</h2>
        <p className="section-subtitle">What makes our products stand out</p>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Image src="/images/quality_icon.png" alt="Quality" width={40} height={40} />
            </div>
            <h3>Premium Quality</h3>
            <p>Our products are made with the finest materials for comfort and durability.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Image src="/images/star_icon.png" alt="Unique Designs" width={40} height={40} />
            </div>
            <h3>Unique Designs</h3>
            <p>Stand out with our exclusive designs that blend style and culture.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Image src="/images/exchange_icon.png" alt="Fast Shipping" width={40} height={40} />
            </div>
            <h3>Fast Shipping</h3>
            <p>Get your order delivered quickly across India with our reliable shipping.</p>
          </div>
        </div>
      </section>
      
      <section className="newsletter-section">
        <div className="newsletter-container">
          <h2>Join Our Newsletter</h2>
          <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
          {subscribed ? (
            <div className="success-message">
              <p>Thank you for subscribing! You'll be the first to know about our new arrivals and exclusive offers.</p>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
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
      </section>
    </>
  );
} 