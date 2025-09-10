import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ProductDetail from './pages/product-detail';
import ProductCatalog from './pages/product-catalog';
import UserDashboard from './pages/user-dashboard';
import VirtualTryOn from './pages/virtual-try-on';
import Checkout from './pages/checkout';
import AIChatAssistant from './pages/ai-chat-assistant';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Checkout />} />
        <Route path="/product-detail" element={<ProductDetail />} />
        <Route path="/product-catalog" element={<ProductCatalog />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/virtual-try-on" element={<VirtualTryOn />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/ai-chat-assistant" element={<AIChatAssistant />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;