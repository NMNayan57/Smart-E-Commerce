import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import Icon from '../../../components/AppIcon';

const ChatMessage = ({ message }) => {
  const isUser = message?.type === 'user';
  const isAI = message?.type === 'ai';

  const formatTime = (timestamp) => {
    try {
      return formatDistanceToNow(timestamp, { addSuffix: true });
    } catch {
      return 'just now';
    }
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-3`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 ${isUser ? 'ml-3' : 'mr-3'}`}>
          {isUser ? (
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Icon name="User" size={16} color="white" />
            </div>
          ) : (
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
              <Icon name="Bot" size={16} color="white" />
            </div>
          )}
        </div>

        {/* Message Content */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div
            className={`rounded-2xl px-4 py-3 max-w-full break-words ${
              isUser
                ? 'bg-primary text-primary-foreground rounded-br-sm'
                : 'bg-card border border-border text-text-primary rounded-bl-sm'
            }`}
          >
            {/* Message Content */}
            <div className="whitespace-pre-wrap text-sm leading-relaxed">
              {message?.content}
            </div>

            {/* Attachments */}
            {message?.attachments && message?.attachments?.length > 0 && (
              <div className="mt-2 space-y-2">
                {message?.attachments?.map((attachment, index) => (
                  <div key={index} className="max-w-full">
                    {attachment?.type === 'image' ? (
                      <img
                        src={attachment?.url}
                        alt={attachment?.name || 'Uploaded image'}
                        className="max-w-full h-auto rounded-lg border border-border/20"
                        style={{ maxHeight: '200px' }}
                      />
                    ) : (
                      <div className="flex items-center space-x-2 p-2 bg-background/10 rounded-lg">
                        <Icon name="Paperclip" size={14} />
                        <span className="text-xs">{attachment?.name}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Message Metadata */}
          <div className={`flex items-center space-x-2 mt-1 ${isUser ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
            <span className="text-xs text-muted-foreground">
              {formatTime(message?.timestamp)}
            </span>
            
            {/* AI Confidence Indicator */}
            {isAI && message?.confidence && (
              <div className="flex items-center space-x-1">
                <Icon 
                  name="Zap" 
                  size={10} 
                  className={`${
                    message?.confidence >= 90 
                      ? 'text-green-500' 
                      : message?.confidence >= 70 
                        ? 'text-yellow-500' :'text-red-500'
                  }`}
                />
                <span className="text-xs text-muted-foreground">
                  {message?.confidence}% confident
                </span>
              </div>
            )}

            {/* Message Status for User Messages */}
            {isUser && (
              <div className="flex items-center">
                <Icon name="Check" size={12} className="text-muted-foreground" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;