import React from 'react';
import Navbar from '../components/Navbar';
import SupportBox from '../components/SupportBox';

const SupportPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Support System & Resources 💙
        </h1>

        <div className="max-w-4xl mx-auto">
          <SupportBox />
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
