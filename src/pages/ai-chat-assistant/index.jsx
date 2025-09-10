import React, { useState, useEffect, useRef } from 'react';

import ChatHeader from './components/ChatHeader';
import ChatMessage from './components/ChatMessage';
import MessageInput from './components/MessageInput';
import QuickActions from './components/QuickActions';
import ProductCard from './components/ProductCard';
import TypingIndicator from './components/TypingIndicator';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { getShoppingAssistantResponse, getProductRecommendations, analyzeImageForProducts } from '../../services/openaiService';
import ImageUpload from '../../components/ImageUpload';

const AIChatAssistant = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Scroll to bottom when new messages are added
  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage = {
      id: 'welcome-1',
      type: 'ai',
      content: 'Hi! I\'m your AI Shopping Assistant powered by OpenAI. I can help you find products, check order status, answer sizing questions, and provide personalized recommendations. How can I assist you today?',
      timestamp: new Date(),
      confidence: 95
    };
    setMessages([welcomeMessage]);
  }, []);

  // Real OpenAI response with product recommendations
  const getAIResponse = async (userMessage) => {
    setIsTyping(true);
    
    try {
      // Get basic AI response
      const aiResponse = await getShoppingAssistantResponse(userMessage, conversationHistory);
      
      let response = {
        id: `ai-${Date.now()}`,
        type: 'ai',
        content: aiResponse,
        timestamp: new Date(),
        confidence: Math.floor(Math.random() * 20) + 80
      };

      // Check if user is looking for products and get recommendations
      const lowerMessage = userMessage?.toLowerCase();
      if (lowerMessage?.includes('find') || lowerMessage?.includes('looking for') || 
          lowerMessage?.includes('search') || lowerMessage?.includes('recommend')) {
        
        try {
          const recommendations = await getProductRecommendations(userMessage);
          if (recommendations?.length > 0) {
            response.products = recommendations?.map((rec, index) => ({
              id: index + 1,
              name: rec?.name,
              image: `https://images.unsplash.com/photo-${1500000000000 + Math.random() * 100000000}?w=300&h=300&fit=crop`,
              price: rec?.priceRange?.includes('-') ? 
                parseFloat(rec?.priceRange?.split('-')?.[1]?.replace(/[^0-9.]/g, '')) || 29.99 : 
                29.99,
              rating: (Math.random() * 2 + 3.5)?.toFixed(1),
              confidence: Math.floor(Math.random() * 20) + 80,
              reason: rec?.reason,
              features: rec?.features
            }));
          }
        } catch (error) {
          console.error('Error getting product recommendations:', error);
        }
      }

      // Update conversation history
      setConversationHistory(prev => [
        ...prev,
        { role: 'user', content: userMessage },
        { role: 'assistant', content: aiResponse }
      ]);

      setMessages(prev => [...prev, response]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorResponse = {
        id: `ai-${Date.now()}`,
        type: 'ai',
        content: 'I\'m sorry, I\'m having trouble connecting right now. Please try again in a moment, or let me know if you need help with products, orders, sizing, or returns.',
        timestamp: new Date(),
        confidence: 50
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = (message, attachments = []) => {
    if (!message?.trim() && attachments?.length === 0) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: message,
      attachments,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');

    // Get AI response instead of mock response
    if (message?.trim()) {
      getAIResponse(message);
    }
  };

  const handleImageAnalyze = async (imageFile, previewUrl) => {
    setIsAnalyzingImage(true);
    
    try {
      // Convert image to base64
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64String = e.target.result.split(',')[1];
        
        // Add user message with image
        const userMessage = {
          id: `user-${Date.now()}`,
          type: 'user',
          content: 'Please analyze this image and suggest similar products.',
          attachments: [{ type: 'image', url: previewUrl }],
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, userMessage]);
        setShowImageUpload(false);
        
        try {
          // Analyze image with OpenAI
          const analysisResult = await analyzeImageForProducts(base64String);
          
          const aiResponse = {
            id: `ai-${Date.now()}`,
            type: 'ai',
            content: analysisResult.analysis,
            timestamp: new Date(),
            confidence: 90
          };
          
          // Add products if found
          if (analysisResult.products && analysisResult.products.length > 0) {
            aiResponse.products = analysisResult.products.map((product, index) => ({
              id: index + 1,
              name: product.name,
              image: `https://images.unsplash.com/photo-${1500000000000 + Math.random() * 100000000}?w=300&h=300&fit=crop`,
              price: parseFloat(product.priceRange?.replace(/[^0-9.-]/g, '').split('-')[1] || product.priceRange?.replace(/[^0-9.]/g, '')) || 99.99,
              rating: (Math.random() * 1.5 + 3.5).toFixed(1),
              confidence: parseInt(product.matchConfidence) || 85,
              reason: `${product.matchConfidence} match - ${product.description}`,
              features: product.features,
              category: product.category,
              brand: product.brand,
              color: product.color
            }));
          }
          
          // Add search tips if available
          if (analysisResult.searchTips && analysisResult.searchTips.length > 0) {
            aiResponse.actionButtons = analysisResult.searchTips.slice(0, 3);
          }
          
          setMessages(prev => [...prev, aiResponse]);
          
        } catch (error) {
          console.error('Error analyzing image:', error);
          const errorResponse = {
            id: `ai-${Date.now()}`,
            type: 'ai',
            content: 'I\'m having trouble analyzing the image right now. Could you try uploading a different image or describe what you\'re looking for?',
            timestamp: new Date(),
            confidence: 50
          };
          setMessages(prev => [...prev, errorResponse]);
        }
      };
      
      reader.readAsDataURL(imageFile);
    } catch (error) {
      console.error('Error processing image:', error);
    } finally {
      setIsAnalyzingImage(false);
    }
  };

  const handleQuickAction = (action) => {
    if (action === 'image-search') {
      setShowImageUpload(true);
      return;
    }
    
    const quickMessages = {
      'Find similar items': 'Can you help me find similar items to what I\'ve been looking at?',
      'Check order status': 'I\'d like to check the status of my recent orders.',
      'Size guide': 'Can you show me the size guide for clothing items?',
      'Return policy': 'What is your return policy and how do I return an item?'
    };

    const message = quickMessages?.[action] || action;
    handleSendMessage(message);
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    // In a real app, this would navigate back or close the modal
    window.history?.back();
  };

  const handleVoiceToggle = () => {
    setIsVoiceMode(!isVoiceMode);
    // In a real app, this would start/stop voice recording
  };

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={handleMinimize}
          className="rounded-full shadow-lg bg-primary hover:bg-primary/90"
          size="lg"
        >
          <Icon name="MessageCircle" size={24} />
          <span className="ml-2">Chat Assistant</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col lg:relative lg:min-h-screen lg:bg-background lg:pt-20">
      {/* Chat Header */}
      <ChatHeader 
        onMinimize={handleMinimize}
        onClose={handleClose}
      />
      {/* Chat Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Messages Area */}
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-4 py-6 space-y-4"
        >
          {messages?.map((message) => (
            <div key={message?.id} className="w-full">
              <ChatMessage message={message} />
              
              {/* Render products if present */}
              {message?.products && (
                <div className="mt-4 space-y-3">
                  {message?.products?.map((product) => (
                    <ProductCard key={product?.id} product={product} />
                  ))}
                </div>
              )}

              {/* Render action buttons if present */}
              {message?.actionButtons && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {message?.actionButtons?.map((button, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickAction(button)}
                    >
                      {button}
                    </Button>
                  ))}
                </div>
              )}

              {/* Render visual guide if present */}
              {message?.hasVisualGuide && (
                <div className="mt-4 bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-text-primary">Size Guide</h4>
                    <Icon name="Ruler" size={16} className="text-muted-foreground" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-center p-2 bg-muted rounded">
                      <div className="font-medium">S</div>
                      <div className="text-muted-foreground">32-34</div>
                    </div>
                    <div className="text-center p-2 bg-muted rounded">
                      <div className="font-medium">M</div>
                      <div className="text-muted-foreground">36-38</div>
                    </div>
                    <div className="text-center p-2 bg-muted rounded">
                      <div className="font-medium">L</div>
                      <div className="text-muted-foreground">40-42</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Image Upload Modal */}
        {showImageUpload && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Search by Image</h3>
                <button
                  onClick={() => setShowImageUpload(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
              
              <ImageUpload
                onImageAnalyze={handleImageAnalyze}
                isAnalyzing={isAnalyzingImage}
              />
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <QuickActions onActionClick={handleQuickAction} />

        {/* Message Input */}
        <MessageInput
          value={currentMessage}
          onChange={setCurrentMessage}
          onSend={handleSendMessage}
          isVoiceMode={isVoiceMode}
          onVoiceToggle={handleVoiceToggle}
          disabled={isTyping}
        />
      </div>
    </div>
  );
};

export default AIChatAssistant;