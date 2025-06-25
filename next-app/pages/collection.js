import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

export default function Collection() {
  const router = useRouter();
  const { search } = router.query;
  
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Set search term from URL query
  useEffect(() => {
    if (search) {
      setSearchTerm(search);
    } else {
      setSearchTerm('');
    }
  }, [search]);
  
  // Filter products by category and search term
  const filteredProducts = products.filter(product => {
    // Filter by category
    const categoryMatch = filter === 'all' || product.category.toLowerCase() === filter;
    
    // Filter by search term
    const searchMatch = !searchTerm || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return categoryMatch && searchMatch;
  });
  
  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.price - b.price;
    } else if (sortBy === 'price-high') {
      return b.price - a.price;
    } else if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    return 0; // default sorting
  });
  
  // Get unique categories
  const categories = ['all', ...new Set(products.map(product => product.category.toLowerCase()))];

  // Clear search
  const clearSearch = () => {
    setSearchTerm('');
    router.push('/collection', undefined, { shallow: true });
  };
  
  return (
    <>
      <Head>
        <title>{searchTerm ? `Search: ${searchTerm} | Desi Drop` : 'Collection | Desi Drop'}</title>
        <meta name="description" content="Browse our collection of premium tees and streetwear" />
      </Head>
      
      <section className="page-section">
        <h1>{searchTerm ? `Search Results: "${searchTerm}"` : 'Collection'}</h1>
        
        {searchTerm && (
          <div className="search-info">
            <p>Found {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}</p>
            <button className="clear-search" onClick={clearSearch}>Clear Search</button>
          </div>
        )}
        
        <div className="collection-filters">
          <div className="filter-group">
            <label>Filter by:</label>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
        
        <div className="product-list">
          {sortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {sortedProducts.length === 0 && (
          <p className="no-products">No products found. {searchTerm && <button onClick={clearSearch}>Clear search</button>}</p>
        )}
      </section>
    </>
  );
} 