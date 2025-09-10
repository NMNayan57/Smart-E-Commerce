import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ImageGallery from './components/ImageGallery';
import ProductInfo from './components/ProductInfo';
import ProductOptions from './components/ProductOptions';
import ProductTabs from './components/ProductTabs';
import RelatedProducts from './components/RelatedProducts';
import AIAssistantWidget from './components/AIAssistantWidget';

const ProductDetail = () => {
  const [searchParams] = useSearchParams();
  const productId = searchParams?.get('id') || '1';
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock product data
  const mockProduct = {
    id: productId,
    name: "Premium Wireless Bluetooth Headphones",
    brand: "AudioTech Pro",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.6,
    reviewCount: 1247,
    aiConfidence: 94,
    inStock: true,
    stockCount: 15,
    isFavorited: false,
    hasVirtualTryOn: true,
    hasSizeRecommendation: false,
    hasStyleMatch: true,
    has360View: true,
    category: "Electronics",
    mainImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
    additionalImages: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop"
    ],
    description: `Experience premium audio quality with these state-of-the-art wireless Bluetooth headphones. 
    Featuring advanced noise cancellation technology, 30-hour battery life, and crystal-clear sound reproduction. 
    Perfect for music lovers, professionals, and anyone who demands the best in audio technology.`,
    features: [
      "Active Noise Cancellation (ANC)",
      "30-hour battery life with quick charge",
      "Premium leather ear cushions",
      "Bluetooth 5.2 connectivity",
      "Built-in microphone for calls",
      "Foldable design for portability",
      "Compatible with voice assistants"
    ],
    colors: [
      { value: "black", name: "Midnight Black", hex: "#000000" },
      { value: "white", name: "Pearl White", hex: "#FFFFFF" },
      { value: "blue", name: "Ocean Blue", hex: "#1E40AF" }
    ],
    specifications: {
      driverSize: "40mm Dynamic Drivers",
      frequency: "20Hz - 20kHz",
      impedance: "32 Ohms",
      sensitivity: "110dB SPL",
      batteryLife: "30 hours (ANC off), 20 hours (ANC on)",
      chargingTime: "2 hours (full charge), 15 min (3 hours playback)",
      weight: "250g",
      connectivity: "Bluetooth 5.2, 3.5mm aux cable",
      warranty: "2 years manufacturer warranty"
    },
    reviews: [
      {
        id: 1,
        author: "Sarah Johnson",
        rating: 5,
        date: "2025-01-15",
        comment: "Absolutely amazing sound quality! The noise cancellation works perfectly during flights. Battery life is exactly as advertised. Highly recommend!",
        verified: true
      },
      {
        id: 2,
        author: "Mike Chen",
        rating: 4,
        date: "2025-01-10",
        comment: "Great headphones overall. Sound is crisp and clear. Only minor complaint is they can get a bit warm during long listening sessions.",
        verified: true
      },
      {
        id: 3,
        author: "Emily Rodriguez",
        rating: 5,
        date: "2025-01-08",
        comment: "Perfect for work from home! The microphone quality is excellent for video calls. Love the quick charge feature.",
        verified: true
      }
    ]
  };

  const mockRelatedProducts = [
    {
      id: "2",
      name: "Wireless Earbuds Pro",
      brand: "AudioTech",
      price: 129.99,
      originalPrice: 159.99,
      rating: 4.4,
      reviewCount: 892,
      image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop",
      aiRecommended: true,
      aiConfidence: 89,
      discount: 19
    },
    {
      id: "3",
      name: "Studio Monitor Headphones",
      brand: "ProAudio",
      price: 299.99,
      rating: 4.7,
      reviewCount: 456,
      image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop",
      aiConfidence: 85
    },
    {
      id: "4",
      name: "Gaming Headset RGB",
      brand: "GameTech",
      price: 89.99,
      originalPrice: 119.99,
      rating: 4.2,
      reviewCount: 1123,
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop",
      discount: 25,
      aiConfidence: 78
    },
    {
      id: "5",
      name: "Portable Bluetooth Speaker",
      brand: "SoundWave",
      price: 79.99,
      rating: 4.3,
      reviewCount: 667,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
      aiRecommended: true,
      aiConfidence: 82
    }
  ];

  useEffect(() => {
    // Simulate API call
    const loadProduct = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProduct(mockProduct);
      setRelatedProducts(mockRelatedProducts);
      setLoading(false);
    };

    loadProduct();
  }, [productId]);

  const handleAddToCart = (product, options) => {
    console.log('Adding to cart:', { product, options });
    // Here you would typically dispatch to cart state or call an API
    alert(`Added ${product?.name} to cart!\nSize: ${options?.size || 'N/A'}\nColor: ${options?.color}\nQuantity: ${options?.quantity}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 lg:pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="aspect-square bg-muted rounded-md"></div>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4]?.map((i) => (
                      <div key={i} className="w-16 h-16 bg-muted rounded-sm"></div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-8 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                  <div className="h-6 bg-muted rounded w-1/4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-4 bg-muted rounded w-5/6"></div>
                    <div className="h-4 bg-muted rounded w-4/6"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 lg:pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <Icon name="AlertCircle" size={48} className="text-error mx-auto mb-4" />
              <h1 className="text-2xl font-semibold text-text-primary mb-2">Product Not Found</h1>
              <p className="text-text-secondary mb-6">The product you're looking for doesn't exist or has been removed.</p>
              <Link to="/product-catalog">
                <Button variant="default" iconName="ArrowLeft" iconPosition="left">
                  Back to Catalog
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-16 left-0 right-0 bg-surface border-b border-border z-30">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/product-catalog">
            <Button variant="ghost" size="icon">
              <Icon name="ArrowLeft" size={20} />
            </Button>
          </Link>
          <h1 className="font-semibold text-text-primary text-center flex-1 mx-4 truncate">
            {product?.name}
          </h1>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Icon name="Share2" size={20} />
            </Button>
            <Button variant="ghost" size="icon">
              <Icon name="Heart" size={20} />
            </Button>
          </div>
        </div>
      </div>
      <main className="pt-16 lg:pt-20 pb-8">
        <div className="lg:hidden h-16"></div> {/* Spacer for mobile header */}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb - Desktop Only */}
          <div className="hidden lg:block mb-6">
            <nav className="flex items-center space-x-2 text-sm text-text-secondary">
              <Link to="/product-catalog" className="hover:text-text-primary">
                Products
              </Link>
              <Icon name="ChevronRight" size={16} />
              <span className="text-text-primary">{product?.name}</span>
            </nav>
          </div>

          {/* Product Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column - Images */}
            <div className="space-y-6">
              <ImageGallery product={product} />
            </div>

            {/* Right Column - Product Info */}
            <div className="space-y-8">
              <ProductInfo product={product} />
              <ProductOptions product={product} onAddToCart={handleAddToCart} />
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-12">
            <ProductTabs product={product} />
          </div>

          {/* Related Products */}
          <div className="mt-12">
            <RelatedProducts 
              products={relatedProducts} 
              title="You might also like" 
            />
          </div>
        </div>
      </main>
      {/* AI Assistant Widget */}
      <AIAssistantWidget product={product} />
    </div>
  );
};

export default ProductDetail;