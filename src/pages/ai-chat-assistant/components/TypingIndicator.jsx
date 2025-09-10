import React from 'react';
import Icon from '../../../components/AppIcon';

const TypingIndicator = () => {
  return (
    <div className="flex justify-start">
      <div className="flex items-start space-x-3">
        {/* AI Avatar */}
        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
          <Icon name="Bot" size={16} color="white" />
        </div>

        {/* Typing Animation */}
        <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3">
          <div className="flex items-center space-x-1">
            <span className="text-sm text-muted-foreground">AI is typing</span>
            <div className="flex space-x-1 ml-2">
              <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce"></div>
              <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;