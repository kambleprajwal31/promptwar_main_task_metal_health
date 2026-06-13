import React, { useState } from 'react';
import PrimaryButton from '../Buttons/PrimaryButton';

const ChatInput = ({ onSend, disabled = false }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3" role="form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message here..."
        disabled={disabled}
        aria-label="Chat message input"
        className="
          flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl 
          focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-600
          disabled:bg-gray-100 disabled:cursor-not-allowed
          transition-all duration-200
        "
      />
      <PrimaryButton 
        text="Send" 
        disabled={!text.trim() || disabled} 
        type="submit"
        ariaLabel="Send chat message"
        className="flex-shrink-0"
      />
    </form>
  );
};

export default ChatInput;
