import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import ChatBubble from '../components/Chat/ChatBubble';
import ChatInput from '../components/Chat/ChatInput';
import { useApi } from '../hooks/useApi';
import { chat } from '../services/aiService';
import { EMERGENCY_RESOURCES } from '../utils/constants';

const ChatPage = () => {
  const [messages, setMessages] = useState([
    {
      text: "Hi! I'm here to support you in your exam prep journey. How are you feeling today?",
      isUser: false,
    },
  ]);
  const messagesEndRef = useRef(null);
  const { execute: sendMessage, loading } = useApi(chat);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text) => {
    setMessages((prev) => [...prev, { text, isUser: true }]);
    try {
      const response = await sendMessage(text);
      
      if (response.is_safety_concern) {
        setMessages((prev) => [
          ...prev,
          {
            text: `${response.response}\n\nHelplines:\n${response.safety_resources?.join('\n')}`,
            isUser: false,
            isSafetyConcern: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { text: response.response, isUser: false },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: "Sorry, I couldn't respond. Please try again later.", isUser: false },
      ]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col">
        {/* Safety Banner */}
        <div className="bg-red-50 border border-red-200 p-4 rounded-xl mb-6">
          <h3 className="text-red-800 font-semibold mb-2">Need Immediate Help?</h3>
          <div className="flex flex-wrap gap-3">
            {EMERGENCY_RESOURCES.map((res, i) => (
              <a
                key={i}
                href={`tel:${res.number}`}
                className="bg-white px-4 py-2 rounded-lg border border-red-100 text-red-700 font-semibold hover:bg-red-100 transition"
              >
                {res.name}
              </a>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-white rounded-2xl shadow-md border border-gray-100 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-800">AI Wellness Companion</h2>
            <p className="text-sm text-gray-500">
              ⚠️ Not a therapist. Always talk to a professional if you're struggling.
            </p>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg, i) => (
              <ChatBubble
                key={i}
                message={msg.text}
                isUser={msg.isUser}
                isSafetyConcern={msg.isSafetyConcern}
              />
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-4 rounded-xl animate-pulse">
                  Typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-200">
            <ChatInput onSend={handleSendMessage} disabled={loading} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ChatPage;
