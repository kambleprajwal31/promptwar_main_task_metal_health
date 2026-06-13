import React from 'react';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import { EMERGENCY_RESOURCES } from '../utils/constants';

const SupportSystemPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Support System</h1>

        <section className="bg-purple-50 p-6 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold text-purple-800 mb-4">Talk to Someone You Trust</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="text-2xl">👨‍👩‍👧</span>
              <div>
                <strong>Parents or Family</strong>
                <p className="text-sm">Share your feelings with your family - they care about you!</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🧑‍🏫</span>
              <div>
                <strong>Teachers or Mentors</strong>
                <p className="text-sm">Your teachers have helped many students - they can guide you!</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">👫</span>
              <div>
                <strong>Friends</strong>
                <p className="text-sm">Talk to your friends - they might be feeling the same way!</p>
              </div>
            </li>
          </ul>
        </section>

        <section className="bg-blue-50 p-6 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">Professional Helplines</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EMERGENCY_RESOURCES.map((res, i) => (
              <a
                key={i}
                href={`tel:${res.number}`}
                className="bg-white p-5 rounded-xl shadow-sm border border-blue-100 text-center hover:shadow-md transition"
              >
                <h3 className="font-bold text-gray-800 text-lg">{res.name}</h3>
                <p className="text-blue-700 text-xl font-semibold my-2">{res.number}</p>
                <p className="text-gray-500 text-sm">{res.type}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="bg-green-50 p-6 rounded-2xl">
          <h2 className="text-2xl font-bold text-green-800 mb-4">Remember</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✅ It's okay to not be okay</li>
            <li>✅ Asking for help is a sign of strength, not weakness</li>
            <li>✅ Your mental health is more important than any exam</li>
            <li>✅ There are people who care about you and want to help</li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SupportSystemPage;
