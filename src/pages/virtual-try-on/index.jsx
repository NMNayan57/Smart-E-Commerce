import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CameraFeed from './components/CameraFeed';
import CameraControls from './components/CameraControls';
import ProductSelector from './components/ProductSelector';
import ColorSizeSelector from './components/ColorSizeSelector';
import AIConfidenceIndicator from './components/AIConfidenceIndicator';
import ProductInfoPanel from './components/ProductInfoPanel';
import TutorialOverlay from './components/TutorialOverlay';
import CapturedPhotos from './components/CapturedPhotos';

const VirtualTryOn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState('user');
  const [isLightingOn, setIsLightingOn] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [showProductInfo, setShowProductInfo] = useState(false);
  const [aiStatus, setAiStatus] = useState('processing');
  const [aiConfidence, setAiConfidence] = useState(null);
  const [capturedPhotos, setCapturedPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const cameraRef = useRef(null);

  // Mock data for products
  const mockProducts = [
    {
      id: 1,
      name: "Ruby Red Lipstick",
      brand: "Glamour Pro",
      price: 24.99,
      originalPrice: 29.99,
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
      description: `A bold, long-lasting ruby red lipstick that delivers intense color payoff with a smooth, creamy finish.\n\nPerfect for making a statement, this premium formula provides up to 8 hours of comfortable wear without drying or flaking.`,
      features: [
        "Long-lasting 8-hour wear",
        "Creamy, comfortable formula",
        "Intense color payoff",
        "Paraben-free and cruelty-free"
      ],
      inStock: true,
      type: 'lipstick'
    },
    {
      id: 2,
      name: "Coral Bliss Lipstick",
      brand: "Beauty Essentials",
      price: 18.99,
      image: "https://images.unsplash.com/photo-1631214540242-3cd8c4b0b3b8?w=400&h=400&fit=crop",
      description: `A vibrant coral lipstick that brightens your complexion with its warm, flattering undertones.\n\nThe lightweight formula glides on smoothly and provides buildable coverage for your desired intensity.`,
      features: [
        "Buildable coverage",
        "Moisturizing formula",
        "Fade-resistant",
        "Vitamin E enriched"
      ],
      inStock: true,
      type: 'lipstick'
    },
    {
      id: 3,
      name: "Rose Pink Lipstick",
      brand: "Luxe Beauty",
      price: 32.99,
      originalPrice: 39.99,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
      description: `A romantic rose pink lipstick with a satin finish that complements all skin tones.\n\nEnriched with hyaluronic acid for hydration and comfort throughout the day.`,
      features: [
        "Hyaluronic acid formula",
        "Satin finish",
        "All-day hydration",
        "Universal flattering shade"
      ],
      inStock: true,
      type: 'lipstick'
    },
    {
      id: 4,
      name: "Berry Wine Lipstick",
      brand: "Vintage Glam",
      price: 28.99,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop",
      description: `A sophisticated berry wine shade with matte finish for evening glamour.\n\nFull coverage formula that stays put through dinner and drinks.`,
      features: [
        "Matte finish",
        "Full coverage",
        "Transfer-resistant",
        "Evening wear formula"
      ],
      inStock: true,
      type: 'lipstick'
    },
    {
      id: 5,
      name: "Nude Beige Lipstick",
      brand: "Natural Beauty",
      price: 22.99,
      image: "https://images.unsplash.com/photo-1583241800942-7be9be0b6844?w=400&h=400&fit=crop",
      description: `A versatile nude beige lipstick perfect for everyday wear.\n\nCreamy texture with natural ingredients for sensitive lips.`,
      features: [
        "Natural ingredients",
        "Everyday wear",
        "Sensitive lip friendly",
        "Creamy texture"
      ],
      inStock: true,
      type: 'lipstick'
    },
    {
      id: 6,
      name: "Classic Aviator Sunglasses",
      brand: "Ray Style",
      price: 89.99,
      originalPrice: 120.00,
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop",
      description: `Timeless aviator sunglasses with polarized lenses and metal frame.\n\nPerfect blend of style and functionality with UV400 protection.`,
      features: [
        "Polarized lenses",
        "UV400 protection",
        "Metal frame",
        "Classic aviator style"
      ],
      inStock: true,
      type: 'sunglasses'
    },
    {
      id: 7,
      name: "Round Vintage Sunglasses",
      brand: "Retro Vision",
      price: 65.99,
      originalPrice: 85.00,
      image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop",
      description: `Stylish round vintage sunglasses with gradient lenses.\n\nLightweight acetate frame for all-day comfort.`,
      features: [
        "Gradient lenses",
        "Acetate frame",
        "Lightweight design",
        "Vintage inspired"
      ],
      inStock: true,
      type: 'sunglasses'
    },
    {
      id: 8,
      name: "Cat Eye Sunglasses",
      brand: "Chic Shades",
      price: 72.99,
      image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=400&fit=crop",
      description: `Glamorous cat eye sunglasses with oversized design.\n\nPerfect for adding drama to any outfit with premium lens quality.`,
      features: [
        "Cat eye design",
        "Oversized frame",
        "Premium lenses",
        "Fashion statement"
      ],
      inStock: true,
      type: 'sunglasses'
    },
    {
      id: 9,
      name: "Sport Wraparound Sunglasses",
      brand: "Active Vision",
      price: 59.99,
      originalPrice: 75.00,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
      description: `High-performance wraparound sunglasses for sports and outdoor activities.\n\nDurable frame with anti-slip grip and impact-resistant lenses.`,
      features: [
        "Wraparound design",
        "Anti-slip grip",
        "Impact-resistant",
        "Sports optimized"
      ],
      inStock: true,
      type: 'sunglasses'
    },
    {
      id: 10,
      name: "Square Modern Sunglasses",
      brand: "Urban Edge",
      price: 68.99,
      image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop",
      description: `Modern square sunglasses with bold geometric lines.\n\nContemporary design with premium materials and exceptional clarity.`,
      features: [
        "Square geometric design",
        "Premium materials",
        "Exceptional clarity",
        "Contemporary style"
      ],
      inStock: true,
      type: 'sunglasses'
    }
  ];

  // Mock colors for lipstick
  const mockColors = [
    { id: 1, name: "Ruby Red", hex: "#DC143C" },
    { id: 2, name: "Coral Bliss", hex: "#FF7F50" },
    { id: 3, name: "Rose Pink", hex: "#FF69B4" },
    { id: 4, name: "Berry Wine", hex: "#8B0000" },
    { id: 5, name: "Nude Beige", hex: "#F5DEB3" },
    { id: 6, name: "Classic Red", hex: "#FF0000" }
  ];

  // Mock sizes for t-shirt
  const mockSizes = [
    { id: 1, label: "XS", available: true, measurements: "Chest: 32-34\"" },
    { id: 2, label: "S", available: true, measurements: "Chest: 34-36\"" },
    { id: 3, label: "M", available: true, measurements: "Chest: 36-38\"" },
    { id: 4, label: "L", available: true, measurements: "Chest: 38-40\"" },
    { id: 5, label: "XL", available: false, measurements: "Chest: 40-42\"" },
    { id: 6, label: "XXL", available: true, measurements: "Chest: 42-44\"" }
  ];

  // Mock sizes for sunglasses
  const mockSunglassesSizes = [
    { id: 1, label: "Small", available: true, measurements: "48-50mm lens width" },
    { id: 2, label: "Medium", available: true, measurements: "52-54mm lens width" },
    { id: 3, label: "Large", available: true, measurements: "56-58mm lens width" },
    { id: 4, label: "XL", available: true, measurements: "60-62mm lens width" }
  ];

  const [selectedProduct, setSelectedProduct] = useState(() => {
    const product = mockProducts?.[0];
    console.log('Initial product:', product);
    return product;
  });
  const [selectedColor, setSelectedColor] = useState(() => {
    const color = mockProducts?.[0]?.type === 'lipstick' ? mockColors?.[0] : null;
    console.log('Initial color:', color);
    return color;
  });
  const [selectedSize, setSelectedSize] = useState(() => {
    const size = mockProducts?.[0]?.type === 'sunglasses' ? mockSunglassesSizes?.[1] : mockProducts?.[0]?.type === 'tshirt' ? mockSizes?.[1] : null;
    console.log('Initial size:', size);
    return size;
  });

  // Get product from URL params or default to first product
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const productId = urlParams?.get('product');
    if (productId) {
      const product = mockProducts?.find(p => p?.id === parseInt(productId));
      if (product) {
        setSelectedProduct(product);
      }
    }
  }, [location?.search]);

  // Show tutorial for first-time users
  useEffect(() => {
    const hasSeenTutorial = localStorage.getItem('virtualTryOnTutorial');
    if (!hasSeenTutorial) {
      setShowTutorial(true);
    }
  }, []);

  // Start camera when component mounts
  useEffect(() => {
    setIsCameraActive(true);
    return () => {
      setIsCameraActive(false);
    };
  }, []);

  // Simulate AI processing
  useEffect(() => {
    if (isCameraActive && selectedProduct) {
      setAiStatus('processing');
      setAiConfidence(null);
      
      const timer = setTimeout(() => {
        const confidence = Math.floor(Math.random() * 30) + 70; // 70-100%
        setAiConfidence(confidence);
        setAiStatus('success');
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isCameraActive, selectedProduct, selectedColor, selectedSize]);

  const handleFlipCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  const handleCapture = async () => {
    if (!cameraRef?.current) return;
    
    setIsCapturing(true);
    
    try {
      // Use the exposed capture function from CameraFeed
      const capturedImage = cameraRef?.current?.captureFrame();
      
      if (capturedImage) {
        const newPhoto = {
          id: Date.now(),
          url: capturedImage, // Use actual captured image instead of placeholder
          timestamp: new Date(),
          product: selectedProduct,
          color: selectedColor,
          size: selectedSize
        };
        
        setCapturedPhotos(prev => [newPhoto, ...prev]);
        setSelectedPhoto(newPhoto);
      } else {
        // Fallback to placeholder if capture fails
        const newPhoto = {
          id: Date.now(),
          url: `https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=600&fit=crop&t=${Date.now()}`,
          timestamp: new Date(),
          product: selectedProduct,
          color: selectedColor,
          size: selectedSize
        };
        
        setCapturedPhotos(prev => [newPhoto, ...prev]);
        setSelectedPhoto(newPhoto);
      }
    } catch (error) {
      console.error('Error capturing photo:', error);
    } finally {
      setIsCapturing(false);
    }
  };

  const handleToggleLighting = () => {
    setIsLightingOn(prev => !prev);
  };

  const handleProductChange = (product) => {
    console.log('Product changed to:', product);
    setSelectedProduct(product);
    // Reset selections based on product type
    if (product?.type === 'lipstick') {
      setSelectedColor(mockColors?.[0]);
      setSelectedSize(null);
      console.log('Set lipstick color:', mockColors?.[0]);
    } else if (product?.type === 'sunglasses') {
      setSelectedColor(null);
      setSelectedSize(mockSunglassesSizes?.[1]);
      console.log('Set sunglasses size:', mockSunglassesSizes?.[1]);
    } else {
      setSelectedColor(null);
      setSelectedSize(mockSizes?.[1]);
    }
  };

  const handleColorChange = (color) => {
    setSelectedColor(color);
  };

  const handleSizeChange = (size) => {
    setSelectedSize(size);
  };

  const handleAddToCart = async (cartItem) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Added to cart:', cartItem);
    
    // Navigate to checkout or show success message
    navigate('/checkout');
  };

  const handleCloseTutorial = () => {
    setShowTutorial(false);
    localStorage.setItem('virtualTryOnTutorial', 'seen');
  };

  const handlePhotoSelect = (photo) => {
    setSelectedPhoto(photo);
  };

  const handlePhotoDelete = (photoId) => {
    setCapturedPhotos(prev => prev?.filter(p => p?.id !== photoId));
    if (selectedPhoto?.id === photoId) {
      setSelectedPhoto(null);
    }
  };

  const handleShare = async (photos) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Virtual Try-On Results',
          text: `Check out how ${selectedProduct?.name} looks on me!`,
          url: window.location?.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard?.writeText(window.location?.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleCameraError = (error) => {
    console.error('Camera error:', error);
    setAiStatus('error');
  };

  const handleStreamReady = (stream) => {
    console.log('Camera stream ready');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Virtual Try-On - AI Commerce Hub</title>
        <meta name="description" content="Try on products virtually with AI-powered visualization technology" />
      </Helmet>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-3">
            <Link
              to="/product-catalog"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Icon name="ArrowLeft" size={20} className="text-gray-700" />
            </Link>
            <div>
              <h1 className="font-semibold text-gray-900">{selectedProduct?.name}</h1>
              <p className="text-sm text-gray-600">{selectedProduct?.brand}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowTutorial(true)}
              className="text-gray-600 hover:text-gray-900"
            >
              <Icon name="HelpCircle" size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowProductInfo(true)}
              className="text-gray-600 hover:text-gray-900"
            >
              <Icon name="Info" size={20} />
            </Button>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="pt-16 pb-safe">
        {/* Camera Feed */}
        <div className="relative h-[60vh] md:h-[70vh]">
          <CameraFeed
            ref={cameraRef}
            isActive={isCameraActive}
            facingMode={facingMode}
            onStreamReady={handleStreamReady}
            onError={handleCameraError}
            selectedProduct={selectedProduct}
            selectedColor={selectedColor}
            className="w-full h-full"
          />

          {/* Camera Controls Overlay */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <CameraControls
              onFlipCamera={handleFlipCamera}
              onCapture={handleCapture}
              onToggleLighting={handleToggleLighting}
              isLightingOn={isLightingOn}
              isCapturing={isCapturing}
            />
          </div>

          {/* AI Confidence Indicator */}
          <div className="absolute top-4 right-4">
            <AIConfidenceIndicator
              confidence={aiConfidence}
              status={aiStatus}
            />
          </div>
        </div>

        {/* Controls Panel */}
        <div className="p-4 space-y-4 bg-white">
          {/* Product Selector */}
          <ProductSelector
            products={mockProducts}
            selectedProduct={selectedProduct}
            onProductChange={handleProductChange}
          />

          {/* Color/Size Selector */}
          <ColorSizeSelector
            colors={selectedProduct?.type === 'lipstick' ? mockColors : []}
            sizes={selectedProduct?.type === 'sunglasses' ? mockSunglassesSizes : selectedProduct?.type === 'tshirt' ? mockSizes : []}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
            onColorChange={handleColorChange}
            onSizeChange={handleSizeChange}
            productType={selectedProduct?.type}
          />

          {/* Captured Photos */}
          {capturedPhotos?.length > 0 && (
            <CapturedPhotos
              photos={capturedPhotos}
              selectedPhoto={selectedPhoto}
              onPhotoSelect={handlePhotoSelect}
              onPhotoDelete={handlePhotoDelete}
              onShare={handleShare}
            />
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-2">
            <Button
              variant="outline"
              className="flex-1"
              iconName="Heart"
              iconPosition="left"
            >
              Save Look
            </Button>
            <Button
              variant="default"
              className="flex-1"
              onClick={() => setShowProductInfo(true)}
              iconName="ShoppingCart"
              iconPosition="left"
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </main>
      {/* Tutorial Overlay */}
      <TutorialOverlay
        isVisible={showTutorial}
        onClose={handleCloseTutorial}
        productType={selectedProduct?.type}
      />
      {/* Product Info Panel */}
      <ProductInfoPanel
        product={selectedProduct}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onAddToCart={handleAddToCart}
        onClose={() => setShowProductInfo(false)}
        isVisible={showProductInfo}
      />
    </div>
  );
};

export default VirtualTryOn;