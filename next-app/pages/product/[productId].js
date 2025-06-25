import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import products from '../../data/products';

export default function ProductPage() {
  const router = useRouter();
  const { productId } = router.query;
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  
  // Find the product by ID
  const product = products.find(p => p.id === productId);
  
  // Handle loading state or product not found
  if (!product) {
    return <div className="page-section">Loading...</div>;
  }
  
  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      alert('Please select a size');
      return;
    }
    
    // Add the product to cart with selected size and quantity
    for (let i = 0; i < quantity; i++) {
      addToCart({
        ...product,
        selectedSize: selectedSize || null
      });
    }
    
    // Show success message or redirect to cart
    alert('Product added to cart!');
  };
  
  return (
    <>
      <Head>
        <title>{product.name} | Desi Drop</title>
        <meta name="description" content={product.desc} />
      </Head>
      
      <section className="page-section">
        <div className="product-detail">
          <div className="product-detail-image">
            <Image 
              src={product.img} 
              alt={product.name} 
              width={400} 
              height={400} 
              className="product-detail-img"
            />
          </div>
          
          <div className="product-detail-info">
            <h1>{product.name}</h1>
            <div className="product-detail-price">₹{Math.round(product.price * 83).toLocaleString('en-IN')}</div>
            <p className="product-detail-desc">{product.desc}</p>
            
            {product.rating && (
              <div className="product-detail-rating">
                Rating: {product.rating} / 5
              </div>
            )}
            
            {product.sizes && product.sizes.length > 0 && (
              <div className="product-detail-sizes">
                <h3>Select Size</h3>
                <div className="size-options">
                  {product.sizes.map(size => (
                    <button 
                      key={size} 
                      className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            <div className="product-detail-quantity">
              <h3>Quantity</h3>
              <div className="quantity-selector">
                <button 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="qty-btn"
                >
                  -
                </button>
                <span className="qty-num">{quantity}</span>
                <button 
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="qty-btn"
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="product-detail-actions">
              <button 
                onClick={handleAddToCart}
                className="add-to-cart-btn"
              >
                Add to Cart
              </button>
            </div>
            
            <div className="product-detail-meta">
              <p><strong>Category:</strong> {product.category}</p>
              {product.tags && product.tags.length > 0 && (
                <p><strong>Tags:</strong> {product.tags.join(', ')}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="product-navigation">
          <Link href="/collection" className="back-to-collection">
            &larr; Back to Collection
          </Link>
        </div>
      </section>
    </>
  );
}

// This function gets called at build time
export async function getStaticPaths() {
  // Get all product IDs
  const paths = products.map(product => ({
    params: { productId: product.id },
  }));
  
  return { paths, fallback: false };
}

// This function gets called at build time
export async function getStaticProps({ params }) {
  return {
    props: {
      // Passed to the page component as props
    },
  };
} 