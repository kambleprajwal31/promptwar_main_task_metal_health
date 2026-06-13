import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ChatBubble from '../components/ChatBubble';
import Button from '../components/Button';
import { sendChat } from '../services/api';

const ChatPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi there! I'm MindMate, your wellness companion. How are you feeling today about your exam preparation? 💙",
      isUser: false,
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      isUser: true,
    };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');
    setLoading(true);

    try {
      const response = await sendChat({
        user_id: 'demo-user',
        message: currentInput,
      });

      const aiMessage = {
        id: Date.now() + 1,
        text: response.message,
        isUser: false,
      };

      let newMessages = [...messages, userMessage, aiMessage];

      if (response.is_safety_concern && response.safety_resources) {
        const safetyMessage = {
          id: Date.now() + 2,
          text: `Please reach out to one of these helplines:\n${response.safety_resources.join('\n')}`,
          isUser: false,
        };
        newMessages.push(safetyMessage);
      }

      setMessages(newMessages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-8 flex flex-col">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Chat with MindMate 🤖
        </h1>

        <div className="bg-white rounded-3xl shadow-xl flex-1 flex flex-col max-w-4xl mx-auto w-full">
          <div className="p-4 border-b border-gray-200 bg-blue-50 rounded-t-3xl">
            <p className="text-sm text-gray-600 text-center">
              MindMate is a supportive companion, not a medical professional.
            </p>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-2">
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg.text} isUser={msg.isUser} />
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 p-4 rounded-2xl">
                  Typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-3xl">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your message here..."
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                maxLength={2000}
              />
              <Button
                type="submit"
                loading={loading}
                disabled={!inputText.trim()}
              >
                Send
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
