import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const Header = () => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(3);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      // Navigate to product catalog with search query
      console.log('Searching for:', searchQuery);
    }
  };

  const handleCartClick = () => {
    // Navigate to checkout or show cart preview
    console.log('Cart clicked');
  };

  const handleLogoClick = () => {
    // Navigate to home/product catalog
    console.log('Logo clicked');
  };

  const navigationItems = [
    { label: 'Shop', path: '/product-catalog', icon: 'Store' },
    { label: 'Try-On', path: '/virtual-try-on', icon: 'Camera' },
    { label: 'Assistant', path: '/ai-chat-assistant', icon: 'MessageCircle' },
    { label: 'Dashboard', path: '/user-dashboard', icon: 'User' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-surface border-b transition-all duration-200 ease-smart ${
      isScrolled ? 'elevation-2' : 'border-border'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              to="/product-catalog" 
              onClick={handleLogoClick}
              className="flex items-center space-x-2 group"
            >
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <Icon name="Zap" size={20} color="white" />
              </div>
              <span className="text-xl font-semibold text-primary hidden sm:block">
                AI Commerce Hub
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`px-4 py-2 rounded-sm text-sm font-medium transition-all duration-200 ease-smart flex items-center space-x-2 ${
                  location?.pathname === item?.path
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </Link>
            ))}
          </nav>

          {/* Search and Actions */}
          <div className="flex items-center space-x-3">
            {/* Search */}
            <div className="relative">
              {isSearchExpanded ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center">
                  <Input
                    type="search"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="w-64 h-9"
                    autoFocus
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSearchExpanded(false)}
                    className="ml-2"
                  >
                    <Icon name="X" size={16} />
                  </Button>
                </form>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchExpanded(true)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  <Icon name="Search" size={20} />
                </Button>
              )}
            </div>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCartClick}
              className="relative text-text-secondary hover:text-text-primary"
            >
              <Icon name="ShoppingCart" size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Button>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="text-text-secondary hover:text-text-primary"
              >
                <Icon name="Menu" size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-border bg-surface">
        <nav className="flex items-center justify-around py-2">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-sm transition-all duration-200 ease-smart ${
                location?.pathname === item?.path
                  ? 'text-accent' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name={item?.icon} size={18} />
              <span className="text-xs font-medium">{item?.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;