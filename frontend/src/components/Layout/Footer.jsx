import React from 'react';
import { EMERGENCY_RESOURCES } from '../../utils/constants';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Emergency Support</h3>
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            {EMERGENCY_RESOURCES.map((resource, i) => (
              <a
                key={i}
                href={`tel:${resource.number}`}
                className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition"
              >
                {resource.name}: {resource.number}
              </a>
            ))}
          </div>
          <p className="text-gray-500 text-sm">
            ⚠️ Not a substitute for professional mental health care.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
