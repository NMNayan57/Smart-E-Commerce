import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIAssistantWidget = ({ product }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: `Hi! I'm here to help you with the ${product?.name}. What would you like to know?`,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const quickQuestions = [
    "What\'s the sizing like?",
    "How\'s the quality?",
    "Is this good for my style?",
    "Any care instructions?"
  ];

  const handleSendMessage = (message = inputMessage) => {
    if (!message?.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    // Generate AI response based on the question
    let aiResponse = "";
    if (message?.toLowerCase()?.includes('sizing') || message?.toLowerCase()?.includes('size')) {
      aiResponse = `Based on customer reviews, this ${product?.name} tends to run true to size. I'd recommend checking our size guide above. Would you like me to help you find your perfect fit?`;
    } else if (message?.toLowerCase()?.includes('quality')) {
      aiResponse = `The ${product?.name} has received excellent quality ratings from customers. With a ${product?.rating}/5 star rating, most customers praise its durability and craftsmanship.`;
    } else if (message?.toLowerCase()?.includes('style')) {
      aiResponse = `This ${product?.name} would work great with your style! Based on your browsing history, it matches your preference for ${product?.category} items. It's versatile and can be styled multiple ways.`;
    } else if (message?.toLowerCase()?.includes('care')) {
      aiResponse = `For the ${product?.name}, I recommend following the care label instructions. Generally, similar items should be machine washed cold and air dried to maintain quality.`;
    } else {
      aiResponse = `That's a great question about the ${product?.name}! Let me help you with that. Based on the product details and customer feedback, this item is highly rated for its quality and value.`;
    }

    const aiMessage = {
      id: Date.now() + 1,
      type: 'ai',
      content: aiResponse,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage, aiMessage]);
    setInputMessage('');
  };

  const handleQuickQuestion = (question) => {
    handleSendMessage(question);
  };

  if (!isExpanded) {
    return (
      <div className="fixed bottom-6 right-6 z-40">
        <Button
          variant="default"
          size="lg"
          onClick={() => setIsExpanded(true)}
          className="rounded-full shadow-lg elevation-3 bg-accent hover:bg-accent/90"
          iconName="MessageCircle"
          iconPosition="left"
        >
          Ask AI Assistant
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 max-w-[calc(100vw-2rem)] z-40">
      <div className="bg-surface rounded-md elevation-4 overflow-hidden">
        {/* Header */}
        <div className="bg-accent text-accent-foreground p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={20} />
            <div>
              <h3 className="font-semibold">AI Shopping Assistant</h3>
              <p className="text-xs opacity-90">Ask me anything about this product</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Link to="/ai-chat-assistant">
              <Button
                variant="ghost"
                size="icon"
                className="text-accent-foreground hover:bg-accent-foreground/10 w-8 h-8"
              >
                <Icon name="Maximize2" size={16} />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(false)}
              className="text-accent-foreground hover:bg-accent-foreground/10 w-8 h-8"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="h-64 overflow-y-auto p-4 space-y-3">
          {messages?.map((message) => (
            <div
              key={message?.id}
              className={`flex ${message?.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-md text-sm ${
                  message?.type === 'user' ?'bg-accent text-accent-foreground' :'bg-muted text-text-primary'
                }`}
              >
                {message?.type === 'ai' && (
                  <div className="flex items-center space-x-1 mb-1">
                    <Icon name="Zap" size={12} className="text-accent" />
                    <span className="text-xs font-medium text-accent">AI Assistant</span>
                  </div>
                )}
                <p className="leading-relaxed">{message?.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Questions */}
        {messages?.length <= 2 && (
          <div className="px-4 pb-2">
            <p className="text-xs text-text-secondary mb-2">Quick questions:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickQuestions?.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickQuestion(question)}
                  className="text-xs h-8 justify-start"
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e?.target?.value)}
              onKeyPress={(e) => e?.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about this product..."
              className="flex-1 px-3 py-2 border border-border rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
            <Button
              variant="default"
              size="icon"
              onClick={() => handleSendMessage()}
              disabled={!inputMessage?.trim()}
              className="w-10 h-10"
            >
              <Icon name="Send" size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantWidget;