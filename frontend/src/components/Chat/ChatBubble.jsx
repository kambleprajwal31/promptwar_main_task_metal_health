import React from 'react';

const ChatBubble = ({ message, isUser, isSafetyConcern = false }) => {
  if (isSafetyConcern) {
    return (
      <div className="flex justify-start mb-5" role="alert" aria-live="assertive">
        <div className="max-w-xs md:max-w-md w-full bg-red-50 border-2 border-red-400 p-5 rounded-xl">
          <p className="text-red-800 font-bold mb-2 flex items-center gap-2">
            <span aria-hidden="true">⚠️</span> Safety Alert
          </p>
          <div className="text-gray-800 whitespace-pre-line">{message}</div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-5`}
      role="article"
    >
      <div
        className={`
          max-w-xs md:max-w-md w-3/4 p-4 rounded-2xl 
          ${
            isUser 
              ? 'bg-blue-600 text-white rounded-br-sm' 
              : 'bg-gray-100 text-gray-800 rounded-bl-sm'
          }
        `}
      >
        <p className="whitespace-pre-line">{message}</p>
      </div>
    </div>
  );
};

export default ChatBubble;
