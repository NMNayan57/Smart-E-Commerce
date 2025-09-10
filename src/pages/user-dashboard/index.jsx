import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import WelcomeHeader from './components/WelcomeHeader';
import OrderCard from './components/OrderCard';
import RecommendationCarousel from './components/RecommendationCarousel';
import QuickActionTile from './components/QuickActionTile';
import AccountSummary from './components/AccountSummary';
import ActivityFeed from './components/ActivityFeed';
import AITransparency from './components/AITransparency';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const UserDashboard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Mock user data
  const userData = {
    name: "Sarah Johnson",
    notificationCount: 3,
    loyaltyPoints: 2450,
    savedPayments: 3,
    profileCompletion: 85
  };

  // Mock recent orders
  const recentOrders = [
    {
      id: 1,
      orderNumber: "ORD-2024-001",
      productName: "Wireless Bluetooth Headphones",
      productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      price: 129.99,
      status: "Delivered",
      orderDate: "Aug 20, 2024"
    },
    {
      id: 2,
      orderNumber: "ORD-2024-002",
      productName: "Smart Fitness Watch",
      productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      price: 299.99,
      status: "Shipped",
      orderDate: "Aug 22, 2024"
    },
    {
      id: 3,
      orderNumber: "ORD-2024-003",
      productName: "Organic Cotton T-Shirt",
      productImage: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      price: 45.00,
      status: "Processing",
      orderDate: "Aug 24, 2024"
    }
  ];

  // Mock AI recommendations
  const pickedForYou = [
    {
      id: 101,
      name: "Premium Leather Jacket",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
      price: 189.99,
      confidence: 92,
      reason: "Matches your style preferences and recent searches"
    },
    {
      id: 102,
      name: "Minimalist Desk Lamp",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      price: 79.99,
      confidence: 88,
      reason: "Perfect for your home office setup"
    },
    {
      id: 103,
      name: "Wireless Charging Pad",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop",
      price: 34.99,
      confidence: 85,
      reason: "Complements your tech accessories"
    },
    {
      id: 104,
      name: "Ceramic Coffee Mug Set",
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=400&fit=crop",
      price: 24.99,
      confidence: 78,
      reason: "Based on your kitchen preferences"
    }
  ];

  const trendingItems = [
    {
      id: 201,
      name: "Sustainable Water Bottle",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
      price: 29.99,
      confidence: 94,
      reason: "Trending in eco-friendly products"
    },
    {
      id: 202,
      name: "Yoga Mat with Alignment Lines",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop",
      price: 49.99,
      confidence: 89,
      reason: "Popular among fitness enthusiasts"
    },
    {
      id: 203,
      name: "Blue Light Blocking Glasses",
      image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop",
      price: 39.99,
      confidence: 82,
      reason: "High demand for remote workers"
    },
    {
      id: 204,
      name: "Portable Phone Stand",
      image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400&h=400&fit=crop",
      price: 19.99,
      confidence: 76,
      reason: "Essential for video calls"
    }
  ];

  // Mock quick actions data
  const quickActions = [
    {
      title: "Wishlist",
      description: "Items you\'ve saved for later",
      icon: "Heart",
      count: 12,
      link: "/wishlist",
      color: "destructive"
    },
    {
      title: "Order History",
      description: "View all your past purchases",
      icon: "Package",
      count: 28,
      link: "/order-history",
      color: "accent"
    },
    {
      title: "Try-On Favorites",
      description: "Your virtual try-on saves",
      icon: "Camera",
      count: 7,
      link: "/virtual-try-on",
      color: "success"
    },
    {
      title: "AI Preferences",
      description: "Customize your recommendations",
      icon: "Settings",
      link: "/ai-preferences",
      color: "warning"
    }
  ];

  // Mock activity feed
  const recentActivities = [
    {
      id: 1,
      type: "viewed",
      description: "You viewed",
      productName: "Wireless Gaming Mouse",
      productImage: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&h=100&fit=crop",
      productLink: "/product-detail/gaming-mouse",
      timestamp: new Date(Date.now() - 300000),
      aiInsight: "Similar users also liked mechanical keyboards"
    },
    {
      id: 2,
      type: "saved",
      description: "You saved",
      productName: "Ergonomic Office Chair",
      productImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop",
      productLink: "/product-detail/office-chair",
      timestamp: new Date(Date.now() - 1800000),
      aiInsight: "Price dropped by 15% since you saved it"
    },
    {
      id: 3,
      type: "ai_learning",
      description: "AI learned from your preferences",
      timestamp: new Date(Date.now() - 3600000),
      aiInsight: "Updated recommendations based on your recent activity"
    },
    {
      id: 4,
      type: "purchased",
      description: "You purchased",
      productName: "Smart Fitness Watch",
      productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop",
      productLink: "/product-detail/fitness-watch",
      timestamp: new Date(Date.now() - 7200000)
    }
  ];

  // Mock AI transparency data
  const aiData = {
    learningProgress: 78,
    dataPoints: 1247,
    viewedProducts: 156,
    savedItems: 23
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <WelcomeHeader 
          userName={userData?.name} 
          notificationCount={userData?.notificationCount} 
        />

        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            <AccountSummary
              loyaltyPoints={userData?.loyaltyPoints}
              savedPayments={userData?.savedPayments}
              profileCompletion={userData?.profileCompletion}
            />
            <AITransparency aiData={aiData} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-6 space-y-6">
            {/* Recent Orders */}
            <div className="bg-card border border-border rounded-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-text-primary">Recent Orders</h2>
                <Link to="/order-history" className="text-sm text-accent hover:text-accent/80 transition-colors">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {recentOrders?.map((order) => (
                  <OrderCard key={order?.id} order={order} />
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-md p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-4">
                {quickActions?.map((action, index) => (
                  <QuickActionTile
                    key={index}
                    title={action?.title}
                    description={action?.description}
                    icon={action?.icon}
                    count={action?.count}
                    link={action?.link}
                    color={action?.color}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            <ActivityFeed activities={recentActivities} />
          </div>
        </div>

        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden space-y-6">
          {/* Quick Actions Grid */}
          <div className="grid grid-cols-2 gap-4">
            {quickActions?.map((action, index) => (
              <QuickActionTile
                key={index}
                title={action?.title}
                description={action?.description}
                icon={action?.icon}
                count={action?.count}
                link={action?.link}
                color={action?.color}
              />
            ))}
          </div>

          {/* Recent Orders */}
          <div className="bg-card border border-border rounded-md p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text-primary">Recent Orders</h2>
              <Link to="/order-history" className="text-sm text-accent hover:text-accent/80 transition-colors">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {recentOrders?.slice(0, 2)?.map((order) => (
                <OrderCard key={order?.id} order={order} />
              ))}
            </div>
          </div>

          {/* Account Summary */}
          <AccountSummary
            loyaltyPoints={userData?.loyaltyPoints}
            savedPayments={userData?.savedPayments}
            profileCompletion={userData?.profileCompletion}
          />

          {/* Activity Feed */}
          <ActivityFeed activities={recentActivities?.slice(0, 3)} />

          {/* AI Transparency */}
          <AITransparency aiData={aiData} />
        </div>

        {/* AI Recommendations - Full Width */}
        <div className="mt-8 space-y-6">
          <RecommendationCarousel
            recommendations={pickedForYou}
            title="Picked for You"
            subtitle="AI-curated products based on your preferences"
          />
          
          <RecommendationCarousel
            recommendations={trendingItems}
            title="Trending in Your Style"
            subtitle="Popular items among users with similar tastes"
          />
        </div>

        {/* Personalized Deals Banner */}
        <div className="mt-8 bg-gradient-to-r from-accent to-secondary text-white rounded-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Exclusive Deals for You</h3>
              <p className="text-white/80 mb-4">
                Get up to 30% off on items in your wishlist and recently viewed products
              </p>
              <Button variant="outline" className="bg-white text-accent border-white hover:bg-white/90">
                View Deals
              </Button>
            </div>
            <div className="hidden md:block">
              <Icon name="Gift" size={64} color="white" className="opacity-20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;