import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useCart } from '../context/CartContext';
import CartDropdown from './CartDropdown';

const Navbar = () => {
  const router = useRouter();
  const { getCartQuantity } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Ensure we only render client-side to avoid hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };
  
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };
  
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/collection?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const cartQuantity = mounted ? getCartQuantity() : 0;

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link href="/">
          <div className="logo-container">
            <Image src="/images/logoo.webp" alt="Desi Drop Logo" width={40} height={40} />
            <span>Desi Drop</span>
          </div>
        </Link>
      </div>
      
      <ul className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
        <li>
          <Link href="/" className={router.pathname === '/' ? 'active' : ''}>
            HOME
          </Link>
        </li>
        <li>
          <Link href="/collection" className={router.pathname === '/collection' ? 'active' : ''}>
            COLLECTION
          </Link>
        </li>
        <li>
          <Link href="/about" className={router.pathname === '/about' ? 'active' : ''}>
            ABOUT
          </Link>
        </li>
        <li>
          <Link href="/contact" className={router.pathname === '/contact' ? 'active' : ''}>
            CONTACT
          </Link>
        </li>
      </ul>
      
      <div className="navbar-actions">
        <div className="navbar-icon" onClick={toggleSearch}>
          <Image src="/images/search_icon.png" alt="Search" width={22} height={22} />
          {isSearchOpen && (
            <div className="search-dropdown">
              <form onSubmit={handleSearchSubmit}>
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <button type="submit">Search</button>
              </form>
            </div>
          )}
        </div>
        
        <Link href="/login" className="navbar-icon">
          <Image src="/images/profile_icon.png" alt="Profile" width={22} height={22} />
        </Link>
        
        <Link href="/cart" className="navbar-cart">
          <Image src="/images/cart_icon.png" alt="Cart" width={22} height={22} className="cart-icon-img" />
          {cartQuantity > 0 && <span className="cart-badge">{cartQuantity}</span>}
          <CartDropdown />
        </Link>
      </div>
      
      <div className="navbar-toggle" onClick={toggleMenu}>
        <span></span><span></span><span></span>
      </div>
    </nav>
  );
};

export default Navbar; 