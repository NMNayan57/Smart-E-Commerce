import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ChatHeader = ({ onMinimize, onClose }) => {
  return (
    <div className="bg-card border-b border-border p-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
          <Icon name="Bot" size={16} color="white" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-text-primary">Shopping Assistant</h1>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-muted-foreground">Online</span>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {/* Desktop minimize button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onMinimize}
          className="hidden lg:flex"
        >
          <Icon name="Minimize2" size={16} />
        </Button>
        
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
        >
          <Icon name="X" size={16} />
        </Button>
      </div>
    </div>
  );
};

export default ChatHeader;