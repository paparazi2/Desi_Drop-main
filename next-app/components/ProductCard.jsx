import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };
  
  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/product/${product.id}`}>
        <div className="product-image-container">
          <Image 
            src={product.img} 
            alt={product.name} 
            width={280} 
            height={280} 
            className="product-image"
          />
          <div className="quick-view">
            <Image src="/images/search_icon.png" alt="Quick View" width={18} height={18} />
          </div>
          <div className="wishlist">
            <Image src="/images/star_icon.png" alt="Add to Wishlist" width={18} height={18} />
          </div>
          {isHovered && (
            <button className="quick-add-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
          )}
        </div>
        <div className="product-info">
          <h2>{product.name}</h2>
          <p>{product.desc}</p>
          <div className="price">₹{Math.round(product.price * 83).toLocaleString('en-IN')}</div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard; 