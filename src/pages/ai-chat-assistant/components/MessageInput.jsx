import React, { useState, useRef } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const MessageInput = ({ 
  value, 
  onChange, 
  onSend, 
  isVoiceMode, 
  onVoiceToggle, 
  disabled 
}) => {
  const [attachments, setAttachments] = useState([]);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if ((value?.trim() || attachments?.length > 0) && !disabled) {
      onSend(value, attachments);
      setAttachments([]);
      // Reset textarea height
      if (textareaRef?.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleTextareaChange = (e) => {
    const textarea = e?.target;
    onChange(textarea?.value);
    
    // Auto-resize textarea
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea?.scrollHeight, 120) + 'px';
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e?.target?.files || []);
    const newAttachments = files?.map(file => ({
      id: Math.random()?.toString(36)?.substr(2, 9),
      name: file?.name,
      type: file?.type?.startsWith('image') ? 'image' : 'file',
      url: file?.type?.startsWith('image') ? URL.createObjectURL(file) : null,
      file
    }));
    
    setAttachments(prev => [...prev, ...newAttachments]);
    
    // Reset file input
    if (fileInputRef?.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeAttachment = (id) => {
    setAttachments(prev => {
      const attachment = prev?.find(att => att?.id === id);
      if (attachment?.url) {
        URL.revokeObjectURL(attachment?.url);
      }
      return prev?.filter(att => att?.id !== id);
    });
  };

  const triggerFileUpload = () => {
    fileInputRef?.current?.click();
  };

  return (
    <div className="border-t border-border bg-card">
      {/* Attachments Preview */}
      {attachments?.length > 0 && (
        <div className="px-4 py-2 border-b border-border">
          <div className="flex flex-wrap gap-2">
            {attachments?.map((attachment) => (
              <div
                key={attachment?.id}
                className="relative bg-muted rounded-lg p-2 max-w-xs"
              >
                {attachment?.type === 'image' ? (
                  <img
                    src={attachment?.url}
                    alt={attachment?.name}
                    className="max-h-20 max-w-full object-cover rounded"
                  />
                ) : (
                  <div className="flex items-center space-x-2">
                    <Icon name="File" size={16} />
                    <span className="text-sm truncate">{attachment?.name}</span>
                  </div>
                )}
                <button
                  onClick={() => removeAttachment(attachment?.id)}
                  className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-destructive/90"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex items-end space-x-2">
          {/* Attachment Button */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={triggerFileUpload}
            disabled={disabled}
            className="flex-shrink-0 mb-1"
          >
            <Icon name="Paperclip" size={16} />
          </Button>

          {/* Text Input */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={value}
              onChange={handleTextareaChange}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={disabled}
              className="w-full min-h-[44px] max-h-[120px] px-4 py-3 pr-12 text-sm bg-background border border-input rounded-full resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              rows={1}
            />
            
            {/* Voice Button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onVoiceToggle}
              disabled={disabled}
              className={`absolute right-1 top-1/2 -translate-y-1/2 ${
                isVoiceMode ? 'text-red-500 hover:text-red-600' : 'text-muted-foreground'
              }`}
            >
              <Icon name={isVoiceMode ? "MicOff" : "Mic"} size={16} />
            </Button>
          </div>

          {/* Send Button */}
          <Button
            type="submit"
            size="icon"
            disabled={disabled || (!value?.trim() && attachments?.length === 0)}
            className="flex-shrink-0 mb-1 rounded-full"
          >
            <Icon name="Send" size={16} />
          </Button>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,application/pdf,text/*"
          onChange={handleFileUpload}
          className="hidden"
        />

        {/* Voice Mode Indicator */}
        {isVoiceMode && (
          <div className="mt-2 text-center">
            <div className="inline-flex items-center space-x-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span>Voice mode active - Tap mic to toggle</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default MessageInput;