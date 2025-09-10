import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import CategoryTabs from './components/CategoryTabs';
import FilterPanel from './components/FilterPanel';
import FilterChips from './components/FilterChips';
import SortDropdown from './components/SortDropdown';
import ProductGrid from './components/ProductGrid';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ProductCatalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('search') || '');
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentSort, setCurrentSort] = useState('relevance');
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  const [filters, setFilters] = useState({
    categories: [],
    brands: [],
    sizes: [],
    colors: [],
    priceRange: { min: '', max: '' },
    aiFilters: ['similar-viewed', 'recommended']
  });

  // Mock product data
  const mockProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 1199,
      originalPrice: 1299,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
      rating: 4.8,
      stock: 15,
      category: "electronics",
      aiConfidence: 95,
      isOnSale: true,
      hasVariants: true,
      sizes: ["128GB", "256GB", "512GB", "1TB"],
      colors: [
        { name: "Natural Titanium", hex: "#8E8E93" },
        { name: "Blue Titanium", hex: "#1E3A8A" },
        { name: "White Titanium", hex: "#F8F9FA" },
        { name: "Black Titanium", hex: "#1C1C1E" }
      ]
    },
    {
      id: 2,
      name: "Nike Air Max 270",
      brand: "Nike",
      price: 150,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      rating: 4.6,
      stock: 8,
      category: "clothing",
      aiConfidence: 88,
      hasVariants: true,
      sizes: ["7", "8", "9", "10", "11", "12"],
      colors: [
        { name: "White", hex: "#FFFFFF" },
        { name: "Black", hex: "#000000" },
        { name: "Red", hex: "#E53E3E" }
      ]
    },
    {
      id: 3,
      name: "Samsung 65\" QLED TV",
      brand: "Samsung",
      price: 899,
      originalPrice: 1199,
      image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400",
      rating: 4.7,
      stock: 5,
      category: "electronics",
      aiConfidence: 92,
      isOnSale: true
    },
    {
      id: 4,
      name: "Adidas Ultraboost 22",
      brand: "Adidas",
      price: 180,
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400",
      rating: 4.5,
      stock: 12,
      category: "clothing",
      aiConfidence: 85,
      hasVariants: true,
      sizes: ["7", "8", "9", "10", "11", "12"],
      colors: [
        { name: "Core Black", hex: "#000000" },
        { name: "Cloud White", hex: "#FFFFFF" },
        { name: "Solar Yellow", hex: "#FFD700" }
      ]
    },
    {
      id: 5,
      name: "MacBook Pro 16\"",
      brand: "Apple",
      price: 2499,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
      rating: 4.9,
      stock: 3,
      category: "electronics",
      aiConfidence: 97,
      hasVariants: true,
      sizes: ["512GB", "1TB", "2TB"],
      colors: [
        { name: "Space Gray", hex: "#5D5D5D" },
        { name: "Silver", hex: "#E5E5E7" }
      ]
    },
    {
      id: 6,
      name: "Levi\'s 501 Original Jeans",
      brand: "Levi\'s",
      price: 89,
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
      rating: 4.4,
      stock: 25,
      category: "clothing",
      aiConfidence: 78,
      hasVariants: true,
      sizes: ["28", "30", "32", "34", "36", "38"],
      colors: [
        { name: "Dark Wash", hex: "#1E3A8A" },
        { name: "Light Wash", hex: "#93C5FD" },
        { name: "Black", hex: "#000000" }
      ]
    },
    {
      id: 7,
      name: "Sony WH-1000XM5 Headphones",
      brand: "Sony",
      price: 399,
      originalPrice: 449,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      rating: 4.8,
      stock: 18,
      category: "electronics",
      aiConfidence: 94,
      isOnSale: true,
      colors: [
        { name: "Black", hex: "#000000" },
        { name: "Silver", hex: "#C0C0C0" }
      ]
    },
    {
      id: 8,
      name: "The Great Gatsby",
      brand: "Scribner",
      price: 15,
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
      rating: 4.3,
      stock: 50,
      category: "books",
      aiConfidence: 72
    }
  ];

  // Handle responsive design
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile && isFilterPanelOpen) {
        setIsFilterPanelOpen(true); // Keep open on desktop
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isFilterPanelOpen]);

  // Load products
  const loadProducts = useCallback(async (reset = false) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    let filteredProducts = [...mockProducts];
    
    // Apply category filter
    if (activeCategory !== 'all') {
      filteredProducts = filteredProducts?.filter(product => 
        product?.category === activeCategory
      );
    }
    
    // Apply search filter
    if (searchQuery) {
      filteredProducts = filteredProducts?.filter(product =>
        product?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        product?.brand?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }
    
    // Apply filters
    if (filters?.categories?.length > 0) {
      filteredProducts = filteredProducts?.filter(product =>
        filters?.categories?.includes(product?.category)
      );
    }
    
    if (filters?.brands?.length > 0) {
      filteredProducts = filteredProducts?.filter(product =>
        filters?.brands?.includes(product?.brand?.toLowerCase())
      );
    }
    
    // Apply sorting
    switch (currentSort) {
      case 'price-low':
        filteredProducts?.sort((a, b) => a?.price - b?.price);
        break;
      case 'price-high':
        filteredProducts?.sort((a, b) => b?.price - a?.price);
        break;
      case 'rating':
        filteredProducts?.sort((a, b) => (b?.rating || 0) - (a?.rating || 0));
        break;
      case 'ai-recommended':
        filteredProducts?.sort((a, b) => (b?.aiConfidence || 0) - (a?.aiConfidence || 0));
        break;
      default:
        // Keep original order for relevance
        break;
    }
    
    if (reset) {
      setProducts(filteredProducts);
      setCurrentPage(1);
    } else {
      setProducts(prev => [...prev, ...filteredProducts]);
      setCurrentPage(prev => prev + 1);
    }
    
    setHasMore(filteredProducts?.length >= 8 && currentPage < 3); // Simulate pagination
    setLoading(false);
  }, [activeCategory, searchQuery, filters, currentSort, currentPage]);

  // Initial load and filter changes
  useEffect(() => {
    loadProducts(true);
  }, [activeCategory, searchQuery, filters, currentSort]);

  // Handle search
  const handleSearch = (e) => {
    e?.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchQuery) {
      params?.set('search', searchQuery);
    } else {
      params?.delete('search');
    }
    setSearchParams(params);
  };

  // Handle category change
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  // Handle filter changes
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Handle filter removal
  const handleRemoveFilter = (type, value) => {
    const newFilters = { ...filters };
    
    if (type === 'priceRange') {
      newFilters.priceRange = { min: '', max: '' };
    } else if (newFilters?.[type]) {
      newFilters[type] = newFilters?.[type]?.filter(item => item !== value);
    }
    
    setFilters(newFilters);
  };

  // Handle clear all filters
  const handleClearAllFilters = () => {
    setFilters({
      categories: [],
      brands: [],
      sizes: [],
      colors: [],
      priceRange: { min: '', max: '' },
      aiFilters: []
    });
  };

  // Handle sort change
  const handleSortChange = (sort) => {
    setCurrentSort(sort);
  };

  // Handle add to cart
  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev?.find(item => 
        item?.id === product?.id && 
        item?.selectedSize === product?.selectedSize &&
        item?.selectedColor === product?.selectedColor
      );
      
      if (existingItem) {
        return prev?.map(item =>
          item?.id === product?.id && 
          item?.selectedSize === product?.selectedSize &&
          item?.selectedColor === product?.selectedColor
            ? { ...item, quantity: item?.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  // Handle wishlist toggle
  const handleToggleWishlist = (productId, isWishlisted) => {
    if (isWishlisted) {
      setWishlistItems(prev => [...prev, productId]);
    } else {
      setWishlistItems(prev => prev?.filter(id => id !== productId));
    }
  };

  // Handle load more
  const handleLoadMore = () => {
    loadProducts(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Main Content */}
      <div className="pt-16">
        {/* Category Navigation */}
        <CategoryTabs 
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        {/* Search Bar - Mobile */}
        <div className="md:hidden bg-background border-b border-border px-4 py-3">
          <form onSubmit={handleSearch} className="flex space-x-2">
            <Input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="flex-1"
            />
            <Button type="submit" variant="default" size="icon">
              <Icon name="Search" size={16} />
            </Button>
          </form>
        </div>

        {/* Active Filters */}
        <FilterChips
          activeFilters={filters}
          onRemoveFilter={handleRemoveFilter}
          onClearAll={handleClearAllFilters}
        />

        <div className="flex">
          {/* Desktop Filter Sidebar */}
          {!isMobile && (
            <FilterPanel
              isOpen={isFilterPanelOpen}
              onClose={() => setIsFilterPanelOpen(false)}
              filters={filters}
              onFiltersChange={handleFiltersChange}
              isMobile={false}
            />
          )}

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="bg-background border-b border-border px-4 lg:px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Filter Toggle */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
                    iconName="Filter"
                    iconPosition="left"
                    iconSize={16}
                  >
                    {isMobile ? 'Filters' : (isFilterPanelOpen ? 'Hide Filters' : 'Show Filters')}
                  </Button>

                  {/* Desktop Search */}
                  {!isMobile && (
                    <form onSubmit={handleSearch} className="flex space-x-2">
                      <Input
                        type="search"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e?.target?.value)}
                        className="w-64"
                      />
                      <Button type="submit" variant="outline" size="icon">
                        <Icon name="Search" size={16} />
                      </Button>
                    </form>
                  )}
                </div>

                {/* Results Count & Sort */}
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-text-secondary hidden sm:block">
                    {products?.length} products
                  </span>
                  <SortDropdown
                    currentSort={currentSort}
                    onSortChange={handleSortChange}
                  />
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="p-4 lg:p-6">
              <ProductGrid
                products={products}
                loading={loading}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                hasMore={hasMore}
                onLoadMore={handleLoadMore}
              />
            </div>
          </div>
        </div>

        {/* Mobile Filter Panel */}
        {isMobile && (
          <FilterPanel
            isOpen={isFilterPanelOpen}
            onClose={() => setIsFilterPanelOpen(false)}
            filters={filters}
            onFiltersChange={handleFiltersChange}
            isMobile={true}
          />
        )}
      </div>
    </div>
  );
};

export default ProductCatalog;